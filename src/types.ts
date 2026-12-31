export type AppView = 'cover' | 'dashboard' | 'practice' | 'tryout' | 'explanation' | 'results';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface StimulusGraphConfig {
  kind: 'rheology_yield_stress';
  title: string;
  xLabel: string;
  yLabel: string;
  yieldStressLabel: string;
  yieldStressValue: number;
  maxShearRate: number;
  plasticViscosity: number;
  newtonianViscosity: number;
  caption: string;
}

export interface StimulusParagraph {
  text: string;
  formula?: {
    display: string;
    description: string;
  };
}

export interface StimulusGroup {
  id: string;
  label: string;
  shortTitle: string;
  domain: string;
  competencyFocus: string;
  stimulusType: 'text' | 'text_and_graph';
  title: string;
  sourceNote: string;
  questionNumbers: number[];
  paragraphs: StimulusParagraph[];
  graph?: StimulusGraphConfig;
  motivation: string;
}

export interface IrtParameters {
  /** Discrimination parameter (a) in 2PL model, typically 0.7 - 2.0 */
  a: number;
  /** Difficulty parameter (b) in 2PL model, typically -2.0 - +2.0 */
  b: number;
}

export interface QuestionExplanation {
  correctReason: string;
  stimulusAnalysis: string;
  reasoningSteps: string[];
  formalExplanation: string;
  optionAnalysis: Record<OptionKey, string>;
  fastStrategy: string;
  snbtTips: string;
}

export interface QuestionItem {
  number: number;
  groupId: string;
  competency: string;
  difficultyLabel: 'Dasar' | 'Menengah' | 'Lanjut';
  prompt: string;
  options: QuestionOption[];
  correctOption: OptionKey;
  irt: IrtParameters;
  explanation: QuestionExplanation;
  motivation: string;
}

export type EvaluationCategory =
  | 'Perlu Peningkatan'
  | 'Berkembang'
  | 'Baik'
  | 'Sangat Baik'
  | 'Unggul';

export interface CompetencyBreakdown {
  competency: string;
  correct: number;
  total: number;
  accuracy: number;
}

export interface TryOutResult {
  id: string;
  completedAt: string;
  durationUsedSeconds: number;
  totalDurationSeconds: number;
  answers: Record<number, OptionKey | undefined>;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  theta: number;
  thetaSe: number;
  irtScore: number;
  category: EvaluationCategory;
  categoryDescription: string;
  competencyBreakdown: CompetencyBreakdown[];
  recommendations: string[];
}

export interface PersistedState {
  practiceAnswers: Record<number, OptionKey | undefined>;
  practiceRevealed: Record<number, boolean>;
  practiceGroupIndex: number;
  tryoutAnswers: Record<number, OptionKey | undefined>;
  tryoutFlags: Record<number, boolean>;
  tryoutGroupIndex: number;
  tryoutRemainingSeconds: number;
  tryoutInProgress: boolean;
  tryoutCompleted: boolean;
  tryoutHistory: TryOutResult[];
  lastTryoutResultId: string | null;
}

export interface SpeechSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}
