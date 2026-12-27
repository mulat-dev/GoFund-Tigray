import { useEffect, useState } from 'react';

export type ProviderMode = 'live' | 'test' | 'unconfigured';

export interface ProviderStatus {
  configured: boolean;
  webhookConfigured: boolean;
  mode: ProviderMode;
  currencies: string[];
}

export interface LivePaymentConfig {
  stripe: ProviderStatus;
  chapa: ProviderStatus;
}

const DEFAULT_CONFIG: LivePaymentConfig = {
  stripe: {
    configured: false,
    webhookConfigured: false,
    mode: 'unconfigured',
    currencies: ['USD', 'GBP', 'EUR', 'CAD'],
  },
  chapa: {
    configured: false,
    webhookConfigured: false,
    mode: 'unconfigured',
    currencies: ['ETB', 'USD'],
  },
};

export function usePaymentConfig() {
  const [config, setConfig] = useState<LivePaymentConfig>(DEFAULT_CONFIG);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/payments/config', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return;
        const data = (await res.json()) as Partial<LivePaymentConfig>;
        if (!active || !data.stripe || !data.chapa) return;
        setConfig({
          stripe: data.stripe,
          chapa: data.chapa,
        });
      })
      .catch(() => {
        // Keep safe unconfigured defaults if API is unavailable
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const hasLive =
    config.stripe.mode === 'live' || config.chapa.mode === 'live';
  const hasTest =
    !hasLive &&
    (config.stripe.mode === 'test' || config.chapa.mode === 'test');

  return { config, loading, hasLive, hasTest };
}
