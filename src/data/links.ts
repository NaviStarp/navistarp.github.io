export type AccentTone = 'emerald' | 'teal' | 'cyan' | 'indigo' | 'violet' | 'pink';

export interface LinkItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: 'calendar' | 'book' | 'briefcase' | 'github' | 'terminal' | 'link' | 'graduation-cap';
  tags: string[];
  accent?: AccentTone;
  category?: string;
  shortcut?: string;
  badge?: {
    text: string;
    type: 'live' | 'wip' | 'new';
  };
  featured?: boolean;
}

export interface ProfileData {
  name: string;
  handle: string;
  greeting?: string;
  role: string;
  bio?: string;
  statusText?: string;
}

export const profile: ProfileData = {
  name: "Navistarp",
  handle: "@navistarp",
  greeting: "Mi Espacio Personal",
  role: "Ingeniería Informática",
  bio: "Accesos directos y herramientas de uso diario.",
  statusText: "Activo",
};

export const links: LinkItem[] = [
  {
    id: "horario",
    title: "Horario & Notas Rápidas",
    description: "Horario diario, bloc de notas y diario personal con sincronización Supabase.",
    url: "https://navistarp.github.io/horario/",
    icon: "calendar",
    accent: "emerald",
    category: "Productividad",
    shortcut: "1",
    tags: ["PWA", "Supabase", "Diario"],
    badge: {
      text: "Online",
      type: "live",
    },
    featured: true,
  },
  {
    id: "apuntes",
    title: "Apuntes II_2 (Starlight)",
    description: "Publicación digital de apuntes del Grado en Ingeniería Informática y grafo de notas.",
    url: "https://navistarp.github.io/Starlight/",
    icon: "book",
    accent: "cyan",
    category: "Documentación",
    shortcut: "2",
    tags: ["Starlight", "Universidad", "Notas"],
    badge: {
      text: "Online",
      type: "live",
    },
    featured: true,
  },
  {
    id: "agora-uned",
    title: "Ágora UNED",
    description: "Campus virtual universitario, consulta de asignaturas, entregas y foros.",
    url: "https://agora.uned.es/my/",
    icon: "graduation-cap",
    accent: "indigo",
    category: "Universidad",
    shortcut: "3",
    tags: ["UNED", "Campus Virtual", "Moodle"],
    badge: {
      text: "Online",
      type: "live",
    },
    featured: true,
  },
];
