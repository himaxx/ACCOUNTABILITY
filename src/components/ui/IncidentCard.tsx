import Link from 'next/link';
import { Incident } from '@/data/types';
import { VerificationBadge } from './VerificationBadge';
import { getInstitutionById } from '@/data/institutions';

interface IncidentCardProps {
  incident: Incident;
}

export function IncidentCard({ incident }: IncidentCardProps) {
  const institution = getInstitutionById(incident.conductingBodyId);

  const formatNumber = (num: number): string => {
    if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Cr`;
    if (num >= 100000) return `${(num / 100000).toFixed(1)} L`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <Link href={`/cases/${incident.slug}`} className="block group">
      <article className="evidence-card hover:border-ink-muted/40 transition-colors" data-status={incident.examCancelled ? 'alert' : 'verified'}>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-base font-semibold text-ink group-hover:text-alert transition-colors">
              {incident.examAbbreviation || incident.examName}
            </h3>
            <p className="text-xs text-ink-faint mt-0.5">
              {institution?.abbreviation || 'Unknown Body'} &middot; {incident.year}
              {incident.states.filter(s => s !== 'all-india').length > 0 && (
                <> &middot; {incident.states.filter(s => s !== 'all-india').join(', ').replace(/-/g, ' ')}</>
              )}
            </p>
          </div>
          <VerificationBadge status={incident.verificationStatus} size="sm" showLabel={false} />
        </div>

        {/* Summary */}
        <p className="text-sm text-ink-muted leading-relaxed line-clamp-2 mb-4">
          {incident.incidentSummary}
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs">
          {incident.registeredCandidates && (
            <span className="font-mono-data text-ink">
              {formatNumber(incident.registeredCandidates)} <span className="text-ink-faint font-sans">candidates</span>
            </span>
          )}
          {incident.examCancelled && (
            <span className="font-semibold text-alert uppercase tracking-wider">Cancelled</span>
          )}
          {incident.reExamConducted && (
            <span className="text-ink-faint">Re-exam held</span>
          )}
          {incident.arrests && incident.arrests > 0 && (
            <span className="font-mono-data text-ink">
              {incident.arrests} <span className="text-ink-faint font-sans">arrests</span>
            </span>
          )}
        </div>
      </article>
    </Link>
  );
}
