export type Language = 'uz' | 'ru' | 'en';
export type ThemeMode = 'dark' | 'light';
export type ProjectType = 'website' | 'bot';
export type ContactPlatform = 'telegram' | 'instagram';

export interface ServiceItem {
  id: string;
  titleUz: string;
  titleRu: string;
  titleEn: string;
  descUz: string;
  descRu: string;
  descEn: string;
}

export interface SiteSettings {
  defaultLang: Language;
  defaultTheme: ThemeMode;
  showIntroAnimation: boolean;
  telegramNotifyEnabled: boolean;
  telegramBotToken: string;
  telegramChatId: string;
}

export interface Project {
  id: string;
  title: string;
  type: ProjectType;
  shortDescription: string;
  fullDescription: string;
  url: string;
  botUsername?: string;
  imageUrl: string;
  techStack: string[];
  year: string;
  featured: boolean;
  published: boolean;
  isStarter?: boolean;
  highlights: string[];
  createdAt: string;
}

export interface Profile {
  brandName: string;
  fullName: string;
  roleTitle: string;
  headline: string;
  bio: string;
  aboutText: string;
  photoUrl: string;
  location: string;
  experienceYears: string;
  telegram: string;
  instagram: string;
  github: string;
  skills: string[];
  services: ServiceItem[];
}

export interface ContactMessage {
  id: string;
  senderName: string;
  platform: ContactPlatform;
  contactHandle: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface ResumeExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface ResumeEducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export interface ResumeConfig {
  summary: string;
  phone: string;
  email: string;
  languagesSpoken: string;
  experiences: ResumeExperienceItem[];
  education: ResumeEducationItem[];
  selectedProjectIds: string[];
  showSkills: boolean;
  showServices: boolean;
}

export interface PublicPortfolioData {
  profile: Profile;
  projects: Project[];
  resume: ResumeConfig;
  settings: Pick<SiteSettings, 'defaultLang' | 'defaultTheme' | 'showIntroAnimation'>;
}

export interface AdminDashboardData {
  profile: Profile;
  projects: Project[];
  messages: ContactMessage[];
  resume: ResumeConfig;
  settings: SiteSettings;
}

export interface AuthStatus {
  isAuthenticated: boolean;
  username: string | null;
}
