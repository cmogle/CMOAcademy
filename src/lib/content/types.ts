// The content model is intentionally provisional. We are not yet committed to
// markdown, a CMS, or a DB-native shape — these types describe the *shape the
// UI wants*, regardless of where the data eventually comes from.

export type Audience = 'public' | 'learner' | 'facilitator';
export type LessonBodyFormat = 'plaintext' | 'markdown' | 'blocks';

export interface Programme {
  id: string;
  slug: string;
  title: string;
  summary: string;
  audiences: Audience[];
  moduleSlugs: string[];
}

export interface Module {
  id: string;
  slug: string;
  programmeSlug: string;
  title: string;
  summary: string;
  coreShift: string;
  lessonSlugs: string[];
}

export interface Lesson {
  id: string;
  slug: string;
  moduleSlug: string;
  title: string;
  summary: string;
  /** Body is a string for now; format declares how to render it. */
  body: string;
  bodyFormat: LessonBodyFormat;
  exercises: Exercise[];
}

export interface Exercise {
  id: string;
  prompt: string;
  kind: 'reflection' | 'practice' | 'check';
}
