export interface Profile {
  name: string;
  title: string;
  tagline: string;
  description: string;
  about_image?: string;
  certifications?: string[];
  founded?: string;
  location?: string;
  phone?: string;
  email?: string;
  awards?: string[];
  philosophy?: string;
}

export interface Settings {
  profile: Profile;
  hero_heading?: string;
  hero_subheading?: string;
  site_title?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
  image?: string;
  features?: string[];
}

export interface ProjectImage {
  url: string;
  caption?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  location?: string;
  year?: string | number;
  area?: string;
  status?: string;
  client?: string;
  description?: string;
  cover_image?: string;
  images?: ProjectImage[];
  featured?: boolean;
  tags?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  title?: string;
  company?: string;
  content: string;
  avatar?: string;
  project?: string;
  rating?: number;
}

export interface ContactPayload {
  name: string;
  email: string;
  phone?: string;
  project_type?: string;
  message: string;
}
