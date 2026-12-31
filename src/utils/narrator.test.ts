import test from 'node:test';
import assert from 'node:assert/strict';
import { sanitizeForSpeech, splitBilingualSegments } from './narrator';

test('sanitizeForSpeech converts arrows, units, and math notation naturally', () => {
  const raw = 'Telur → mirasidium dengan τ > τᵧ dan volume 100 mL (285 kJ).';
  const cleaned = sanitizeForSpeech(raw);
  assert.ok(!cleaned.includes('→'));
  assert.ok(cleaned.includes('menjadi'));
  assert.ok(cleaned.includes('mililiter'));
  assert.ok(cleaned.includes('kilojoule'));
  assert.ok(cleaned.includes('tau y'));
});

test('splitBilingualSegments detects English phrases inside Indonesian sentences', () => {
  const sample = 'Strategi fear of missing out mendorong lonjakan permintaan terhadap konsep Sustainable Development Goals.';
  const segments = splitBilingualSegments(sample);
  assert.ok(segments.some((s) => s.lang === 'id-ID'));
  assert.ok(
    segments.some((s) => s.lang === 'en-US' && s.text.toLowerCase().includes('fear of missing out')),
  );
  assert.ok(
    segments.some((s) => s.lang === 'en-US' && s.text.toLowerCase().includes('sustainable development goals')),
  );
});
