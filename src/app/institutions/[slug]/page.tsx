import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { institutions, getInstitutionBySlug } from '@/data/institutions';
import { incidents } from '@/data/incidents';
import { IncidentCard } from '@/components/ui/IncidentCard';
import { StatCard } from '@/components/ui/StatCard';

interface InstitutionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return institutions.map((inst) => ({ slug: inst.slug }));
}

export async function generateMetadata({ params }: InstitutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) return { title: 'Institution Not Found' };
  return {
    title: `${institution.abbreviation} — ${institution.name}`,
    description: institution.description,
  };
}

function formatNumber(num: number): string {
  if (num >= 10000000) return `${(num / 10000000).toFixed(1)} Crore`;
  if (num >= 100000) return `${(num / 100000).toFixed(1)} Lakh`;
  return num.toLocaleString('en-IN');
}

export default async function InstitutionPage({ params }: InstitutionPageProps) {
  const { slug } = await params;
  const institution = getInstitutionBySlug(slug);
  if (!institution) notFound();

  const relatedIncidents = incidents.filter(i => i.conductingBodyId === institution.id);
  const totalAffected = relatedIncidents.reduce((sum, i) => sum + (i.registeredCandidates || 0), 0);
  const cancelledCount = relatedIncidents.filter(i => i.examCancelled).length;
  const reExamCount = relatedIncidents.filter(i => i.reExamConducted).length;

  return (
    <>
      {/* Header */}
      <section className="bg-white border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link href="/institutions" className="text-xs font-semibold uppercase tracking-wider text-ink-faint hover:text-ink transition-colors">
            ← All Institutions
          </Link>

          <h1 className="font-display text-3xl sm:text-4xl font-bold text-ink mt-4">
            {institution.abbreviation}
          </h1>
          <p className="text-base text-ink-muted mt-1">{institution.name}</p>
          {institution.responsibleMinistry && (
            <p className="text-sm text-ink-faint mt-1">Under: {institution.responsibleMinistry}</p>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-8">
            <StatCard value={relatedIncidents.length.toString()} label="Documented Incidents" />
            <StatCard value={formatNumber(totalAffected)} label="Candidates Affected" />
            <StatCard value={cancelledCount.toString()} label="Exams Cancelled" />
            <StatCard value={reExamCount.toString()} label="Re-examinations" />
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="bg-ivory border-b border-parchment">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-ink-muted mb-4">Overview</h2>
          <p className="text-sm text-ink-muted leading-relaxed max-w-3xl">{institution.description}</p>

          {institution.examsCondacted.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint mb-2">Exams Conducted</h3>
              <div className="flex flex-wrap gap-2">
                {institution.examsCondacted.map((exam) => (
                  <span key={exam} className="filter-chip">{exam}</span>
                ))}
              </div>
            </div>
          )}

          {institution.controversies && institution.controversies.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint mb-2">Major Controversies</h3>
              <ul className="space-y-1">
                {institution.controversies.map((c, idx) => (
                  <li key={idx} className="text-sm text-ink-muted flex gap-2">
                    <span className="text-alert shrink-0">•</span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {institution.reforms && institution.reforms.length > 0 && (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-faint mb-2">Reforms</h3>
              <ul className="space-y-1">
                {institution.reforms.map((r, idx) => (
                  <li key={idx} className="text-sm text-ink-muted flex gap-2">
                    <span className="text-verified shrink-0">•</span>
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Related Incidents */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-ink mb-8">
            Documented Incidents
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedIncidents
              .sort((a, b) => b.year - a.year)
              .map((incident) => (
                <IncidentCard key={incident.id} incident={incident} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
