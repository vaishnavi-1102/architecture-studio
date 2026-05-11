import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import AnimatedSection from '@/components/animated-section';
import StatsRow from '@/components/stats-row';
import ProjectCard from '@/components/project-card';
import TestimonialCard from '@/components/testimonial-card';
import { getSettings, getFeaturedProjects, getTestimonials, FALLBACK_IMAGES } from '@/lib/api';

export default async function HomePage() {
  const [settings, featuredProjects, testimonials] = await Promise.all([
    getSettings(),
    getFeaturedProjects(),
    getTestimonials(),
  ]);

  const { profile } = settings;

  const stats = [
    { value: profile.founded ? `Est. ${profile.founded}` : '15+', label: 'Years of Practice' },
    { value: '80+', label: 'Built Projects' },
    { value: '12', label: 'Awards & Honours' },
    { value: '3', label: 'Certifications' },
  ];

  return (
    <>
      <SiteHeader siteTitle={settings.site_title} />

      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[640px] max-h-[960px] overflow-hidden">
        <Image
          src={FALLBACK_IMAGES.hero}
          alt="Architecture hero"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#1A1916]/60 via-[#1A1916]/20 to-[#1A1916]/75" />

        <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-10 lg:px-16 pb-16 md:pb-24">
          <div className="max-w-[1400px] mx-auto w-full">
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-6 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <span className="w-8 h-px bg-[#C49A72]" />
              <span className="label text-white/60">
                {profile.location} — Architecture Studio
              </span>
            </div>

            {/* Heading */}
            <h1
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white max-w-3xl leading-[1.02] animate-fade-up"
              style={{ animationDelay: '0.35s' }}
            >
              {(settings.hero_heading ?? profile.tagline).split('\n').map((line, i) => (
                <span key={i} className="block">
                  {i === 1 ? <em>{line}</em> : line}
                </span>
              ))}
            </h1>

            {/* Sub + CTA */}
            <div
              className="mt-8 flex flex-col sm:flex-row items-start sm:items-end gap-8 sm:gap-12 animate-fade-up"
              style={{ animationDelay: '0.55s' }}
            >
              <p className="text-white/65 text-base md:text-lg leading-relaxed max-w-md">
                {settings.hero_subheading ?? profile.description}
              </p>
              <div className="flex items-center gap-4 shrink-0">
                <Link
                  href="/projects"
                  className="label px-7 py-3.5 bg-white text-[#1A1916] hover:bg-[#FDFBF8] transition-colors"
                >
                  View Work
                </Link>
                <Link
                  href="/contact"
                  className="label px-7 py-3.5 border border-white/40 text-white hover:bg-white/10 transition-colors"
                >
                  Enquire
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 right-8 md:right-16 flex flex-col items-center gap-2 animate-fade-up" style={{ animationDelay: '0.8s' }}>
          <span className="label text-white/30 rotate-90 origin-center mb-2" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent" />
        </div>
      </section>

      {/* ─── STATS ROW ────────────────────────────────────────── */}
      <section className="bg-[#1A1916] py-10 px-6 md:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <StatsRow stats={stats} dark />
          </AnimatedSection>
        </div>
      </section>

      {/* ─── FEATURED PROJECTS ────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <div className="flex items-end justify-between mb-14">
              <div>
                <p className="label mb-3">Selected Work</p>
                <h2 className="font-display text-4xl md:text-5xl text-[#1A1916]">Featured Projects</h2>
              </div>
              <Link href="/projects" className="label text-[#8B6645] underline-grow hidden md:block">
                View all work →
              </Link>
            </div>
          </AnimatedSection>

          {/* Large feature + side cards */}
          {featuredProjects.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <AnimatedSection delay={0.1}>
                <ProjectCard project={featuredProjects[0]} index={0} large />
              </AnimatedSection>
              <div className="grid grid-rows-2 gap-8">
                {featuredProjects.slice(1, 3).map((p, i) => (
                  <AnimatedSection key={p.id} delay={0.2 + i * 0.1}>
                    <ProjectCard project={p} index={i + 1} />
                  </AnimatedSection>
                ))}
              </div>
            </div>
          )}

          <AnimatedSection>
            <Link href="/projects" className="label text-[#8B6645] underline-grow md:hidden block mt-4">
              View all work →
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── STUDIO PHILOSOPHY ────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-[#F2EDE6]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <AnimatedSection direction="left">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={profile.about_image ?? FALLBACK_IMAGES.about}
                  alt="Studio interior"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {/* Studio name overlay */}
                <div className="absolute bottom-6 left-6">
                  <div className="bg-[#FDFBF8] px-4 py-3">
                    <p className="label text-[#8A7F72]">
                      {profile.location ?? 'New York, NY'}
                    </p>
                    <p className="font-display text-xl mt-0.5 text-[#1A1916]">{settings.site_title}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.15}>
              <div>
                <p className="label mb-4">Our Philosophy</p>
                <h2 className="font-display text-4xl md:text-5xl text-[#1A1916] leading-tight mb-8">
                  Architecture as a<br />
                  <em>Form of Memory</em>
                </h2>
                <div className="space-y-5 text-[#8A7F72] text-base leading-relaxed">
                  <p>{profile.philosophy ?? profile.description}</p>
                  <p>
                    We work with a small number of clients each year to ensure every project receives
                    our full attention from first concept to final detail. Our process is collaborative,
                    transparent, and grounded in craft.
                  </p>
                </div>

                {/* Certifications */}
                {profile.certifications && (
                  <div className="flex gap-3 mt-8 flex-wrap">
                    {profile.certifications.map((cert) => (
                      <span
                        key={cert}
                        className="label border border-[#C8BFB5] text-[#8A7F72] px-3 py-1.5"
                      >
                        {cert}
                      </span>
                    ))}
                  </div>
                )}

                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 label text-[#8B6645] mt-10 group"
                >
                  <span className="underline-grow">About the Studio</span>
                  <span className="w-6 h-px bg-[#8B6645] transition-all duration-300 group-hover:w-10" />
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ─── SERVICES STRIP ───────────────────────────────────── */}
      <section className="py-24 md:py-32 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <div className="flex items-end justify-between mb-14">
              <div>
                <p className="label mb-3">What We Do</p>
                <h2 className="font-display text-4xl md:text-5xl text-[#1A1916]">Services</h2>
              </div>
              <Link href="/services" className="label text-[#8B6645] underline-grow hidden md:block">
                All services →
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-[#E4DDD5]">
            {['Residential Architecture', 'Commercial & Civic', 'Interior Architecture', 'Consultation'].map((title, i) => (
              <AnimatedSection key={title} delay={i * 0.08} className="border-r border-[#E4DDD5] last:border-r-0">
                <div className="p-8 h-full flex flex-col justify-between group hover:bg-[#F2EDE6] transition-colors duration-300">
                  <div>
                    <span className="label text-[#B8B0A4] mb-4 block">0{i + 1}</span>
                    <h3 className="font-display text-2xl text-[#1A1916] group-hover:text-[#8B6645] transition-colors duration-300">
                      {title}
                    </h3>
                  </div>
                  <Link href="/services" className="flex items-center gap-2 label text-[#8B6645] mt-8">
                    <span>Learn more</span>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 10L10 2M10 2H4M10 2V8" stroke="currentColor" strokeWidth="1.5"/>
                    </svg>
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────── */}
      {testimonials.length > 0 && (
        <section className="py-24 md:py-32 px-6 md:px-10 lg:px-16 bg-[#F2EDE6]">
          <div className="max-w-[1400px] mx-auto">
            <AnimatedSection>
              <div className="mb-14">
                <p className="label mb-3">Client Voices</p>
                <h2 className="font-display text-4xl md:text-5xl text-[#1A1916]">What Clients Say</h2>
              </div>
            </AnimatedSection>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((t, i) => (
                <AnimatedSection key={t.id} delay={i * 0.1}>
                  <TestimonialCard testimonial={t} index={i} />
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── FINAL CTA ────────────────────────────────────────── */}
      <section className="relative py-32 md:py-48 overflow-hidden">
        <Image
          src={FALLBACK_IMAGES.hero2}
          alt="Architecture CTA"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#1A1916]/70" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 text-center">
          <AnimatedSection>
            <p className="label text-white/50 mb-5">Begin a Project</p>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mb-8 max-w-2xl mx-auto leading-tight">
              Ready to Build Something Lasting?
            </h2>
            <p className="text-white/60 text-lg max-w-md mx-auto mb-10">
              We take on a limited number of projects each year. Reach out to begin a conversation.
            </p>
            <Link
              href="/contact"
              className="inline-block label px-10 py-4 bg-white text-[#1A1916] hover:bg-[#F2EDE6] transition-colors"
            >
              Start a Conversation
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <SiteFooter settings={settings} />
    </>
  );
}
