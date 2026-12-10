export type TopicId = 'consultation' | 'implants' | 'fullarch' | 'prototype' | 'sedation' | 'financing' | 'complex' | 'secondopinion' | 'locations' | 'booking' | 'recovery' | 'results';
export type AnswerId = TopicId | 'personal' | 'urgent' | 'unknown';
export interface ConciergeAnswer { id: AnswerId; label?: string; summary?: string; answer: string; href: string; link: string; }
export const CONSENT_VERSION: string;
export const topics: (ConciergeAnswer & { id: TopicId; label: string; summary: string })[];
export const specialAnswers: Record<'personal' | 'urgent' | 'unknown', ConciergeAnswer>;
export function answerFor(id: string): ConciergeAnswer;
export function protectiveTopic(question: string): 'urgent' | 'personal' | null;
