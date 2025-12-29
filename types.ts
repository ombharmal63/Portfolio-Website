export type ViewState = 'HOME' | 'PORTFOLIO' | 'ABOUT' | 'CONTACT';

export interface Project {
  id: number;
  title: string;
  category: string;
  imageUrl: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  type: 'technical' | 'soft';
}
