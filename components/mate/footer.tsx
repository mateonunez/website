import Link from 'next/link';
import { AnalyticsSettings } from '@/components/providers/analytics-provider';
import personal from '@/lib/config/personal';
import { getFooterSocialLinks } from '@/lib/config/social';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="folio">
        <div className="flex flex-wrap gap-6 justify-between items-end py-10">
          <div className="min-w-0">
            <p className="mb-2">Send me a song.</p>
            <a href={`mailto:${personal.email}`} className="folio-title hover:underline underline-offset-4">
              {personal.email}
            </a>
          </div>
          <nav aria-label="Elsewhere" className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">
            {getFooterSocialLinks().map(({ name, href }) => (
              <a key={name} href={href} rel="me" className="hover:underline">
                {name}
              </a>
            ))}
            <a href="/api/rss" className="hover:underline">
              RSS
            </a>
          </nav>
        </div>
        <div className="flex flex-wrap gap-3 justify-between py-6 border-t text-sm text-muted-foreground">
          <span>
            © {new Date().getFullYear()} {personal.name}
          </span>
          <AnalyticsSettings />
          <Link className="hover:underline" href={`https://github.com/${personal.social.github}/website`}>
            Source on GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
