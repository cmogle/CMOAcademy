import type { Lesson, Module, Programme } from './types';

// A ContentProvider is the only thing the rest of the app talks to. Swap the
// implementation (markdown loader, Supabase reader, CMS client, etc.) without
// touching pages or components.
export interface ContentProvider {
  listProgrammes(): Promise<Programme[]>;
  getProgramme(slug: string): Promise<Programme | null>;
  getModule(slug: string): Promise<Module | null>;
  getLesson(slug: string): Promise<Lesson | null>;
}
