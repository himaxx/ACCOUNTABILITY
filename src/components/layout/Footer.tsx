import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-ink text-white/70 no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Branding */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-white flex items-center justify-center">
                <span className="text-ink text-xs font-bold">?</span>
              </div>
              <span className="text-sm font-semibold tracking-wide text-white uppercase">
                Who Is Accountable
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-md text-white/50">
              An independent, evidence-based civic accountability platform documenting
              failures in India&apos;s education and public examination ecosystem. Every
              major claim is sourced and verification statuses are transparent.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/paper-leaks" className="hover:text-white transition-colors">Paper Leaks</Link></li>
              <li><Link href="/timeline" className="hover:text-white transition-colors">Timeline</Link></li>
              <li><Link href="/map" className="hover:text-white transition-colors">India Map</Link></li>
              <li><Link href="/accountability" className="hover:text-white transition-colors">Accountability</Link></li>
              <li><Link href="/institutions" className="hover:text-white transition-colors">Institutions</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">
              About
            </h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/methodology" className="hover:text-white transition-colors">Methodology</Link></li>
              <li><Link href="/sources" className="hover:text-white transition-colors">Sources</Link></li>
              <li><Link href="/corrections" className="hover:text-white transition-colors">Corrections</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <p className="text-xs text-white/30">
              This is an independent civic accountability project. Not affiliated with any
              political party, government body, or commercial organization.
            </p>
            <p className="text-xs text-white/30">
              Data last reviewed: July 2026
            </p>
          </div>
          <p className="text-xs text-white/20 mt-4">
            Editorial standards require all major claims to be sourced. Verification
            statuses are displayed transparently. Corrections are published openly.
          </p>
        </div>
      </div>
    </footer>
  );
}
