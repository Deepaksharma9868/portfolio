export type NavSection = 'home' | 'about' | 'resume' | 'portfolio' | 'services' | 'contact';

export type DropdownSubSection = 'testimonials' | 'pricing' | 'faq' | 'blog';

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
}

export interface NavItem {
  id: NavSection;
  label: string;
  iconName: string;
  hasDropdown?: boolean;
}

export interface SkillItem {
  name: string;
  level: number;
  category: string;
}

export interface StatItem {
  label: string;
  value: number;
  suffix?: string;
  iconName: string;
  description: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  description: string[];
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  description: string;
}

export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
  features: string[];
}

export interface Testimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  content: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface BlogPost {
  title: string;
  date: string;
  category: string;
  readTime: string;
  summary: string;
  image: string;
}
