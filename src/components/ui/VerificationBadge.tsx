import { VerificationStatus, VERIFICATION_LABELS } from '@/data/types';

interface VerificationBadgeProps {
  status: VerificationStatus;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

const STATUS_STYLES: Record<VerificationStatus, string> = {
  verified: 'bg-verified-bg text-verified border-verified/20',
  partially_verified: 'bg-disputed-bg text-disputed border-disputed/20',
  disputed: 'bg-disputed-bg text-disputed border-disputed/20',
  allegation: 'bg-allegation-bg text-allegation border-allegation/20',
  under_investigation: 'bg-investigation-bg text-investigation border-investigation/20',
  false_debunked: 'bg-alert-bg text-alert border-alert/20',
  unverified: 'bg-unverified-bg text-unverified border-unverified/20',
};

const SIZE_STYLES = {
  sm: 'text-[10px] px-2 py-0.5',
  md: 'text-xs px-2.5 py-1',
  lg: 'text-sm px-3 py-1.5',
};

export function VerificationBadge({ status, size = 'md', showLabel = true }: VerificationBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold tracking-wide uppercase border rounded-sm ${STATUS_STYLES[status]} ${SIZE_STYLES[size]}`}
    >
      {showLabel ? VERIFICATION_LABELS[status] : VERIFICATION_LABELS[status].split(' ')[0]}
    </span>
  );
}
