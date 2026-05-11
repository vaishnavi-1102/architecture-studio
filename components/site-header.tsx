'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV = [
  { href: '/projects', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'Studio' },
  { href: '/testimonials', label: 'Clients' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteHeader({ siteTitle = 'FORMA' }: { siteTitle?: string }) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerBg = isHome
    ? scrolled
      ? 'bg-[#FDFBF8]/95 backdrop-blur-md border-b border-[#E4DDD5] shadow-sm'
      : 'bg-transparent'
    : 'bg-[#FDFBF8]/95 backdrop-blur-md border-b border-[#E4DDD5]';

  const textColor = isHome && !scrolled ? 'text-white' : 'text-[#1A1916]';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className={`font-display text-lg md:text-xl tracking-[0.12em] uppercase transition-colors duration-300 ${textColor}`}
            >
              {siteTitle}
            </Link>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8">
              {NAV.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={`label underline-grow transition-colors duration-300 ${
                    pathname.startsWith(href)
                      ? isHome && !scrolled
                        ? 'text-white/90'
                        : 'text-[#8B6645]'
                      : isHome && !scrolled
                      ? 'text-white/70 hover:text-white'
                      : 'text-[#8A7F72] hover:text-[#1A1916]'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link
                href="/contact"
                className={`label px-5 py-2.5 border transition-all duration-300 hover:scale-[0.98] ${
                  isHome && !scrolled
                    ? 'border-white/40 text-white hover:bg-white hover:text-[#1A1916]'
                    : 'border-[#8B6645] text-[#8B6645] hover:bg-[#8B6645] hover:text-white'
                }`}
              >
                Enquire
              </Link>
            </nav>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen(!open)}
              className={`md:hidden p-2 transition-colors duration-300 ${textColor}`}
              aria-label="Menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-[#1A1916] flex flex-col pt-20 px-8"
          >
            <button
              onClick={() => setOpen(false)}
              className="absolute top-5 right-6 text-white/60 hover:text-white"
            >
              <X size={22} />
            </button>
            <nav className="flex flex-col gap-6 mt-8">
              {NAV.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 + 0.1 }}
                >
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className="font-display text-3xl text-white/80 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto pb-12 border-t border-white/10 pt-8">
              <p className="label text-white/30">FORMA Architecture Studio</p>
              <p className="text-sm text-white/40 mt-2">New York, NY</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
