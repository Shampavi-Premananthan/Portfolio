export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  highlights: string[];
  tags: string[];
  category: 'Computer Vision' | 'Time-Series' | 'Expert Systems' | 'Deep Learning';
  githubUrl: string;
  demoAvailable: boolean;
  image: string;
  metrics?: { label: string; value: string }[];
  featured?: boolean;
}

export interface Publication {
  title: string;
  conference: string;
  status: string;
  year: number;
  authors: string[];
  abstract: string;
  tags: string[];
  bibtex: string;
}

export interface SkillCategory {
  title: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    level: number; // 1-100
    experience: string;
    featured?: boolean;
  }[];
}

export interface LeadershipRole {
  role: string;
  organization: string;
  period: string;
  description: string;
  keyContributions: string[];
  badge: string;
  icon: string;
}

export interface EducationInfo {
  degree: string;
  institution: string;
  location: string;
  period: string;
  specialization: string[];
  courses: string[];
}
