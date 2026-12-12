import type { SupportedLanguage } from '../i18n';

export const OWNER = {
  email: 'adilouajaa@gmail.com',
  phoneDisplay: '+212 711 274 640',
  phoneHref: 'tel:+212711274640',
  githubUrl: 'https://github.com/ADILADIL2200',
  githubLabel: 'github.com/ADILADIL2200',
  linkedinUrl: 'https://linkedin.com/in/adil-ouajaa-98131b2a3',
  linkedinLabel: 'linkedin.com/in/adil-ouajaa-98131b2a3',
  profilePhoto: '/assets/aistudio/9ff64428-3bd3-4422-85ea-94145cb9f49b_37f5a43b.png',
} as const;

export const CV_FILES: Record<SupportedLanguage, { href: string; downloadName: string }> = {
  en: { href: '/cv-en.pdf', downloadName: 'Aadil-Ouajaa-CV-EN.pdf' },
  fr: { href: '/cv-fr.pdf', downloadName: 'Aadil-Ouajaa-CV-FR.pdf' },
  ar: { href: '/cv-ar.pdf', downloadName: 'Aadil-Ouajaa-CV-AR.pdf' },
};

// Replace these values in your .env file (see .env.example)
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'your_template_id',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key',
} as const;

export function isEmailJsConfigured(): boolean {
  const { serviceId, templateId, publicKey } = EMAILJS_CONFIG;
  return (
    Boolean(serviceId && templateId && publicKey) &&
    serviceId !== 'your_service_id' &&
    templateId !== 'your_template_id' &&
    publicKey !== 'your_public_key'
  );
}

export const NAV_SECTION_IDS = ['about', 'skills', 'projects', 'journey', 'contact'] as const;
export type NavSectionId = (typeof NAV_SECTION_IDS)[number];

export type SkillGroupId =
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'realtime'
  | 'tools'
  | 'other';

export const SKILL_GROUP_IDS: readonly SkillGroupId[] = [
  'frontend',
  'backend',
  'databases',
  'realtime',
  'tools',
  'other',
] as const;

export type ProjectFilter = 'all' | 'fullstack' | 'realtime' | 'backend';

export type ProjectId = 'lawSaas' | 'printerFleet' | 'realtimeChat' | 'blogCms';

export interface ProjectMeta {
  id: ProjectId;
  filters: Exclude<ProjectFilter, 'all'>[];
  statusKey: 'inProgress' | 'internship' | 'completed';
  image: string;
  stack: string[];
  /** Replace with each repository's direct URL */
  githubUrl: string;
  /** Replace with each project's deployed demo URL */
  demoUrl: string;
  featured?: boolean;
}

export const PROJECTS: readonly ProjectMeta[] = [
  {
    id: 'lawSaas',
    filters: ['fullstack', 'realtime'],
    statusKey: 'inProgress',
    image: '/src/assets/images/project_law_saas_1797038298783.jpg',
    stack: ['React', 'Laravel', 'Express.js', 'Socket.io'],
    githubUrl: 'https://github.com/ADILADIL2200/law-firm-client-saas',
    demoUrl: 'https://law-firm-saas-demo.example.com',
    featured: true,
  },
  {
    id: 'printerFleet',
    filters: ['fullstack', 'backend'],
    statusKey: 'internship',
    image: '/src/assets/images/project_printer_fleet_1797038299910.jpg',
    stack: ['PHP', 'Laravel', 'JavaScript', 'SQL', 'REST API'],
    githubUrl: 'https://github.com/ADILADIL2200/printer-fleet-management',
    demoUrl: 'https://printer-fleet-demo.example.com',
  },
  {
    id: 'realtimeChat',
    filters: ['realtime', 'backend'],
    statusKey: 'completed',
    image: '/src/assets/images/project_realtime_chat_1797038300595.jpg',
    stack: ['Express.js', 'Socket.io', 'MongoDB', 'Node.js'],
    githubUrl: 'https://github.com/ADILADIL2200/realtime-chat-app',
    demoUrl: 'https://realtime-chat-demo.example.com',
  },
  {
    id: 'blogCms',
    filters: ['fullstack', 'backend'],
    statusKey: 'completed',
    image: '/src/assets/images/project_blog_cms_1797038300507.jpg',
    stack: ['PHP (MVC)', 'JavaScript', 'Chart.js', 'SQL'],
    githubUrl: 'https://github.com/ADILADIL2200/php-mvc-blog-cms',
    demoUrl: 'https://php-mvc-blog-demo.example.com',
  },
] as const;

export interface TimelineEntryMeta {
  id: 'rouandi' | 'ntic';
  type: 'experience' | 'education';
}

export const TIMELINE_ENTRIES: readonly TimelineEntryMeta[] = [
  { id: 'rouandi', type: 'experience' },
  { id: 'ntic', type: 'education' },
] as const;

export const HERO_STATS = [
  { key: 'projects', target: 4, padTo: 2 },
  { key: 'domains', target: 6, padTo: 2 },
  { key: 'languages', target: 3, padTo: 2 },
  { key: 'graduation', target: 2026, padTo: 4 },
] as const;
