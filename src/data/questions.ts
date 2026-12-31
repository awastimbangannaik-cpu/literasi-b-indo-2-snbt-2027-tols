import { QuestionItem, StimulusGroup } from '../types';
import { STIMULUS_GROUPS } from './stimuli';
import { QUESTIONS_PART_1 } from './questionsPart1';
import { QUESTIONS_PART_2 } from './questionsPart2';

export { STIMULUS_GROUPS };

export const QUESTIONS: QuestionItem[] = [...QUESTIONS_PART_1, ...QUESTIONS_PART_2];

/** Official duration from source PDF: 42,5 menit = 2550 detik */
export const TOTAL_TRYOUT_SECONDS = 42 * 60 + 30;

export const TOTAL_QUESTIONS = QUESTIONS.length;

export const VIEW_MOTIVATIONS: Record<'cover' | 'dashboard' | 'results', string> = {
  cover: 'Baca, pahami, analisis, dan taklukkan SNBT 2027 dengan kepala dingin!',
  dashboard: 'Persiapan yang konsisten selalu mengalahkan keberuntungan sesaat.',
  results: 'Skor hari ini adalah peta jalan, bukan batas akhir kemampuanmu!',
};

export function getGroupById(groupId: string): StimulusGroup | undefined {
  return STIMULUS_GROUPS.find((g) => g.id === groupId);
}

export function getQuestionsForGroup(groupId: string): QuestionItem[] {
  return QUESTIONS.filter((q) => q.groupId === groupId);
}

export function getQuestionByNumber(num: number): QuestionItem | undefined {
  return QUESTIONS.find((q) => q.number === num);
}

export function formatDurationMMSS(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
