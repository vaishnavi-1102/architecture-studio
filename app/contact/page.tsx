import Image from 'next/image';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import AnimatedSection from '@/components/animated-section';
import ContactForm from './contact-form';
import { getSettings, FALLBACK_IMAGES } from '@/lib/api';
import type { Metadata } from 'next';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export const metadata: Metadata = { title: 'Contact' };

export default async function ContactPage() {
  const settings = await getSettings();
  const { profile } = settings;

  return (
    <>
      <SiteHeader siteTitle={settings.site_title} />

      {/* Header with full-bleed image */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src={FALLBACK_IMAGES.studio}
          alt="Studio office"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#1A1916]/60" />
        <div className="absolute inset-0 flex flex-col justify-end px-6 md:px-10 lg:px-16 pb-12 pt-24">
          <div className="max-w-[1400px] mx-auto w-full">
            <p className="label text-white/50 mb-2">Begin a Project</p>
            <h1 className="font-display text-5xl md:text-6xl text-white">Contact the Studio</h1>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-24 md:py-32 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-24">
            {/* Contact details */}
            <AnimatedSection direction="left" className="lg:col-span-1">
              <div>
                <p className="label mb-6">Studio Information</p>

                <div className="space-y-6">
                  {profile.location && (
                    <div className="flex items-start gap-4">
                      <MapPin size={16} className="text-[#8B6645] mt-0.5 shrink-0" strokeWidth={1.5} />
                      <div>
                        <p className="text-xs label text-[#B8B0A4] mb-1">Address</p>
                        <p className="text-sm text-[#1A1916]">{profile.location}</p>
                      </div>
                    </div>
                  )}
                  {profile.phone && (
                    <div className="flex items-start gap-4">
                      <Phone size={16} className="text-[#8B6645] mt-0.5 shrink-0" strokeWidth={1.5} />
                      <div>
                        <p className="text-xs label text-[#B8B0A4] mb-1">Phone</p>
                        <a href={`tel:${profile.phone}`} className="text-sm text-[#1A1916] hover:text-[#8B6645] transition-colors">
                          {profile.phone}
                        </a>
                      </div>
                    </div>
                  )}
                  {profile.email && (
                    <div className="flex items-start gap-4">
                      <Mail size={16} className="text-[#8B6645] mt-0.5 shrink-0" strokeWidth={1.5} />
                      <div>
                        <p className="text-xs label text-[#B8B0A4] mb-1">Email</p>
                        <a href={`mailto:${profile.email}`} className="text-sm text-[#1A1916] hover:text-[#8B6645] transition-colors">
                          {profile.email}
                        </a>
                      </div>
                    </div>
                  )}
                  <div className="flex items-start gap-4">
                    <Clock size={16} className="text-[#8B6645] mt-0.5 shrink-0" strokeWidth={1.5} />
                    <div>
                      <p className="text-xs label text-[#B8B0A4] mb-1">Office Hours</p>
                      <p className="text-sm text-[#1A1916]">Monday – Friday, 9am – 6pm</p>
                    </div>
                  </div>
                </div>

                {/* Office image */}
                <div className="relative mt-10 aspect-square overflow-hidden">
                  <Image
                    src={FALLBACK_IMAGES.contact}
                    alt="Office interior"
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Form */}
            <AnimatedSection direction="right" delay={0.15} className="lg:col-span-2">
              <p className="label mb-6">Send an Enquiry</p>
              <h2 className="font-display text-3xl md:text-4xl text-[#1A1916] mb-10 leading-tight">
                Tell Us About Your Project
              </h2>
              <ContactForm />
            </AnimatedSection>
          </div>
        </div>
      </section>

      <SiteFooter settings={settings} />
    </>
  );
}
