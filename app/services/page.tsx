import Image from 'next/image';
import Link from 'next/link';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import AnimatedSection from '@/components/animated-section';
import ServiceCard from '@/components/service-card';
import { getSettings, getServices, FALLBACK_IMAGES } from '@/lib/api';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Services' };

export default async function ServicesPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);

  return (
    <>
      <SiteHeader siteTitle={settings.site_title} />

      {/* Header */}
      <section className="pt-40 pb-20 px-6 md:px-10 lg:px-16 bg-[#FDFBF8] border-b border-[#E4DDD5]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <p className="label mb-4">What We Offer</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-[#1A1916] max-w-2xl leading-tight">
              Services & Expertise
            </h1>
            <p className="text-[#8A7F72] mt-5 max-w-lg leading-relaxed">
              From first concept through construction completion, we offer comprehensive architectural
              services rooted in a rigorous and collaborative process.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services grid */}
      <section className="py-24 md:py-32 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <AnimatedSection key={service.id} delay={i * 0.1}>
                <ServiceCard service={service} index={i} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Process section */}
      <section className="py-24 md:py-32 px-6 md:px-10 lg:px-16 bg-[#F2EDE6]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <div className="mb-14">
              <p className="label mb-3">How We Work</p>
              <h2 className="font-display text-4xl md:text-5xl text-[#1A1916]">Our Process</h2>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-[#E4DDD5]">
            {[
              { num: '01', title: 'Discovery', body: 'An initial consultation to understand your programme, site, budget, and aspirations.' },
              { num: '02', title: 'Concept', body: 'We develop schematic ideas that respond to the site and your brief, presented clearly and honestly.' },
              { num: '03', title: 'Design Development', body: 'Refining and detailing the approved concept through technical drawings and specifications.' },
              { num: '04', title: 'Construction', body: 'We administer the contract and maintain quality oversight from groundbreaking to completion.' },
            ].map(({ num, title, body }, i) => (
              <AnimatedSection key={num} delay={i * 0.08} className="border-r border-[#E4DDD5] last:border-r-0">
                <div className="p-8 h-full bg-[#FDFBF8]">
                  <span className="font-display text-5xl text-[#E4DDD5]">{num}</span>
                  <h3 className="font-display text-2xl text-[#1A1916] mt-3 mb-3">{title}</h3>
                  <p className="text-sm text-[#8A7F72] leading-relaxed">{body}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation CTA with image */}
      <section className="relative py-32 overflow-hidden">
        <Image
          src={FALLBACK_IMAGES.contact}
          alt="Consultation"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1A1916]/75" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <AnimatedSection>
            <div className="max-w-xl">
              <p className="label text-white/50 mb-4">Book a Consultation</p>
              <h2 className="font-display text-5xl md:text-6xl text-white mb-6 leading-tight">
                Begin with a Conversation
              </h2>
              <p className="text-white/60 mb-10 leading-relaxed">
                Every project starts with an initial consultation — a chance to discuss your vision, your site, and whether we are the right studio for your project.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="label px-8 py-4 bg-white text-[#1A1916] hover:bg-[#F2EDE6] transition-colors"
                >
                  Request Consultation
                </Link>
                <Link
                  href="/projects"
                  className="label px-8 py-4 border border-white/30 text-white hover:bg-white/10 transition-colors"
                >
                  View Our Work
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <SiteFooter settings={settings} />
    </>
  );
}
