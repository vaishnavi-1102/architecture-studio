import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import AnimatedSection from '@/components/animated-section';
import StatsRow from '@/components/stats-row';
import { getSettings, FALLBACK_IMAGES } from '@/lib/api';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Studio' };

export default async function AboutPage() {
  const settings = await getSettings();
  const { profile } = settings;

  const stats = [
    { value: profile.founded ? `${new Date().getFullYear() - Number(profile.founded)}` : '15+', label: 'Years in Practice' },
    { value: '80+', label: 'Completed Projects' },
    { value: '12', label: 'Awards & Honours' },
    { value: '4', label: 'Countries' },
  ];

  const profileImage = profile.about_image ?? FALLBACK_IMAGES.about;

  return (
    <>
      <SiteHeader siteTitle={settings.site_title} />

      {/* Header */}
      <section className="pt-40 pb-20 px-6 md:px-10 lg:px-16 bg-[#FDFBF8] border-b border-[#E4DDD5]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <p className="label mb-4">About the Studio</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-[#1A1916] max-w-3xl leading-tight">
              Architecture of<br /><em>Quiet Permanence</em>
            </h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Main profile */}
      <section className="py-24 md:py-32 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-start">
            {/* Image */}
            <AnimatedSection direction="left">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={profileImage}
                  alt={profile.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>

            {/* Content */}
            <AnimatedSection direction="right" delay={0.15}>
              <p className="label mb-6">{profile.title ?? 'Principal Architect'}</p>
              <h2 className="font-display text-4xl text-[#1A1916] mb-8">{profile.name}</h2>

              <div className="space-y-5 text-[#8A7F72] leading-relaxed">
                <p>{profile.description}</p>
                {profile.philosophy && (
                  <blockquote className="border-l-2 border-[#C49A72] pl-5 font-display text-xl text-[#1A1916] italic my-8">
                    &ldquo;{profile.philosophy}&rdquo;
                  </blockquote>
                )}
                <p>
                  Based in {profile.location ?? 'New York'}, the studio was founded in{' '}
                  {profile.founded ?? '2009'} with a commitment to architecture that is site-specific,
                  material-honest, and enduringly livable.
                </p>
              </div>

              {/* Certifications */}
              {profile.certifications && profile.certifications.length > 0 && (
                <div className="mt-8">
                  <p className="label mb-3">Credentials</p>
                  <div className="flex gap-3 flex-wrap">
                    {profile.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="label border border-[#C8BFB5] text-[#8A7F72] px-3 py-2"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Awards */}
              {profile.awards && profile.awards.length > 0 && (
                <div className="mt-8">
                  <p className="label mb-4">Awards & Recognition</p>
                  <ul className="space-y-2">
                    {profile.awards.map((award) => (
                      <li key={award} className="flex items-center gap-3 text-sm text-[#8A7F72]">
                        <span className="w-4 h-px bg-[#C49A72] shrink-0" />
                        {award}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 md:px-10 lg:px-16 bg-[#1A1916]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <StatsRow stats={stats} dark />
          </AnimatedSection>
        </div>
      </section>

      {/* Studio image + philosophy */}
      <section className="py-24 md:py-32 bg-[#F2EDE6]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <AnimatedSection>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={FALLBACK_IMAGES.studio}
                  alt="Studio space"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={FALLBACK_IMAGES.contact}
                  alt="Project detail"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-[#E4DDD5] pt-16">
              {[
                { title: 'Context First', body: 'Every project begins with a deep reading of site, history, and programme. We do not impose a style — we discover what a project needs to be.' },
                { title: 'Material Honesty', body: 'We choose materials for their inherent qualities and long-term performance. Concrete, timber, stone, and glass are used for what they are, not what they pretend to be.' },
                { title: 'Craft & Detail', body: 'The quality of architecture is felt in its details. We work closely with craftspeople and contractors to ensure that what is designed is built with care.' },
              ].map(({ title, body }, i) => (
                <AnimatedSection key={title} delay={i * 0.1}>
                  <p className="label text-[#B8B0A4] mb-3">0{i + 1}</p>
                  <h3 className="font-display text-2xl text-[#1A1916] mb-3">{title}</h3>
                  <p className="text-sm text-[#8A7F72] leading-relaxed">{body}</p>
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-10 lg:px-16 bg-[#FDFBF8] border-t border-[#E4DDD5]">
        <div className="max-w-[1400px] mx-auto text-center">
          <AnimatedSection>
            <p className="label mb-4">Work With Us</p>
            <h2 className="font-display text-4xl md:text-5xl text-[#1A1916] mb-6 max-w-xl mx-auto leading-tight">
              Let&apos;s Build Something Together
            </h2>
            <p className="text-[#8A7F72] mb-10 max-w-sm mx-auto">
              We welcome enquiries from clients who share our commitment to thoughtful, enduring design.
            </p>
            <Link
              href="/contact"
              className="inline-block label px-10 py-4 bg-[#1A1916] text-white hover:bg-[#2E2C28] transition-colors"
            >
              Get in Touch
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <SiteFooter settings={settings} />
    </>
  );
}
