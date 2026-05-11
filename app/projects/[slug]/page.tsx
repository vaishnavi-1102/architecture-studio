import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import AnimatedSection from '@/components/animated-section';
import ProjectGalleryClient from './project-gallery-client';
import { getSettings, getProject, getProjects, FALLBACK_IMAGES } from '@/lib/api';
import type { Metadata } from 'next';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: 'Project Not Found' };
  return { title: project.title };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const [settings, project] = await Promise.all([getSettings(), getProject(slug)]);

  if (!project) notFound();

  const heroImage = project.cover_image ?? FALLBACK_IMAGES.projects[0];
  const galleryImages = project.images?.length
    ? project.images
    : [
        { url: heroImage, caption: project.title },
        { url: FALLBACK_IMAGES.projects[1], caption: 'Interior view' },
        { url: FALLBACK_IMAGES.projects[2], caption: 'Detail' },
        { url: FALLBACK_IMAGES.projects[3], caption: 'Exterior' },
      ];

  const meta = [
    { label: 'Category', value: project.category },
    { label: 'Location', value: project.location },
    { label: 'Year', value: project.year?.toString() },
    { label: 'Area', value: project.area },
    { label: 'Status', value: project.status },
    { label: 'Client', value: project.client },
  ].filter((m) => m.value);

  return (
    <>
      <SiteHeader siteTitle={settings.site_title} />

      {/* Hero */}
      <section className="relative h-[75vh] min-h-[500px] overflow-hidden">
        <Image
          src={heroImage}
          alt={project.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1A1916]/80" />

        <div className="absolute bottom-10 left-0 right-0 px-6 md:px-10 lg:px-16">
          <div className="max-w-[1400px] mx-auto">
            <span className="label text-white/60">{project.category}</span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white mt-2 leading-tight">
              {project.title}
            </h1>
            {project.location && (
              <p className="text-white/50 mt-2 text-lg">{project.location}</p>
            )}
          </div>
        </div>
      </section>

      {/* Project info + description */}
      <section className="py-20 px-6 md:px-10 lg:px-16 bg-[#FDFBF8] border-b border-[#E4DDD5]">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            {/* Description */}
            <AnimatedSection className="lg:col-span-2">
              <p className="label mb-5">Project Overview</p>
              <p className="font-display text-2xl md:text-3xl text-[#1A1916] leading-relaxed">
                {project.description ?? `A ${project.category.toLowerCase()} project in ${project.location ?? 'New York'}, completed in ${project.year ?? '2023'}.`}
              </p>
            </AnimatedSection>

            {/* Meta */}
            <AnimatedSection delay={0.15}>
              <div className="bg-[#F2EDE6] p-8">
                <p className="label mb-6 text-[#B8B0A4]">Project Details</p>
                <dl className="space-y-4">
                  {meta.map(({ label, value }) => (
                    <div key={label} className="flex justify-between items-start gap-4 py-3 border-b border-[#E4DDD5] last:border-0">
                      <dt className="label text-[#B8B0A4]">{label}</dt>
                      <dd className="text-sm text-[#1A1916] text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <p className="label mb-8">Project Photography</p>
          </AnimatedSection>
          <ProjectGalleryClient images={galleryImages} />
        </div>
      </section>

      {/* Tags */}
      {project.tags && project.tags.length > 0 && (
        <section className="pb-16 px-6 md:px-10 lg:px-16 bg-[#FDFBF8]">
          <div className="max-w-[1400px] mx-auto">
            <div className="flex gap-2 flex-wrap pt-6 border-t border-[#E4DDD5]">
              {project.tags.map((tag) => (
                <span key={tag} className="label border border-[#E4DDD5] text-[#8A7F72] px-3 py-1">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back nav */}
      <section className="py-12 px-6 md:px-10 lg:px-16 bg-[#F2EDE6] border-t border-[#E4DDD5]">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between">
          <Link href="/projects" className="flex items-center gap-3 label text-[#8B6645] group">
            <span className="w-6 h-px bg-[#8B6645] transition-all duration-300 group-hover:w-10" />
            Back to all work
          </Link>
          <Link href="/contact" className="label px-6 py-3 border border-[#8B6645] text-[#8B6645] hover:bg-[#8B6645] hover:text-white transition-all duration-300">
            Start a project
          </Link>
        </div>
      </section>

      <SiteFooter settings={settings} />
    </>
  );
}
