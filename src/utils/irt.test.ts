import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS } from '../data/questions';
import { OptionKey } from '../types';
import { classifyScore, estimateTheta2PL, evaluateTryOut, thetaToIrtScore } from './irt';

function buildAnswers(fn: (qNum: number) => OptionKey | undefined): Record<number, OptionKey | undefined> {
  const out: Record<number, OptionKey | undefined> = {};
  for (const q of QUESTIONS) {
    out[q.number] = fn(q.number);
  }
  return out;
}

test('IRT 2PL scoring is deterministic and bounded within [200, 800]', () => {
  const allWrong = buildAnswers(() => undefined);
  const allRight = buildAnswers((n) => QUESTIONS[n - 1].correctOption);

  const resWrong1 = evaluateTryOut(QUESTIONS, allWrong, 600, 2550, '2026-12-30T00:00:00Z', 't1');
  const resWrong2 = evaluateTryOut(QUESTIONS, allWrong, 600, 2550, '2026-12-30T00:00:00Z', 't1');
  assert.equal(resWrong1.irtScore, resWrong2.irtScore);
  assert.ok(resWrong1.irtScore >= 200 && resWrong1.irtScore <= 800);
  assert.equal(resWrong1.correctCount, 0);
  assert.equal(resWrong1.unansweredCount, 30);

  const resRight = evaluateTryOut(QUESTIONS, allRight, 1200, 2550, '2026-12-30T00:00:00Z', 't2');
  assert.ok(resRight.irtScore >= 200 && resRight.irtScore <= 800);
  assert.equal(resRight.correctCount, 30);
  assert.equal(resRight.accuracyPercent, 100);
  assert.ok(resRight.irtScore > resWrong1.irtScore);
});

test('IRT rewards solving harder items over easier items for identical raw count', () => {
  const sortedByDifficulty = [...QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const easiest10 = new Set(sortedByDifficulty.slice(0, 10).map((q) => q.number));
  const hardest10 = new Set(sortedByDifficulty.slice(-10).map((q) => q.number));

  const ansEasy = buildAnswers((n) =>
    easiest10.has(n) ? QUESTIONS[n - 1].correctOption : undefined,
  );
  const ansHard = buildAnswers((n) =>
    hardest10.has(n) ? QUESTIONS[n - 1].correctOption : undefined,
  );

  const estEasy = estimateTheta2PL(QUESTIONS, ansEasy);
  const estHard = estimateTheta2PL(QUESTIONS, ansHard);

  assert.ok(
    estHard.theta > estEasy.theta,
    `Expected harder 10 theta (${estHard.theta}) > easiest 10 theta (${estEasy.theta})`,
  );
  assert.ok(thetaToIrtScore(estHard.theta) > thetaToIrtScore(estEasy.theta));
});

test('category classification thresholds align with specification', () => {
  assert.equal(classifyScore(350).category, 'Perlu Peningkatan');
  assert.equal(classifyScore(460).category, 'Berkembang');
  assert.equal(classifyScore(560).category, 'Baik');
  assert.equal(classifyScore(660).category, 'Sangat Baik');
  assert.equal(classifyScore(750).category, 'Unggul');
});
