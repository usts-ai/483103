export type ModuleId = 'all' | 'comportement' | 'socialisation' | 'travail';

export interface ResourceItem {
  id: string;
  title: string;
  type: 'video' | 'pdf';
  module: Exclude<ModuleId, 'all'>;
  duration?: string;
  pages?: number;
  thumb: string;
  progress: number;
}

export const MODULE_LABELS: Record<Exclude<ModuleId, 'all'>, string> = {
  comportement: 'Comportement canin',
  socialisation: 'Socialisation',
  travail: 'Travail à distance',
};

export const MOCK_RESOURCES: ResourceItem[] = [
  {
    id: 'v1',
    title: 'Lecture du langage corporel',
    type: 'video',
    module: 'comportement',
    duration: '24 min',
    thumb:
      'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=80',
    progress: 78,
  },
  {
    id: 'v2',
    title: 'Rencontres contrôlées entre chiens',
    type: 'video',
    module: 'socialisation',
    duration: '18 min',
    thumb:
      'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=80',
    progress: 42,
  },
  {
    id: 'p1',
    title: 'Fiches réflexes : déclencheurs et seuils',
    type: 'pdf',
    module: 'comportement',
    pages: 12,
    thumb:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
    progress: 100,
  },
  {
    id: 'v3',
    title: 'Rappel fiable en milieu ouvert',
    type: 'video',
    module: 'travail',
    duration: '31 min',
    thumb:
      'https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=900&q=80',
    progress: 15,
  },
  {
    id: 'p2',
    title: 'Protocole de désensibilisation (PDF)',
    type: 'pdf',
    module: 'socialisation',
    pages: 8,
    thumb:
      'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=900&q=80',
    progress: 60,
  },
  {
    id: 'v4',
    title: 'Chaîne de renforcement positif',
    type: 'video',
    module: 'travail',
    duration: '22 min',
    thumb:
      'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80',
    progress: 0,
  },
];

export const WEEKLY_ENGAGEMENT = [
  { label: 'Lun', value: 42 },
  { label: 'Mar', value: 68 },
  { label: 'Mer', value: 55 },
  { label: 'Jeu', value: 82 },
  { label: 'Ven', value: 74 },
  { label: 'Sam', value: 90 },
  { label: 'Dim', value: 48 },
];
