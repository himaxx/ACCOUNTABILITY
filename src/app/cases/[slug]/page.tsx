import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { incidents, getIncidentBySlug } from '@/data/incidents';
import { getInstitutionById } from '@/data/institutions';
import { getSourceById } from '@/data/sources';
import { VerificationBadge } from '@/components/ui/VerificationBadge';
import { CaseTimeline } from '@/components/ui/CaseTimeline';
import { EvidenceBlock } from '@/components/ui/EvidenceBlock';
import { StatCard } from '@/components/ui/StatCard';

interface CasePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return incidents.map((incident) => ({
    slug: incident.slug,
  }));
}

export async function generateMetadata({ params }: CasePageProps): Promise<Metadata> {
  const { slug } = await params;
  const incident = getIncidentBySlug(slug);
  if (!incident) return { title: 'Case Not Found' };

  const title = `${incident.examAbbreviation || incident.examName} ${incident.year} — Paper Leak: Timeline, Evidence & Accountability`;
  const description = incident.incidentSummary;

  return {
    title,
    description,
    openGraph: { title, description },
  };
}

function formatNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Crore`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)} Lakh`;
  return num.toLocaleString('en-IN');
}

const LEGAL_STATUS_LABELS: Record<string, string> = {
  accused: '⊘ Accused',
  arrested: '◉ Arrested',
  chargesheeted: '◉ Chargesheeted',
  convicted: '● Convicted',
  acquitted: '○ Acquitted',
  absconding: '⊗ Absconding',
  unknown: '? Status Unknown',
};

export default async function CasePage({ params }: CasePageProps) {
  const { slug } = await params;
  const incident = getIncidentBySlug(slug);
  if (!incident) notFound();

  const institution = getInstitutionById(incident.conductingBodyId);
  const relatedSources = incident.sourceIds
    .map((id) => getSourceById(id))
    .filter(Boolean);

  return (
    <>
      {/* Case Header */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex items-start justify-between gap-4 mb-6">
            <Link
              href="/paper-leaks"
              className="text-xs font-semibold uppercase tracking-wider text-ink-faint hover:text-ink transition-colors"
            >
              ← All Cases
            </Link>
            <VerificationBadge status={incident.verificationStatus} size="md" />
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink">
            {incident.examAbbreviation || incident.examName}
            <span className="text-ink-faint font-normal ml-3">{incident.year}</span>
          </h1>

          <p className="mt-3 text-sm text-ink-muted">
            {institution?.name || 'Unknown conducting body'} &middot;{' '}
            {incident.nationalOrStateLevel === 'national' ? 'National' : 'State'} &middot;{' '}
            {incident.states.filter(s => s !== 'all-india').map(s => s.replace(/-/g, ' ')).join(', ') || 'All India'}
          </p>

          {/* Key Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-10">
            {incident.registeredCandidates && (
              <StatCard
                value={formatNumber(incident.registeredCandidates)}
                label="Candidates"
                sublabel={incident.registeredCandidatesApproximate ? 'Approximate' : 'Registered'}
                variant="large"
              />
            )}
            <div className="py-4">
              <p className={`stat-value text-3xl sm:text-4xl ${incident.examCancelled ? 'text-alert' : 'text-verified'}`}>
                {incident.examCancelled ? 'Yes' : 'No'}
              </p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Exam Cancelled
              </p>
            </div>
            {incident.arrests !== undefined && incident.arrests > 0 && (
              <StatCard value={`${incident.arrests}`} label="Arrests" />
            )}
            {incident.convictions !== undefined && incident.convictions > 0 && (
              <StatCard value={`~${incident.convictions}`} label="Convictions" />
            )}
          </div>
        </div>
      </section>

      {/* What Happened */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-6">
            What Happened
          </h2>
          <div className="prose prose-sm max-w-none text-ink-muted leading-relaxed">
            <p>{incident.detailedDescription}</p>
          </div>
        </div>
      </section>

      {/* Case Timeline */}
      {incident.timeline && incident.timeline.length > 0 && (
        <section className="bg-white border-b border-parchment">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-8">
              Timeline
            </h2>
            <CaseTimeline
              items={incident.timeline.map((t, idx) => ({
                date: t.date,
                label: t.label,
                description: t.description,
                active: idx === incident.timeline!.length - 1,
              }))}
            />
          </div>
        </section>
      )}

      {/* Responsibility Chain */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
            Who Was Responsible for What?
          </h2>
          <p className="text-xs text-ink-faint mb-8">
            Institutional chain of responsibility — not an assertion of criminal guilt.
          </p>

          <div className="space-y-4">
            {/* Central Government */}
            {incident.primeMinister && (
              <div className="chain-connector">
                <div className="bg-white border border-parchment p-4">
                  <p className="text-[10px] font-bold tracking-widest text-ink-faint uppercase">Central Government</p>
                  <p className="text-sm font-semibold text-ink mt-1">
                    PM: {incident.primeMinister}
                    {incident.educationMinister && <> &middot; Education Minister: {incident.educationMinister}</>}
                  </p>
                  <p className="text-xs text-ink-faint mt-1">
                    Political accountability: oversight of examination infrastructure
                  </p>
                </div>
              </div>
            )}

            {/* State Government */}
            {incident.chiefMinister && (
              <div className="chain-connector">
                <div className="bg-white border border-parchment p-4">
                  <p className="text-[10px] font-bold tracking-widest text-ink-faint uppercase">State Government</p>
                  <p className="text-sm font-semibold text-ink mt-1">CM: {incident.chiefMinister}</p>
                  <p className="text-xs text-ink-faint mt-1">
                    Administrative oversight of state-level examination and law enforcement
                  </p>
                </div>
              </div>
            )}

            {/* Conducting Body */}
            {institution && (
              <div className="chain-connector">
                <div className="bg-white border border-parchment p-4">
                  <p className="text-[10px] font-bold tracking-widest text-ink-faint uppercase">Conducting Body</p>
                  <p className="text-sm font-semibold text-ink mt-1">{institution.name} ({institution.abbreviation})</p>
                  {institution.responsibleMinistry && (
                    <p className="text-xs text-ink-faint mt-1">Under: {institution.responsibleMinistry}</p>
                  )}
                </div>
              </div>
            )}

            {/* Investigation */}
            {incident.investigatingAgencies.length > 0 && (
              <div>
                <div className="bg-white border border-parchment p-4">
                  <p className="text-[10px] font-bold tracking-widest text-ink-faint uppercase">Investigating Agencies</p>
                  <p className="text-sm font-semibold text-ink mt-1">
                    {incident.investigatingAgencies.join(', ')}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Accused & Legal Status */}
      {incident.accusedPeople.length > 0 && (
        <section className="bg-white border-b border-parchment">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
              Accused & Legal Status
            </h2>
            <p className="text-xs text-ink-faint mb-8">
              Legal status as documented. &ldquo;Accused&rdquo; or &ldquo;arrested&rdquo; does not
              imply guilt. Only a final court verdict establishes criminal liability.
            </p>

            <div className="space-y-3">
              {incident.accusedPeople.map((person, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-4 border border-parchment p-4 bg-ivory/50"
                >
                  <div>
                    <p className="text-sm font-semibold text-ink">{person.name}</p>
                    {person.role && (
                      <p className="text-xs text-ink-muted mt-0.5">{person.role}</p>
                    )}
                    {person.notes && (
                      <p className="text-xs text-ink-faint mt-1 italic">{person.notes}</p>
                    )}
                  </div>
                  <span className="text-xs font-mono-data whitespace-nowrap text-ink-muted">
                    {LEGAL_STATUS_LABELS[person.legalStatus] || person.legalStatus}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Government Response */}
      {incident.governmentResponse && (
        <section className="bg-ivory border-b border-parchment">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-6">
              Government Response
            </h2>
            <div className="evidence-card" data-status="verified">
              <p className="text-sm text-ink-muted leading-relaxed">
                {incident.governmentResponse}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Court Cases */}
      {incident.courtCases && incident.courtCases.length > 0 && (
        <section className="bg-white border-b border-parchment">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-6">
              Court Proceedings
            </h2>
            <div className="space-y-4">
              {incident.courtCases.map((courtCase, idx) => (
                <div key={idx} className="evidence-card" data-status="verified">
                  {courtCase.caseName && (
                    <p className="text-xs font-bold tracking-widest text-ink-faint uppercase mb-1">
                      {courtCase.caseName}
                    </p>
                  )}
                  <p className="text-sm font-semibold text-ink">
                    {courtCase.court}
                    {courtCase.year && <span className="text-ink-faint font-normal"> ({courtCase.year})</span>}
                  </p>
                  {courtCase.outcome && (
                    <p className="text-sm text-ink-muted mt-2 leading-relaxed">{courtCase.outcome}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sourced Claims with Verification */}
      {incident.sourcedClaims && incident.sourcedClaims.length > 0 && (
        <section className="bg-ivory border-b border-parchment">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-2">
              Claims Requiring Verification
            </h2>
            <p className="text-xs text-ink-faint mb-8">
              The following claims from the research document require independent verification.
            </p>
            <div className="space-y-4">
              {incident.sourcedClaims.map((claim, idx) => (
                <div key={idx} className="bg-white border border-parchment p-5">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <p className="text-sm font-semibold text-ink">{claim.claim}</p>
                    <VerificationBadge status={claim.verificationStatus} size="sm" />
                  </div>
                  {claim.notes && (
                    <p className="text-xs text-ink-faint mt-2 italic">{claim.notes}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sources */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-6">
            Sources
          </h2>
          <div className="space-y-3">
            {relatedSources.map((source) => source && (
              <div key={source.id} className="flex items-start gap-3 text-sm">
                <span className="font-mono-data text-xs text-ink-faint shrink-0 mt-0.5">
                  [{source.id}]
                </span>
                <div>
                  <p className="text-ink-muted">
                    {source.title}
                    {source.publication && <span className="text-ink-faint"> — {source.publication}</span>}
                  </p>
                  {source.url && (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-investigation hover:underline break-all"
                    >
                      {source.url}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Navigation */}
      <section className="bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-wrap gap-4">
          <Link
            href="/paper-leaks"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
          >
            ← All Cases
          </Link>
          <Link
            href="/timeline"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-muted hover:text-ink transition-colors"
          >
            View Timeline →
          </Link>
        </div>
      </section>
    </>
  );
}
