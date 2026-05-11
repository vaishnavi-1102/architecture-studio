import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import AnimatedSection from '@/components/animated-section';
import TestimonialCard from '@/components/testimonial-card';
import { getSettings, getTestimonials } from '@/lib/api';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Clients' };

export default async function TestimonialsPage() {
  const [settings, testimonials] = await Promise.all([getSettings(), getTestimonials()]);

  return (
    <>
      <SiteHeader siteTitle={settings.site_title} />

      <section className="pt-40 pb-20 px-6 md:px-10 lg:px-16 bg-[#FDFBF8] border-b border-[#E4DDD5]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <p className="label mb-4">Client Voices</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-[#1A1916] max-w-2xl leading-tight">
              What Our Clients Say
            </h1>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-24 md:py-32 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.id} delay={i * 0.1}>
                <TestimonialCard testimonial={t} index={i} />
              </AnimatedSection>
            ))}
          </div>

          {testimonials.length === 0 && (
            <div className="py-24 text-center">
              <p className="font-display text-2xl text-[#B8B0A4]">No testimonials yet.</p>
            </div>
          )}
        </div>
      </section>

      <SiteFooter settings={settings} />
    </>
  );
}
