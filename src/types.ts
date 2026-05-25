export interface Material {
  id: string;
  title: string;
  type: 'script' | 'exercise_sheet' | 'guide' | 'exam' | 'link';
  content: string; // Markdown text or URL / detailed text
  description?: string;
  createdAt: string;
  url?: string;
  tags: string[];
  isPublished?: boolean;
}

export interface Course {
  id: string;
  name: string;
  code: string;
  grade: string; // e.g. "Primaria", "Secundaria", "Bachillerato", "Universidad"
  description: string;
  color: string; // tailwind color classes like "indigo", "teal", "amber", "rose", "cyan"
  materials: Material[];
}

export interface AIGeneratorInput {
  cursoId: string; // Associated course if any
  tema: string; // Topic: e.g. "Teorema de Pitágoras"
  nivel: string; // e.g. "Secundaria", "Bachillerato", "Universidad"
  tipoGuion: 'lecture' | 'workshop' | 'gamification' | 'evaluation' | 'discovery';
  duracion: number; // minutes
  enfoque: 'real_world' | 'rigor' | 'visual' | 'discovery';
  instruccionesAdicionales?: string;
}

export interface AIGeneratedScript {
  title: string;
  topic: string;
  duration: number;
  content: string; // Markdown formatted
}
