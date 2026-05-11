import { stubProvider } from './stub';
import type { ContentProvider } from './provider';

// Single point of swap for the content backend.
export const content: ContentProvider = stubProvider;

export type { Programme, Module, Lesson, Exercise, Audience } from './types';
