interface EvidenceBlockProps {
  evidenceNumber?: string;
  source: string;
  date?: string;
  excerpt: string;
  url?: string;
  status?: 'verified' | 'disputed' | 'allegation' | 'under_investigation' | 'alert';
}

export function EvidenceBlock({
  evidenceNumber,
  source,
  date,
  excerpt,
  url,
  status = 'verified',
}: EvidenceBlockProps) {
  return (
    <div className="evidence-card" data-status={status}>
      <div className="flex items-start justify-between gap-4 mb-3">
        <div>
          {evidenceNumber && (
            <p className="text-[10px] font-bold tracking-widest text-ink-faint uppercase mb-1">
              Evidence #{evidenceNumber}
            </p>
          )}
          <p className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
            {source}
          </p>
        </div>
        {date && (
          <p className="text-xs font-mono-data text-ink-faint whitespace-nowrap">{date}</p>
        )}
      </div>

      <blockquote className="text-sm leading-relaxed text-ink-light border-l-0 pl-0 italic">
        &ldquo;{excerpt}&rdquo;
      </blockquote>

      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold uppercase tracking-wider text-investigation hover:text-ink transition-colors"
        >
          View Source
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
          </svg>
        </a>
      )}
    </div>
  );
}
