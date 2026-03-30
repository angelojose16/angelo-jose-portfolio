export interface Credential {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
}

export interface Work {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
}

export interface Skill {
  id: string;
  name: string;
  level: number; // 0-100
  category: 'frontend' | 'backend' | 'tools' | 'design';
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface EducationDetail {
  institution: string;
  period: string;
  degree?: string;
  field?: string;
  description: string;
  achievements?: string[];
}

export interface ModalItem {
  id: string;
  title: string;
  description: string;
  image: string;
  subtitle?: string;
  tags?: string[];
  date?: string;
}
