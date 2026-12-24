export interface Project {
  id: string;
  slug: string;
  name: string;
  location: string;
  type: "Residential" | "Commercial" | "Interior" | "Renovation" | "Farmhouse";
  image: string;
  description: string;
  metaDescription?: string;
  metaTitle?: string;
  layoutPlanning?: { label: string; text: string }[];
  highlights?: { label: string; text: string }[];
  areaSize: string;
  year: string;
  materials: string[];
  gallery: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
}

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  author: string;
  date: string;
  datePublished: string;
  dateModified?: string;
  image: string;
  body: BlogBlock[];
}
