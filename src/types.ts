export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
  role: string;
  timeline: string;
  technologies: string[];
  stats: {
    label: string;
    value: string;
  }[];
  challenge: string;
  solution: string;
  results: string;
  image: string;
  gallery: string[];
}

export interface Skill {
  name: string;
  iconName: string;
  category: 'frontend' | 'creative' | 'tools';
  color: string;
}

export interface Testimonial {
  id: string;
  name: string;
  company: string;
  rating: number;
  content: string;
  avatar: string;
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  details: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
}
