import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number.parseInt(process.env.PORT ?? '3000', 10) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

type ProviderMode = 'live' | 'test' | 'unconfigured';

const ALLOWED_INTL_CURRENCIES = new Set(['USD', 'GBP', 'EUR', 'CAD']);
const MIN_AMOUNTS: Record<string, number> = {
  USD: 1,
  GBP: 1,
  EUR: 1,
  CAD: 1,
  ETB: 10,
};
const MAX_AMOUNTS: Record<string, number> = {
  USD: 100000,
  GBP: 100000,
  EUR: 100000,
  CAD: 100000,
  ETB: 5000000,
};

function getStripeMode(key: string): ProviderMode {
  if (!key) return 'unconfigured';
  if (key.startsWith('sk_live_') || key.startsWith('rk_live_')) return 'live';
  return 'test';
}

function isChapaV1Key(key: string): boolean {
  return key.startsWith('CHASECK_TEST-') || key.startsWith('CHASECK-');
}

function getChapaMode(key: string): ProviderMode {
  if (!key) return 'unconfigured';
  if (key.startsWith('CHASECK_TEST-') || key.startsWith('CHAPA_TEST_')) return 'test';
  if (key.startsWith('CHASECK-') || key.startsWith('CHAPA_LIVE_')) return 'live';
  if (key.toUpperCase().includes('TEST')) return 'test';
  return 'live';
}

function getPaymentConfig() {
  const stripeKey = (process.env.STRIPE_SECRET_KEY ?? '').trim();
  const stripeWebhook = (process.env.STRIPE_WEBHOOK_SECRET ?? '').trim();
  const chapaKey = (process.env.CHAPA_SECRET_KEY ?? '').trim();
  const chapaWebhook = (process.env.CHAPA_WEBHOOK_SECRET ?? '').trim();

  const stripeMode = getStripeMode(stripeKey);
  const chapaMode = getChapaMode(chapaKey);

  return {
    stripe: {
      configured: Boolean(stripeKey),
      webhookConfigured: Boolean(stripeWebhook),
      mode: stripeMode,
      currencies: ['USD', 'GBP', 'EUR', 'CAD'],
    },
    chapa: {
      configured: Boolean(chapaKey),
      webhookConfigured: Boolean(chapaWebhook),
      mode: chapaMode,
      currencies: ['ETB', 'USD'],
    },
  };
}

function getTrustedBaseUrl(req: Request): string {
  const configured = (process.env.APP_URL ?? '').trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return `${parsed.protocol}//${parsed.host}`;
      }
    } catch {
      // Fall back to request host headers below
    }
  }

  const forwardedHost = req.headers['x-forwarded-host'];
  const rawHost = Array.isArray(forwardedHost)
    ? forwardedHost[0]
    : forwardedHost || req.headers.host || `localhost:${PORT}`;
  const safeHost = String(rawHost).split(',')[0].trim();

  const forwardedProto = req.headers['x-forwarded-proto'];
  const rawProto = Array.isArray(forwardedProto)
    ? forwardedProto[0]
    : forwardedProto || 'http';
  const safeProto =
    String(rawProto).split(',')[0].trim() === 'https' ? 'https' : 'http';

  return `${safeProto}://${safeHost}`;
}

function isAllowedHostedUrl(rawUrl: string, allowedHosts: string[]): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === 'https:' &&
      allowedHosts.some(
        (host) => parsed.hostname === host || parsed.hostname.endsWith(`.${host}`)
      )
    );
  } catch {
    return false;
  }
}

function computeGrossAmount(
  baseAmount: number,
  percentRate: number,
  flatFee: number,
  coverFee: boolean
): number {
  if (!coverFee || (percentRate === 0 && flatFee === 0)) {
    return Math.round(baseAmount * 100) / 100;
  }
  const gross = (baseAmount + flatFee) / (1 - percentRate);
  return Math.round(gross * 100) / 100;
}

function verifyStripeSignature(
  payload: Buffer,
  header: string | undefined,
  secret: string
): boolean {
  if (!header || !secret) return false;
  const parts = header.split(',').reduce<Record<string, string[]>>((acc, part) => {
    const [key, val] = part.split('=');
    if (key && val) {
      const k = key.trim();
      acc[k] = acc[k] ?? [];
      acc[k].push(val.trim());
    }
    return acc;
  }, {});

  const timestampStr = parts.t?.[0];
  const signatures = parts.v1 ?? [];
  if (!timestampStr || signatures.length === 0) return false;

  const timestamp = Number.parseInt(timestampStr, 10);
  if (!Number.isFinite(timestamp)) return false;

  const ageSeconds = Math.abs(Math.floor(Date.now() / 1000) - timestamp);
  if (ageSeconds > 300) return false;

  const signedPayload = `${timestampStr}.${payload.toString('utf8')}`;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(signedPayload, 'utf8')
    .digest('hex');
  const expectedBuf = Buffer.from(expected, 'hex');

  return signatures.some((sig) => {
    if (!/^[a-fA-F0-9]+$/.test(sig) || sig.length !== expected.length) {
      return false;
    }
    return crypto.timingSafeEqual(expectedBuf, Buffer.from(sig, 'hex'));
  });
}

function verifyChapaSignature(
  payload: Buffer,
  signature: string | undefined,
  secret: string
): boolean {
  if (!signature || !secret) return false;
  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('hex');
  if (!/^[a-fA-F0-9]+$/.test(signature) || signature.length !== expected.length) {
    return false;
  }
  return crypto.timingSafeEqual(
    Buffer.from(expected, 'hex'),
    Buffer.from(signature, 'hex')
  );
}

function isValidEmail(email: string): boolean {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function createServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Webhook routes MUST receive the unparsed raw request body
  app.post(
    '/api/payments/stripe/webhook',
    express.raw({ type: 'application/json', limit: '1mb' }),
    (req: Request, res: Response) => {
      const secret = (process.env.STRIPE_WEBHOOK_SECRET ?? '').trim();
      if (!secret) {
        res.status(503).json({ error: 'Stripe webhook secret is not configured.' });
        return;
      }

      const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
      const signature = req.header('stripe-signature');
      if (!verifyStripeSignature(rawBody, signature, secret)) {
        res.status(400).json({ error: 'Invalid webhook signature.' });
        return;
      }

      try {
        const event = JSON.parse(rawBody.toString('utf8')) as {
          id?: string;
          type?: string;
        };
        if (event.type === 'checkout.session.completed') {
          console.log('[payments:stripe] Verified completed checkout:', event.id);
        }
        res.json({ received: true });
      } catch {
        res.status(400).json({ error: 'Invalid JSON payload.' });
      }
    }
  );

  app.post(
    '/api/payments/chapa/webhook',
    express.raw({ type: 'application/json', limit: '1mb' }),
    (req: Request, res: Response) => {
      const secret = (process.env.CHAPA_WEBHOOK_SECRET ?? '').trim();
      if (!secret) {
        res.status(503).json({ error: 'Chapa webhook secret is not configured.' });
        return;
      }

      const rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);
      const signature =
        req.header('x-chapa-signature') ?? req.header('chapa-signature');
      if (!verifyChapaSignature(rawBody, signature, secret)) {
        res.status(400).json({ error: 'Invalid webhook signature.' });
        return;
      }

      try {
        const event = JSON.parse(rawBody.toString('utf8')) as {
          tx_ref?: string;
          status?: string;
        };
        if (event.status === 'success') {
          console.log('[payments:chapa] Verified successful payment:', event.tx_ref);
        }
        res.json({ received: true });
      } catch {
        res.status(400).json({ error: 'Invalid JSON payload.' });
      }
    }
  );

  // Standard JSON parser for all other API routes
  app.use('/api', express.json({ limit: '64kb' }));

  app.get('/api/payments/config', (_req: Request, res: Response) => {
    res.set('Cache-Control', 'no-store');
    res.json(getPaymentConfig());
  });

  app.post(
    '/api/payments/stripe/checkout-session',
    async (req: Request, res: Response) => {
      const stripeKey = (process.env.STRIPE_SECRET_KEY ?? '').trim();
      if (!stripeKey) {
        res.status(503).json({
          error: 'STRIPE_NOT_CONFIGURED',
          message:
            'Stripe is not configured yet. Add STRIPE_SECRET_KEY in Settings → Secrets to enable international hosted checkout.',
        });
        return;
      }

      const body = (req.body ?? {}) as {
        amount?: unknown;
        currency?: unknown;
        frequency?: unknown;
        coverFee?: unknown;
      };

      const currency =
        typeof body.currency === 'string' ? body.currency.toUpperCase() : '';
      if (!ALLOWED_INTL_CURRENCIES.has(currency)) {
        res.status(400).json({
          error: 'INVALID_CURRENCY',
          message: 'Unsupported currency. Choose USD, GBP, EUR, or CAD.',
        });
        return;
      }

      const baseAmount =
        typeof body.amount === 'number'
          ? body.amount
          : Number.parseFloat(String(body.amount ?? ''));
      const minAmount = MIN_AMOUNTS[currency];
      const maxAmount = MAX_AMOUNTS[currency];
      if (
        !Number.isFinite(baseAmount) ||
        baseAmount < minAmount ||
        baseAmount > maxAmount
      ) {
        res.status(400).json({
          error: 'INVALID_AMOUNT',
          message: `Amount must be between ${currency} ${minAmount} and ${currency} ${maxAmount.toLocaleString('en-US')}.`,
        });
        return;
      }

      const frequency =
        body.frequency === 'monthly' ? 'monthly' : 'one_time';
      const coverFee = body.coverFee === true;

      // Server-authoritative gross calculation (never trust client fee/total)
      const totalAmount = computeGrossAmount(baseAmount, 0.029, 0.3, coverFee);
      const unitAmountMinor = Math.round(totalAmount * 100);

      const baseUrl = getTrustedBaseUrl(req);
      const successUrl = `${baseUrl}/#/donate?payment=success&provider=stripe`;
      const cancelUrl = `${baseUrl}/#/donate?payment=cancelled&provider=stripe`;

      const form = new URLSearchParams();
      form.set('mode', frequency === 'monthly' ? 'subscription' : 'payment');
      form.set('success_url', successUrl);
      form.set('cancel_url', cancelUrl);
      form.set('submit_type', frequency === 'monthly' ? 'auto' : 'donate');
      form.set('line_items[0][quantity]', '1');
      form.set('line_items[0][price_data][currency]', currency.toLowerCase());
      form.set('line_items[0][price_data][unit_amount]', String(unitAmountMinor));
      form.set(
        'line_items[0][price_data][product_data][name]',
        'GoFund Tigray — Food Security Support'
      );
      form.set(
        'line_items[0][price_data][product_data][description]',
        coverFee
          ? `Contribution (${currency} ${baseAmount.toFixed(2)}) including estimated processing fee coverage`
          : `Household grain and essential food support (${currency} ${baseAmount.toFixed(2)})`
      );
      if (frequency === 'monthly') {
        form.set('line_items[0][price_data][recurring][interval]', 'month');
      }
      form.set('metadata[campaign]', 'adigrat-grain-support');
      form.set('metadata[base_amount]', baseAmount.toFixed(2));
      form.set('metadata[cover_fee]', String(coverFee));

      try {
        const stripeRes = await fetch(
          'https://api.stripe.com/v1/checkout/sessions',
          {
            method: 'POST',
            headers: {
              Authorization: `Bearer ${stripeKey}`,
              'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: form.toString(),
          }
        );

        const data = (await stripeRes.json()) as {
          id?: string;
          url?: string;
          error?: { message?: string };
        };

        if (!stripeRes.ok || !data.url) {
          console.error('[payments:stripe] Session creation error:', stripeRes.status);
          res.status(502).json({
            error: 'STRIPE_API_ERROR',
            message:
              data.error?.message ??
              'Unable to start Stripe Checkout right now. Please verify the API key and try again.',
          });
          return;
        }

        if (!isAllowedHostedUrl(data.url, ['stripe.com'])) {
          res.status(502).json({
            error: 'INVALID_CHECKOUT_URL',
            message: 'Received an unexpected checkout URL from payment provider.',
          });
          return;
        }

        res.json({
          provider: 'stripe',
          sessionId: data.id,
          checkoutUrl: data.url,
          mode: getStripeMode(stripeKey),
          totalAmount,
          currency,
        });
      } catch {
        res.status(502).json({
          error: 'STRIPE_NETWORK_ERROR',
          message: 'Could not reach Stripe. Please check network connectivity and try again.',
        });
      }
    }
  );

  app.post('/api/payments/chapa/initialize', async (req: Request, res: Response) => {
    const chapaKey = (process.env.CHAPA_SECRET_KEY ?? '').trim();
    if (!chapaKey) {
      res.status(503).json({
        error: 'CHAPA_NOT_CONFIGURED',
        message:
          'Chapa is not configured yet. Add CHAPA_SECRET_KEY in Settings → Secrets to enable international USD cards, Telebirr, CBE Birr, M-Pesa, and local bank checkout.',
      });
      return;
    }

    const body = (req.body ?? {}) as {
      amount?: unknown;
      currency?: unknown;
      email?: unknown;
      firstName?: unknown;
      lastName?: unknown;
      coverFee?: unknown;
    };

    const currency =
      typeof body.currency === 'string' ? body.currency.toUpperCase() : 'ETB';
    if (currency !== 'ETB' && currency !== 'USD') {
      res.status(400).json({
        error: 'INVALID_CURRENCY',
        message: 'Chapa checkout supports ETB (local) and USD (international cards).',
      });
      return;
    }

    const baseAmount =
      typeof body.amount === 'number'
        ? body.amount
        : Number.parseFloat(String(body.amount ?? ''));
    const minAmount = MIN_AMOUNTS[currency];
    const maxAmount = MAX_AMOUNTS[currency];
    if (
      !Number.isFinite(baseAmount) ||
      baseAmount < minAmount ||
      baseAmount > maxAmount
    ) {
      res.status(400).json({
        error: 'INVALID_AMOUNT',
        message: `Amount must be between ${currency} ${minAmount} and ${currency} ${maxAmount.toLocaleString('en-US')}.`,
      });
      return;
    }

    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const firstName =
      typeof body.firstName === 'string' ? body.firstName.trim().slice(0, 60) : '';
    const lastName =
      typeof body.lastName === 'string' ? body.lastName.trim().slice(0, 60) : '';

    if (!isValidEmail(email)) {
      res.status(400).json({
        error: 'INVALID_EMAIL',
        message: 'Please enter a valid email address for your Chapa receipt.',
      });
      return;
    }

    if (!firstName) {
      res.status(400).json({
        error: 'INVALID_NAME',
        message: 'Please enter your first name for the receipt.',
      });
      return;
    }

    const coverFee = body.coverFee === true;
    // Server-authoritative fee calculation (ETB local vs USD international cards)
    const percentRate = currency === 'USD' ? 0.035 : 0.02;
    const flatFee = currency === 'USD' ? 0.3 : 0;
    const totalAmount = computeGrossAmount(baseAmount, percentRate, flatFee, coverFee);
    const amountMinor = Math.round(totalAmount * 100);
    const txRef = `gft${Date.now().toString(36)}${crypto.randomBytes(4).toString('hex')}`;
    const baseUrl = getTrustedBaseUrl(req);
    const useV1 = isChapaV1Key(chapaKey);

    const requestUrl = useV1
      ? 'https://api.chapa.co/v1/transaction/initialize'
      : 'https://api.chapa.global/v2/payments/hosted';

    const description =
      currency === 'USD'
        ? 'International food security humanitarian support'
        : 'Food security humanitarian support';

    const headers: Record<string, string> = {
      Authorization: `Bearer ${chapaKey}`,
      'Content-Type': 'application/json',
    };
    if (!useV1) {
      headers['Idempotency-Key'] = txRef;
    }

    const payload = useV1
      ? {
          amount: totalAmount.toFixed(2),
          currency,
          email,
          first_name: firstName,
          last_name: lastName || 'Supporter',
          tx_ref: txRef,
          return_url: `${baseUrl}/#/donate?payment=success&provider=chapa`,
          callback_url: `${baseUrl}/api/payments/chapa/webhook`,
          customization: {
            title: 'GoFund Tigray',
            description,
          },
        }
      : {
          amount: amountMinor,
          currency,
          merchant_reference: txRef.slice(0, 20),
          customer: {
            first_name: firstName,
            last_name: lastName || 'Supporter',
            email,
          },
          return_url: `${baseUrl}/#/donate?payment=success&provider=chapa`,
          callback_url: `${baseUrl}/api/payments/chapa/webhook`,
          customization: {
            title: 'GoFund Tigray',
            description,
          },
        };

    try {
      const chapaRes = await fetch(requestUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
      });

      const data = (await chapaRes.json()) as {
        status?: string;
        message?: string;
        checkout_url?: string;
        data?: { checkout_url?: string };
      };

      const checkoutUrl = data.data?.checkout_url ?? data.checkout_url;
      if (!chapaRes.ok || !checkoutUrl) {
        console.error('[payments:chapa] Initialize error:', chapaRes.status);
        res.status(502).json({
          error: 'CHAPA_API_ERROR',
          message:
            typeof data.message === 'string'
              ? data.message
              : 'Unable to initialize Chapa checkout right now. Please verify the API key and try again.',
        });
        return;
      }

      if (!isAllowedHostedUrl(checkoutUrl, ['chapa.co', 'chapa.global'])) {
        res.status(502).json({
          error: 'INVALID_CHECKOUT_URL',
          message: 'Received an unexpected checkout URL from payment provider.',
        });
        return;
      }

      res.json({
        provider: 'chapa',
        txRef,
        checkoutUrl,
        mode: getChapaMode(chapaKey),
        totalAmount,
        currency,
      });
    } catch {
      res.status(502).json({
        error: 'CHAPA_NETWORK_ERROR',
        message: 'Could not reach Chapa. Please check network connectivity and try again.',
      });
    }
  });

  if (IS_PROD) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    const cfg = getPaymentConfig();
    console.log(
      `GoFund Tigray server listening on http://localhost:${PORT} (stripe: ${cfg.stripe.mode}, chapa: ${cfg.chapa.mode})`
    );
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
