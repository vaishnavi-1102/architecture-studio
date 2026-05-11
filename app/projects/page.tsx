import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import ProjectsGallery from '@/components/projects-gallery';
import AnimatedSection from '@/components/animated-section';
import { getSettings, getProjects } from '@/lib/api';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Projects' };

export default async function ProjectsPage() {
  const [settings, projects] = await Promise.all([getSettings(), getProjects()]);

  return (
    <>
      <SiteHeader siteTitle={settings.site_title} />

      {/* Page header */}
      <section className="pt-40 pb-16 px-6 md:px-10 lg:px-16 bg-[#FDFBF8] border-b border-[#E4DDD5]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <p className="label mb-4">Portfolio</p>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-[#1A1916]">Our Work</h1>
            <p className="text-[#8A7F72] mt-4 max-w-xl text-base leading-relaxed">
              A selection of completed and in-progress projects spanning private residences, civic
              buildings, and bespoke interiors.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
        <div className="max-w-[1400px] mx-auto">
          <ProjectsGallery projects={projects} />
        </div>
      </section>

      <SiteFooter settings={settings} />
    </>
  );
}
