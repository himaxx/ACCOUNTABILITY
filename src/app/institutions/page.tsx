import { Metadata } from 'next';
import Link from 'next/link';
import { institutions } from '@/data/institutions';
import { incidents } from '@/data/incidents';

export const metadata: Metadata = {
  title: 'Institutions — Examination Conducting Bodies',
  description: 'Profiles of examination-conducting bodies including NTA, SSC, CBSE, BPSC, and others. Documented incidents, controversies, and reforms.',
};

function formatNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Cr`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)}L`;
  return num.toLocaleString('en-IN');
}

export default function InstitutionsPage() {
  // Sort by number of incidents descending
  const sortedInstitutions = [...institutions].sort(
    (a, b) => b.incidentIds.length - a.incidentIds.length
  );

  return (
    <>
      {/* Header */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-faint mb-3">
            Profiles
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            Institutions
          </h1>
          <p className="mt-4 text-base text-ink-muted max-w-2xl leading-relaxed">
            Profiles of examination-conducting bodies responsible for administering
            the exams documented in this database. Each profile includes documented
            incidents, controversies, and reforms.
          </p>
        </div>
      </section>

      {/* Institution Grid */}
      <section className="bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="space-y-4">
            {sortedInstitutions.map((inst) => {
              const relatedIncidents = incidents.filter(i => i.conductingBodyId === inst.id);
              const totalAffected = relatedIncidents.reduce(
                (sum, i) => sum + (i.registeredCandidates || 0), 0
              );
              const cancelledCount = relatedIncidents.filter(i => i.examCancelled).length;

              return (
                <Link
                  key={inst.id}
                  href={`/institutions/${inst.slug}`}
                  className="block group"
                >
                  <article className="bg-white border border-parchment p-6 hover:border-ink-muted/40 transition-colors">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h2 className="text-base font-semibold text-ink group-hover:text-alert transition-colors">
                            {inst.abbreviation}
                          </h2>
                          <span className={`text-[10px] px-2 py-0.5 font-semibold uppercase tracking-wider rounded-sm ${
                            inst.type === 'central' ? 'bg-investigation-bg text-investigation' :
                            inst.type === 'state' ? 'bg-disputed-bg text-disputed' :
                            inst.type === 'autonomous' ? 'bg-allegation-bg text-allegation' :
                            'bg-unverified-bg text-unverified'
                          }`}>
                            {inst.type}
                          </span>
                        </div>
                        <p className="text-xs text-ink-faint">{inst.name}</p>
                        {inst.responsibleMinistry && (
                          <p className="text-xs text-ink-faint mt-0.5">Under: {inst.responsibleMinistry}</p>
                        )}
                        {inst.state && (
                          <p className="text-xs text-ink-faint mt-0.5">State: {inst.state}</p>
                        )}
                      </div>

                      {/* Stats */}
                      <div className="flex gap-6 shrink-0">
                        <div className="text-right">
                          <p className="font-mono-data text-xl font-bold text-ink">{inst.incidentIds.length}</p>
                          <p className="text-[10px] text-ink-faint uppercase tracking-wider">Cases</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono-data text-xl font-bold text-ink">{formatNumber(totalAffected)}</p>
                          <p className="text-[10px] text-ink-faint uppercase tracking-wider">Affected</p>
                        </div>
                        <div className="text-right">
                          <p className="font-mono-data text-xl font-bold text-alert">{cancelledCount}</p>
                          <p className="text-[10px] text-ink-faint uppercase tracking-wider">Cancelled</p>
                        </div>
                      </div>
                    </div>
                  </article>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
