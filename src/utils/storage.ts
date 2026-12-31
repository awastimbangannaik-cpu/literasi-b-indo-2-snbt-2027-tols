import { TOTAL_TRYOUT_SECONDS } from '../data/questions';
import { PersistedState } from '../types';

export const STORAGE_KEY = 'gmj2_snbt_2027_state_v1';

export function createInitialState(): PersistedState {
  return {
    practiceAnswers: {},
    practiceRevealed: {},
    practiceGroupIndex: 0,
    tryoutAnswers: {},
    tryoutFlags: {},
    tryoutGroupIndex: 0,
    tryoutRemainingSeconds: TOTAL_TRYOUT_SECONDS,
    tryoutInProgress: false,
    tryoutCompleted: false,
    tryoutHistory: [],
    lastTryoutResultId: null,
  };
}

export function loadPersistedState(): PersistedState {
  if (typeof window === 'undefined') return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const defaults = createInitialState();
    return {
      ...defaults,
      ...parsed,
      practiceAnswers: parsed.practiceAnswers ?? {},
      practiceRevealed: parsed.practiceRevealed ?? {},
      tryoutAnswers: parsed.tryoutAnswers ?? {},
      tryoutFlags: parsed.tryoutFlags ?? {},
      tryoutHistory: Array.isArray(parsed.tryoutHistory) ? parsed.tryoutHistory : [],
      tryoutRemainingSeconds:
        typeof parsed.tryoutRemainingSeconds === 'number' &&
        parsed.tryoutRemainingSeconds >= 0 &&
        parsed.tryoutRemainingSeconds <= TOTAL_TRYOUT_SECONDS
          ? parsed.tryoutRemainingSeconds
          : TOTAL_TRYOUT_SECONDS,
    };
  } catch {
    return createInitialState();
  }
}

export function savePersistedState(state: PersistedState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Gracefully ignore storage quota or privacy-mode errors.
  }
}

export function clearPersistedState(): PersistedState {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore removal error.
    }
  }
  return createInitialState();
}
