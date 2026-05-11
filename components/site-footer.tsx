import Link from 'next/link';
import type { Settings } from '@/lib/types';

const NAV_LINKS = [
  { href: '/projects', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'Studio' },
  { href: '/testimonials', label: 'Clients' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteFooter({ settings }: { settings?: Settings }) {
  const profile = settings?.profile;
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1916] text-white/60">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
        {/* Upper */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 py-16 border-b border-white/10">
          {/* Brand */}
          <div>
            <Link href="/" className="font-display text-white text-xl tracking-[0.12em] uppercase block mb-4">
              {settings?.site_title ?? 'FORMA'}
            </Link>
            <p className="text-sm leading-relaxed text-white/50 max-w-[260px]">
              {profile?.tagline ?? 'An architecture studio of quiet permanence.'}
            </p>
          </div>

          {/* Nav */}
          <div>
            <p className="label text-white/30 mb-5">Navigate</p>
            <nav className="flex flex-col gap-3">
              {NAV_LINKS.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-sm text-white/50 hover:text-white transition-colors underline-grow"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact */}
          <div>
            <p className="label text-white/30 mb-5">Contact</p>
            <div className="flex flex-col gap-2 text-sm text-white/50">
              {profile?.location && <span>{profile.location}</span>}
              {profile?.phone && (
                <a href={`tel:${profile.phone}`} className="hover:text-white transition-colors">
                  {profile.phone}
                </a>
              )}
              {profile?.email && (
                <a href={`mailto:${profile.email}`} className="hover:text-white transition-colors">
                  {profile.email}
                </a>
              )}
            </div>
            {profile?.certifications && (
              <div className="flex gap-2 mt-6 flex-wrap">
                {profile.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="text-[10px] tracking-widest uppercase border border-white/15 text-white/35 px-2 py-1"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Lower */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between py-6 gap-3">
          <p className="text-xs text-white/25">
            © {year} {profile?.name ?? 'FORMA Architecture Studio'}. All rights reserved.
          </p>
          <p className="text-xs text-white/25">
            Architecture · Interiors · New York
          </p>
        </div>
      </div>
    </footer>
  );
}
