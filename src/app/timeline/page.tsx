import { Metadata } from 'next';
import Link from 'next/link';
import { incidents } from '@/data/incidents';
import { getInstitutionById } from '@/data/institutions';
import { VerificationBadge } from '@/components/ui/VerificationBadge';

export const metadata: Metadata = {
  title: 'Master Timeline — India Examination Failures (1990–2026)',
  description: 'A chronological timeline of every documented examination paper leak, cancellation, and failure across India from 1990 to 2026.',
};

function formatNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  return num.toLocaleString('en-IN');
}

export default function TimelinePage() {
  const sortedIncidents = [...incidents].sort((a, b) => {
    const dateA = a.examDate || `${a.year}-01-01`;
    const dateB = b.examDate || `${b.year}-01-01`;
    return dateA.localeCompare(dateB);
  });

  // Group by year
  const grouped = sortedIncidents.reduce<Record<number, typeof incidents>>((acc, inc) => {
    if (!acc[inc.year]) acc[inc.year] = [];
    acc[inc.year].push(inc);
    return acc;
  }, {});

  const years = Object.keys(grouped).map(Number).sort();

  return (
    <>
      {/* Header */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint mb-3">
            Chronological Record
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Master Timeline
          </h1>
          <p className="mt-4 text-base text-ink-muted max-w-2xl leading-relaxed">
            Every documented examination failure, from 2008 to 2026. Click any
            event to explore the full case.
          </p>

          {/* Year quick-nav */}
          <div className="flex flex-wrap gap-2 mt-8">
            {years.map((year) => (
              <a
                key={year}
                href={`#year-${year}`}
                className="filter-chip text-xs"
              >
                {year}
                <span className="text-ink-faint">({grouped[year].length})</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="relative">
            {years.map((year) => (
              <div key={year} id={`year-${year}`} className="mb-12 scroll-mt-24">
                {/* Year marker */}
                <div className="sticky top-16 z-10 bg-ivory pb-4">
                  <div className="flex items-center gap-4">
                    <span className="font-mono-data text-3xl sm:text-4xl font-bold text-ink">{year}</span>
                    <span className="text-xs text-ink-faint uppercase tracking-wider">
                      {grouped[year].length} incident{grouped[year].length > 1 ? 's' : ''}
                    </span>
                    <div className="flex-1 h-px bg-parchment" />
                  </div>
                </div>

                {/* Events */}
                <div className="space-y-4 pl-2">
                  {grouped[year].map((incident) => {
                    const institution = getInstitutionById(incident.conductingBodyId);

                    return (
                      <Link
                        key={incident.id}
                        href={`/cases/${incident.slug}`}
                        className="block group"
                      >
                        <div className="flex gap-4 sm:gap-6 items-start py-4 border-b border-parchment/60 hover:bg-white/50 transition-colors px-3 -mx-3">
                          {/* Date column */}
                          <div className="shrink-0 w-20">
                            {incident.examDate ? (
                              <p className="text-xs font-mono-data text-ink-faint">
                                {new Date(incident.examDate).toLocaleDateString('en-IN', {
                                  month: 'short',
                                  day: 'numeric',
                                })}
                              </p>
                            ) : (
                              <p className="text-xs font-mono-data text-ink-faint/50">
                                ~{year}
                              </p>
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="text-sm font-semibold text-ink group-hover:text-alert transition-colors">
                                  {incident.examAbbreviation || incident.examName}
                                </h3>
                                <p className="text-xs text-ink-faint mt-0.5">
                                  {institution?.abbreviation || ''} &middot;{' '}
                                  {incident.states.filter(s => s !== 'all-india').map(s => s.replace(/-/g, ' ')).join(', ') || 'All India'}
                                </p>
                              </div>
                              <VerificationBadge
                                status={incident.verificationStatus}
                                size="sm"
                                showLabel={false}
                              />
                            </div>

                            <p className="text-xs text-ink-muted mt-2 line-clamp-2 leading-relaxed">
                              {incident.incidentSummary}
                            </p>

                            {/* Quick stats */}
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11px]">
                              {incident.registeredCandidates && (
                                <span className="font-mono-data text-ink">
                                  {formatNumber(incident.registeredCandidates)} <span className="text-ink-faint font-sans">candidates</span>
                                </span>
                              )}
                              {incident.examCancelled && (
                                <span className="font-semibold text-alert uppercase tracking-wider">Cancelled</span>
                              )}
                              {incident.arrests && incident.arrests > 0 && (
                                <span className="font-mono-data text-ink">
                                  {incident.arrests} <span className="text-ink-faint font-sans">arrested</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
