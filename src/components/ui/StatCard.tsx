import { VerificationStatus } from '@/data/types';
import { VerificationBadge } from './VerificationBadge';

interface StatCardProps {
  value: string | number;
  label: string;
  sublabel?: string;
  verificationStatus?: VerificationStatus;
  href?: string;
  variant?: 'default' | 'alert' | 'large';
}

export function StatCard({
  value,
  label,
  sublabel,
  verificationStatus,
  variant = 'default',
}: StatCardProps) {
  const valueSize = variant === 'large'
    ? 'text-5xl sm:text-6xl lg:text-7xl'
    : 'text-3xl sm:text-4xl';

  return (
    <div className={`group ${variant === 'alert' ? 'evidence-card' : ''}`} data-status={variant === 'alert' ? 'alert' : undefined}>
      <div className={variant !== 'alert' ? 'py-4' : ''}>
        <p className={`stat-value ${valueSize} ${variant === 'alert' ? 'text-alert' : 'text-ink'}`}>
          {value}
        </p>
        <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-ink-muted">
          {label}
        </p>
        {sublabel && (
          <p className="mt-1 text-xs text-ink-faint">{sublabel}</p>
        )}
        {verificationStatus && (
          <div className="mt-3">
            <VerificationBadge status={verificationStatus} size="sm" />
          </div>
        )}
      </div>
    </div>
  );
}
