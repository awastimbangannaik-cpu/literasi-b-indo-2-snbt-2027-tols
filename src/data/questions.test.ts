import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULUS_GROUPS, TOTAL_TRYOUT_SECONDS } from './questions';

test('exact 30 sequential questions and 7 stimulus groups matching PDF structure', () => {
  assert.equal(QUESTIONS.length, 30);
  assert.equal(STIMULUS_GROUPS.length, 7);
  assert.equal(TOTAL_TRYOUT_SECONDS, 42 * 60 + 30);

  const expectedCounts = [4, 4, 4, 5, 4, 4, 5];
  STIMULUS_GROUPS.forEach((group, idx) => {
    assert.equal(group.questionNumbers.length, expectedCounts[idx], `Group ${group.id} count mismatch`);
  });

  const flattened = STIMULUS_GROUPS.flatMap((g) => g.questionNumbers);
  assert.deepEqual(
    flattened,
    Array.from({ length: 30 }, (_, i) => i + 1),
  );
  assert.deepEqual(
    QUESTIONS.map((q) => q.number),
    Array.from({ length: 30 }, (_, i) => i + 1),
  );
});

test('Teks 2 preserves combination text + interactive graph + mathematical formula', () => {
  const teks2 = STIMULUS_GROUPS.find((g) => g.id === 'teks-2');
  assert.ok(teks2);
  assert.equal(teks2.stimulusType, 'text_and_graph');
  assert.ok(teks2.graph, 'Teks 2 must include rheology graph config');
  assert.ok(
    teks2.paragraphs.some((p) => Boolean(p.formula)),
    'Teks 2 must include mathematical formula',
  );
});

test('every question has 5 unique options A-E, complete explanations, and valid IRT params', () => {
  const keys = ['A', 'B', 'C', 'D', 'E'] as const;
  for (const q of QUESTIONS) {
    assert.equal(q.options.length, 5, `Q${q.number} should have 5 options`);
    assert.deepEqual(
      q.options.map((o) => o.key),
      keys,
    );
    assert.ok(keys.includes(q.correctOption), `Q${q.number} invalid correctOption`);
    assert.ok(q.irt.a > 0.5 && q.irt.a < 2.5, `Q${q.number} IRT a out of range`);
    assert.ok(q.irt.b >= -2.5 && q.irt.b <= 2.5, `Q${q.number} IRT b out of range`);
    assert.ok(q.explanation.formalExplanation.length > 40, `Q${q.number} formal explanation too short`);
    assert.ok(q.explanation.fastStrategy.length > 15, `Q${q.number} fast strategy too short`);
    assert.ok(q.explanation.snbtTips.length > 15, `Q${q.number} snbtTips too short`);
    assert.ok(q.explanation.reasoningSteps.length >= 2, `Q${q.number} reasoning steps missing`);

    for (const k of keys) {
      assert.ok(
        q.explanation.optionAnalysis[k]?.length > 10,
        `Q${q.number} missing analysis for option ${k}`,
      );
    }
  }
});

test('all motivational quotes across stimulus slides and questions are unique', () => {
  const groupMotivations = STIMULUS_GROUPS.map((g) => g.motivation.trim().toLowerCase());
  assert.equal(new Set(groupMotivations).size, groupMotivations.length);

  const qMotivations = QUESTIONS.map((q) => q.motivation.trim().toLowerCase());
  assert.equal(new Set(qMotivations).size, qMotivations.length);
});
