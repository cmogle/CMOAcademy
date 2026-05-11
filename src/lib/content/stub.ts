import type { ContentProvider } from './provider';
import type { Lesson, Module, Programme } from './types';

// Stub provider: hand-typed seed data so the UI has something to render.
// Replace with a real loader once the content model is settled.

const programme: Programme = {
  id: 'prog-foundations',
  slug: 'foundations',
  title: 'AI Foundations',
  summary: 'Practical AI workflows for individuals, teams, and enterprises.',
  audiences: ['public', 'learner', 'facilitator'],
  moduleSlugs: ['high-output-colleague'],
};

const modules: Module[] = [
  {
    id: 'mod-01',
    slug: 'high-output-colleague',
    programmeSlug: 'foundations',
    title: 'Working with AI like a high-output colleague',
    summary: 'Convert vague intent into a clear brief AI can act on.',
    coreShift: 'From vague asking to clear delegation.',
    lessonSlugs: ['brief-before-draft'],
  },
];

const lessons: Lesson[] = [
  {
    id: 'les-01-01',
    slug: 'brief-before-draft',
    moduleSlug: 'high-output-colleague',
    title: 'Brief before draft',
    summary: 'Why a written brief beats freeform prompting almost every time.',
    body: 'Placeholder body. The real content model is not yet decided.',
    bodyFormat: 'plaintext',
    exercises: [
      {
        id: 'ex-01-01-a',
        kind: 'practice',
        prompt: 'Write a one-paragraph brief for a task you would normally ask AI to do cold.',
      },
    ],
  },
];

export const stubProvider: ContentProvider = {
  async listProgrammes() {
    return [programme];
  },
  async getProgramme(slug) {
    return slug === programme.slug ? programme : null;
  },
  async getModule(slug) {
    return modules.find((m) => m.slug === slug) ?? null;
  },
  async getLesson(slug) {
    return lessons.find((l) => l.slug === slug) ?? null;
  },
};
