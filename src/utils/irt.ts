import {
  CompetencyBreakdown,
  EvaluationCategory,
  OptionKey,
  QuestionItem,
  TryOutResult,
} from '../types';

const PRIOR_MEAN = 0;
const PRIOR_SD = 1.25;
const PRIOR_VAR = PRIOR_SD * PRIOR_SD;
const THETA_MIN = -3.0;
const THETA_MAX = 3.0;

/** 2PL logistic probability P(X=1 | theta, a, b) */
export function probability2PL(theta: number, a: number, b: number): number {
  const z = Math.max(-20, Math.min(20, a * (theta - b)));
  return 1 / (1 + Math.exp(-z));
}

/**
 * Maximum A Posteriori (MAP) estimation of latent ability theta using Newton-Raphson
 * under a 2PL IRT model with Gaussian prior N(0, 1.25^2).
 * This guarantees deterministic, strictly monotonic convergence even for 0/30 or 30/30 scores.
 */
export function estimateTheta2PL(
  questions: QuestionItem[],
  answers: Record<number, OptionKey | undefined>,
): { theta: number; se: number } {
  let theta = 0;

  for (let iter = 0; iter < 40; iter++) {
    let firstDeriv = -(theta - PRIOR_MEAN) / PRIOR_VAR;
    let secondDeriv = -1 / PRIOR_VAR;

    for (const q of questions) {
      const { a, b } = q.irt;
      const p = probability2PL(theta, a, b);
      const isCorrect = answers[q.number] === q.correctOption ? 1 : 0;

      firstDeriv += a * (isCorrect - p);
      secondDeriv -= a * a * p * (1 - p);
    }

    const step = firstDeriv / secondDeriv;
    const clampedStep = Math.max(-0.8, Math.min(0.8, step));
    theta = Math.max(THETA_MIN, Math.min(THETA_MAX, theta - clampedStep));

    if (Math.abs(clampedStep) < 1e-6) {
      break;
    }
  }

  let fisherInfo = 1 / PRIOR_VAR;
  for (const q of questions) {
    const { a, b } = q.irt;
    const p = probability2PL(theta, a, b);
    fisherInfo += a * a * p * (1 - p);
  }
  const se = 1 / Math.sqrt(fisherInfo);

  return {
    theta: Number(theta.toFixed(4)),
    se: Number(se.toFixed(4)),
  };
}

/** Maps latent theta smoothly and deterministically onto SNBT-like range [200, 800]. */
export function thetaToIrtScore(theta: number): number {
  const scaled = 500 + theta * 115;
  return Math.max(200, Math.min(800, Math.round(scaled)));
}

export function classifyScore(score: number): {
  category: EvaluationCategory;
  description: string;
} {
  if (score >= 710) {
    return {
      category: 'Unggul',
      description: 'Penguasaan literasi kritis, inferensi mendalam, dan analisis data sudah sangat matang untuk bersaing di jurusan favorit.',
    };
  }
  if (score >= 620) {
    return {
      category: 'Sangat Baik',
      description: 'Pemahaman bacaan kompleks dan penalaran antarparagraf berjalan konsisten. Pertajam akurasi pada soal level lanjut.',
    };
  }
  if (score >= 520) {
    return {
      category: 'Baik',
      description: 'Fondasi literasi sudah kuat untuk sebagian besar tipe soal. Tingkatkan ketelitian pada distraktor halus dan grafik kuantitatif.',
    };
  }
  if (score >= 420) {
    return {
      category: 'Berkembang',
      description: 'Sudah mampu menangkap informasi tersurat dengan cukup baik, namun perlu latihan rutin pada inferensi, evaluasi argumen, dan sastra.',
    };
  }
  return {
    category: 'Perlu Peningkatan',
    description: 'Fokuskan latihan pada membaca aktif per paragraf, mengidentifikasi kata kunci pertanyaan, dan mengeliminasi opsi yang bertentangan dengan teks.',
  };
}

export function buildRecommendations(
  breakdown: CompetencyBreakdown[],
  unansweredCount: number,
): string[] {
  const sortedWeak = [...breakdown].sort((a, b) => a.accuracy - b.accuracy);
  const recs: string[] = [];

  if (sortedWeak.length > 0 && sortedWeak[0].accuracy < 100) {
    recs.push(
      `Prioritaskan latihan ulang pada kompetensi "${sortedWeak[0].competency}" (akurasi ${sortedWeak[0].accuracy}%) dengan membaca pembahasan formal dan cara cepatnya.`,
    );
  }
  if (sortedWeak.length > 1 && sortedWeak[1].accuracy < 80) {
    recs.push(
      `Perkuat pemahaman konsep "${sortedWeak[1].competency}" (${sortedWeak[1].accuracy}%) dengan membuat catatan kata kunci dari stimulus sebelum membaca pilihan jawaban.`,
    );
  }
  if (unansweredCount > 0) {
    recs.push(
      `Terdapat ${unansweredCount} soal yang belum terjawab. Dalam simulasi SNBT tanpa sistem minus, selalu manfaatkan sisa waktu 3 menit terakhir untuk melengkapi jawaban kosong.`,
    );
  } else {
    recs.push(
      'Manajemen waktumu sudah baik karena seluruh soal terjawab. Lanjutkan dengan meninjau alasan mengapa pilihan pengecoh tidak tepat pada mode pembahasan.',
    );
  }
  recs.push(
    'Biasakan membaca pertanyaan terlebih dahulu pada teks panjang agar pemindaian paragraf dan grafik menjadi lebih fokus dan hemat waktu.',
  );

  return recs.slice(0, 4);
}

/** Computes a complete deterministic TryOutResult using IRT 2PL scoring. */
export function evaluateTryOut(
  questions: QuestionItem[],
  answers: Record<number, OptionKey | undefined>,
  durationUsedSeconds: number,
  totalDurationSeconds: number,
  completedAt: string = new Date().toISOString(),
  id: string = `to-${Date.now()}`,
): TryOutResult {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const compMap = new Map<string, { correct: number; total: number }>();

  for (const q of questions) {
    const picked = answers[q.number];
    const bucket = compMap.get(q.competency) ?? { correct: 0, total: 0 };
    bucket.total += 1;

    if (!picked) {
      unansweredCount += 1;
    } else if (picked === q.correctOption) {
      correctCount += 1;
      bucket.correct += 1;
    } else {
      wrongCount += 1;
    }

    compMap.set(q.competency, bucket);
  }

  const totalQuestions = questions.length;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const { theta, se } = estimateTheta2PL(questions, answers);
  const irtScore = thetaToIrtScore(theta);
  const { category, description } = classifyScore(irtScore);

  const competencyBreakdown: CompetencyBreakdown[] = Array.from(compMap.entries()).map(
    ([competency, stats]) => ({
      competency,
      correct: stats.correct,
      total: stats.total,
      accuracy: Math.round((stats.correct / stats.total) * 100),
    }),
  );

  const recommendations = buildRecommendations(competencyBreakdown, unansweredCount);

  return {
    id,
    completedAt,
    durationUsedSeconds: Math.max(0, Math.min(totalDurationSeconds, durationUsedSeconds)),
    totalDurationSeconds,
    answers: { ...answers },
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    theta,
    thetaSe: se,
    irtScore,
    category,
    categoryDescription: description,
    competencyBreakdown,
    recommendations,
  };
}
