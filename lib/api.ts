import type { Settings, Service, Project, Testimonial, ContactPayload } from './types';

// ─── Fallback imagery ─────────────────────────────────────────────────────────

const FALLBACK_IMAGES = {
  hero: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=85&auto=format&fit=crop',
  hero2: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=1920&q=85&auto=format&fit=crop',
  about: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85&auto=format&fit=crop',
  studio: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=85&auto=format&fit=crop',
  contact: 'https://images.unsplash.com/photo-1618219944342-824e40a13285?w=1200&q=85&auto=format&fit=crop',
  projects: [
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1600210491892-03d54078f0ce?w=800&q=85&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1505873242700-f289a29e1724?w=800&q=85&auto=format&fit=crop',
  ],
};

export { FALLBACK_IMAGES };

// ─── Default fallback data ────────────────────────────────────────────────────

const defaultSettings: Settings = {
  site_title: 'FORMA Studio',
  hero_heading: 'Architecture as\nEnduring Art',
  hero_subheading: 'We design spaces that outlast trends — residences, civic buildings, and interiors of quiet permanence.',
  profile: {
    name: 'FORMA Architecture Studio',
    title: 'Principal Architect & Studio Director',
    tagline: 'Crafting spaces of quiet permanence',
    description:
      'FORMA Studio is an award-winning architecture practice founded on the belief that great buildings are a form of enduring art. Our work spans private residences, cultural institutions, and bespoke interiors — each shaped by a rigorous design process and deep respect for material, light, and context.',
    philosophy:
      'We believe architecture should be honest — in its materials, its purpose, and its relationship to the land. Every project begins with listening: to the client, the site, the climate, and the culture of place.',
    certifications: ['AIA', 'LEED AP BD+C', 'NCARB'],
    founded: '2009',
    location: 'New York, NY',
    phone: '+1 (212) 555-0190',
    email: 'studio@formaarchitecture.com',
    awards: [
      'AIA Honor Award 2023',
      'Architectural Record Houses 2022',
      'Dezeen Award Shortlist 2021',
      'AD100 Emerging Architect 2020',
    ],
    about_image: FALLBACK_IMAGES.about,
  },
};

const defaultServices: Service[] = [
  {
    id: '1',
    title: 'Residential Architecture',
    description:
      'Private residences designed around the rhythms of daily life — from intimate urban apartments to expansive rural retreats. Every home reflects its owners and the landscape it inhabits.',
    icon: 'Home',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80&auto=format&fit=crop',
    features: ['Custom Home Design', 'Renovations & Additions', 'Landscape Integration', 'Interior Coordination'],
  },
  {
    id: '2',
    title: 'Commercial & Civic',
    description:
      'Office buildings, cultural institutions, and civic spaces that elevate the public realm. Architecture that serves communities and stands as enduring civic infrastructure.',
    icon: 'Building2',
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&auto=format&fit=crop',
    features: ['Office Buildings', 'Cultural Institutions', 'Mixed-Use Developments', 'Urban Design'],
  },
  {
    id: '3',
    title: 'Interior Architecture',
    description:
      'Interior spaces shaped by the same rigour as our architecture — thoughtful material selection, considered light, and the artful arrangement of space and volume.',
    icon: 'Layers',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80&auto=format&fit=crop',
    features: ['Spatial Planning', 'Material Curation', 'Custom Millwork', 'Furniture Selection'],
  },
  {
    id: '4',
    title: 'Consultation & Review',
    description:
      'Expert design consultation, feasibility studies, and peer review for developers, institutions, and design teams seeking informed architectural guidance.',
    icon: 'MessageSquare',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format&fit=crop',
    features: ['Feasibility Studies', 'Zoning Analysis', 'Design Review', 'Expert Witness'],
  },
];

const defaultProjects: Project[] = [
  {
    id: '1',
    slug: 'ridgeline-house',
    title: 'Ridgeline House',
    category: 'Residential',
    location: 'Hudson Valley, NY',
    year: 2023,
    area: '4,200 sq ft',
    status: 'Completed',
    client: 'Private',
    description:
      'A single-family residence perched along a rocky ridgeline, designed to frame dramatic views while remaining anchored to its terrain. Board-formed concrete, raw steel, and Douglas fir mediate the threshold between interior warmth and natural landscape.',
    cover_image: FALLBACK_IMAGES.projects[0],
    featured: true,
    images: [
      { url: FALLBACK_IMAGES.projects[0], caption: 'South facade at dusk' },
      { url: FALLBACK_IMAGES.projects[1], caption: 'Living area looking west' },
      { url: FALLBACK_IMAGES.projects[2], caption: 'Entry sequence' },
      { url: 'https://images.unsplash.com/photo-1600210491892-03d54078f0ce?w=1200&q=85&auto=format&fit=crop', caption: 'Kitchen and dining' },
    ],
    tags: ['Residential', 'Concrete', 'Landscape'],
  },
  {
    id: '2',
    slug: 'meridian-lofts',
    title: 'Meridian Lofts',
    category: 'Residential',
    location: 'Brooklyn, NY',
    year: 2022,
    area: '12,400 sq ft',
    status: 'Completed',
    client: 'Meridian Development',
    description:
      'Eight bespoke loft residences within a converted 1920s warehouse. The project preserves the industrial character of the existing fabric while introducing contemporary interventions of glass, steel, and hand-plastered walls.',
    cover_image: FALLBACK_IMAGES.projects[1],
    featured: true,
    images: [
      { url: FALLBACK_IMAGES.projects[1], caption: 'Unit 4A living space' },
      { url: FALLBACK_IMAGES.projects[3], caption: 'Stair and mezzanine' },
      { url: FALLBACK_IMAGES.projects[5], caption: 'Primary bedroom suite' },
    ],
    tags: ['Residential', 'Adaptive Reuse', 'Loft'],
  },
  {
    id: '3',
    slug: 'volta-pavilion',
    title: 'Volta Pavilion',
    category: 'Cultural',
    location: 'Beacon, NY',
    year: 2023,
    area: '2,800 sq ft',
    status: 'Completed',
    client: 'Volta Arts Foundation',
    description:
      'A gallery and events pavilion sited within a former foundry yard. The building is conceived as a lantern — translucent polycarbonate panels glow against the dark steel frame at night, creating a beacon within the industrial landscape.',
    cover_image: FALLBACK_IMAGES.projects[2],
    featured: true,
    images: [
      { url: FALLBACK_IMAGES.projects[2], caption: 'Pavilion exterior at dusk' },
      { url: FALLBACK_IMAGES.projects[6], caption: 'Gallery interior' },
      { url: FALLBACK_IMAGES.projects[4], caption: 'Detail: polycarbonate panel junction' },
    ],
    tags: ['Cultural', 'Gallery', 'Steel'],
  },
  {
    id: '4',
    slug: 'stillwater-residence',
    title: 'Stillwater Residence',
    category: 'Residential',
    location: 'Catskills, NY',
    year: 2021,
    area: '3,600 sq ft',
    status: 'Completed',
    client: 'Private',
    description:
      'A meditative lakeside retreat composed of three interconnected volumes, each oriented to a different aspect of the water and forest. The interior palette of pale limestone, smoked oak, and raw linen evokes the quiet of early morning light on still water.',
    cover_image: FALLBACK_IMAGES.projects[3],
    featured: false,
    images: [
      { url: FALLBACK_IMAGES.projects[3], caption: 'Lake elevation' },
      { url: FALLBACK_IMAGES.projects[7], caption: 'Living volume' },
    ],
    tags: ['Residential', 'Lakeside', 'Wood'],
  },
  {
    id: '5',
    slug: 'atlas-offices',
    title: 'Atlas Office Interiors',
    category: 'Commercial',
    location: 'Manhattan, NY',
    year: 2022,
    area: '18,000 sq ft',
    status: 'Completed',
    client: 'Atlas Capital Group',
    description:
      'A full-floor office interior for a private equity firm, merging boardroom formality with the warmth of a private library. Custom millwork, leather panelling, and a gallery of commissioned artwork define distinct zones for collaboration and focus.',
    cover_image: FALLBACK_IMAGES.projects[4],
    featured: false,
    images: [
      { url: FALLBACK_IMAGES.projects[4], caption: 'Reception and entry gallery' },
      { url: FALLBACK_IMAGES.projects[5], caption: 'Conference suite' },
    ],
    tags: ['Commercial', 'Interior', 'Office'],
  },
  {
    id: '6',
    slug: 'sonder-townhouse',
    title: 'Sonder Townhouse',
    category: 'Residential',
    location: 'West Village, NY',
    year: 2020,
    area: '5,100 sq ft',
    status: 'Completed',
    client: 'Private',
    description:
      'A comprehensive renovation of a Federal-style townhouse, preserving original masonry and cornices while inserting a contemporary internal architecture of glazed steel and solid walnut. The result is a layered dialogue between old and new.',
    cover_image: FALLBACK_IMAGES.projects[5],
    featured: false,
    images: [
      { url: FALLBACK_IMAGES.projects[5], caption: 'Street facade' },
      { url: FALLBACK_IMAGES.projects[6], caption: 'Garden level living room' },
    ],
    tags: ['Residential', 'Renovation', 'Historic'],
  },
];

const defaultTestimonials: Testimonial[] = [
  {
    id: '1',
    name: 'James & Caroline Whitfield',
    title: 'Homeowners',
    content:
      'Working with FORMA was transformative. They listened to how we actually live, not just what we asked for. The Ridgeline House exceeded every expectation — it feels like it\'s always been there, and yet it surprises us every day.',
    project: 'Ridgeline House',
    rating: 5,
  },
  {
    id: '2',
    name: 'Marcus Chen',
    title: 'Executive Director',
    company: 'Volta Arts Foundation',
    content:
      'The Volta Pavilion is everything we hoped for and more. FORMA understood our mission: to create a space for art that is itself a work of architecture. The building has become an emblem for our foundation.',
    project: 'Volta Pavilion',
    rating: 5,
  },
  {
    id: '3',
    name: 'Sarah Okafor',
    title: 'Managing Partner',
    company: 'Atlas Capital Group',
    content:
      'Our office is now genuinely a place our team wants to be. The design is sophisticated without being cold, functional without being ordinary. FORMA delivered exactly the environment we needed to attract and retain talent.',
    project: 'Atlas Office Interiors',
    rating: 5,
  },
];

// ─── API functions ────────────────────────────────────────────────────────────

export async function getSettings(): Promise<Settings> {
  try {
    // Replace with real API call: const res = await fetch('/api/settings'); ...
    return defaultSettings;
  } catch {
    return defaultSettings;
  }
}

export async function getServices(): Promise<Service[]> {
  try {
    return defaultServices;
  } catch {
    return defaultServices;
  }
}

export async function getProjects(): Promise<Project[]> {
  try {
    return defaultProjects;
  } catch {
    return defaultProjects;
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const projects = await getProjects();
    return projects.filter((p) => p.featured);
  } catch {
    return defaultProjects.filter((p) => p.featured);
  }
}

export async function getProject(slug: string): Promise<Project | null> {
  try {
    const projects = await getProjects();
    return projects.find((p) => p.slug === slug) ?? null;
  } catch {
    return null;
  }
}

export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    return defaultTestimonials;
  } catch {
    return defaultTestimonials;
  }
}

export async function postContact(payload: ContactPayload): Promise<{ success: boolean; message: string }> {
  try {
    // Replace with real API call
    console.log('Contact form submission:', payload);
    return { success: true, message: 'Thank you. We will be in touch shortly.' };
  } catch {
    return { success: false, message: 'Something went wrong. Please try again.' };
  }
}
