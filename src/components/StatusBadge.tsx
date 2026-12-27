interface StatusBadgeProps {
  label: string;
  variant?: 'hero' | 'footer';
}

export function StatusBadge({ label, variant = 'hero' }: StatusBadgeProps) {
  const bgClass = variant === 'footer' ? 'bg-wine-dark' : 'bg-wine';

  return (
    <span
      role="status"
      className={`inline-flex items-center gap-gutter-xs rounded-full border border-dark-outline-variant ${bgClass} px-3 py-1 text-gold-light`}
    >
      <span className="w-2 h-2 rounded-full bg-gold-light shrink-0" aria-hidden="true" />
      <span className="font-label text-label-md whitespace-nowrap">{label}</span>
    </span>
  );
}
