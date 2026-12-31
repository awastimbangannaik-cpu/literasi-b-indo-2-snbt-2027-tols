import { SpeechSegment } from '../types';

const ENGLISH_PHRASES = [
  'Sustainable Development Goals',
  'Territoriale Zee en Maritieme Kringen Ordonantie',
  'fear of missing out',
  'scarcity marketing',
  'innocent passage',
  'Archipelagic State',
  'mystery drop',
  'silvofishery',
  'Rantau Kicks',
  'Bingham',
  'Newtonian',
  'non-Newtonian',
];

/** Normalizes symbols and technical notations so narration sounds natural in Indonesian. */
export function sanitizeForSpeech(raw: string): string {
  return raw
    .replace(/\u2026|\.{4}/g, '. ')
    .replace(/→/g, ' menjadi ')
    .replace(/τᵧ/g, 'tau y')
    .replace(/μₚ/g, 'mu p')
    .replace(/γ̇/g, 'gamma dot')
    .replace(/vₘₐₓ/g, 'v maksimum')
    .replace(/τ/g, 'tau')
    .replace(/μ/g, 'mu')
    .replace(/≤/g, ' kurang dari atau sama dengan ')
    .replace(/≥/g, ' lebih dari atau sama dengan ')
    .replace(/−/g, ' minus ')
    .replace(/¼/g, ' seperempat ')
    .replace(/½/g, ' setengah ')
    .replace(/¾/g, ' tiga perempat ')
    .replace(/°C/g, ' derajat Celsius')
    .replace(/mL/g, ' mililiter')
    .replace(/kJ/g, ' kilojoule')
    .replace(/s⁻¹/g, ' per detik')
    .replace(/[*_`#<>[\]]/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/** Splits sanitized text into alternating Indonesian and English voice segments. */
export function splitBilingualSegments(raw: string): SpeechSegment[] {
  const cleaned = sanitizeForSpeech(raw);
  if (!cleaned) return [];

  const escaped = ENGLISH_PHRASES
    .sort((a, b) => b.length - a.length)
    .map((phrase) => phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'gi');

  const segments: SpeechSegment[] = [];
  let lastIndex = 0;

  for (const match of cleaned.matchAll(pattern)) {
    const idx = match.index ?? 0;
    if (idx > lastIndex) {
      const idText = cleaned.slice(lastIndex, idx).trim();
      if (idText) segments.push({ text: idText, lang: 'id-ID' });
    }
    const enText = match[0].trim();
    if (enText) segments.push({ text: enText, lang: 'en-US' });
    lastIndex = idx + match[0].length;
  }

  if (lastIndex < cleaned.length) {
    const tail = cleaned.slice(lastIndex).trim();
    if (tail) segments.push({ text: tail, lang: 'id-ID' });
  }

  return segments.length > 0 ? segments : [{ text: cleaned, lang: 'id-ID' }];
}

export type NarratorStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

class BilingualNarratorController {
  private queue: SpeechSegment[] = [];
  private currentIndex = 0;
  private status: NarratorStatus = 'idle';
  private activeSourceId: string | null = null;
  private lastText = '';
  private listeners = new Set<() => void>();

  public isSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  public getSnapshot(): { status: NarratorStatus; activeSourceId: string | null } {
    return {
      status: this.isSupported() ? this.status : 'unsupported',
      activeSourceId: this.activeSourceId,
    };
  }

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    for (const listener of this.listeners) listener();
  }

  private pickVoice(lang: 'id-ID' | 'en-US'): SpeechSynthesisVoice | null {
    if (!this.isSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    if (lang === 'id-ID') {
      return (
        voices.find((v) => v.lang.toLowerCase() === 'id-id') ??
        voices.find((v) => v.lang.toLowerCase().startsWith('id')) ??
        voices.find((v) => v.name.toLowerCase().includes('indonesia')) ??
        null
      );
    }

    return (
      voices.find((v) => v.lang.toLowerCase() === 'en-us') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('en')) ??
      null
    );
  }

  public play(sourceId: string, text: string): void {
    if (!this.isSupported()) {
      this.status = 'unsupported';
      this.emit();
      return;
    }

    this.stop();
    this.activeSourceId = sourceId;
    this.lastText = text;
    this.queue = splitBilingualSegments(text);
    this.currentIndex = 0;
    this.status = 'playing';
    this.emit();
    this.speakCurrentSegment();
  }

  private speakCurrentSegment(): void {
    if (!this.isSupported() || this.status !== 'playing') return;
    if (this.currentIndex >= this.queue.length) {
      this.status = 'idle';
      this.activeSourceId = null;
      this.emit();
      return;
    }

    const segment = this.queue[this.currentIndex];
    const utterance = new SpeechSynthesisUtterance(segment.text);
    utterance.lang = segment.lang;
    utterance.rate = segment.lang === 'id-ID' ? 0.96 : 0.94;
    utterance.pitch = 1.0;

    const voice = this.pickVoice(segment.lang);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onend = () => {
      if (this.status !== 'playing') return;
      this.currentIndex += 1;
      this.speakCurrentSegment();
    };

    utterance.onerror = () => {
      if (this.status !== 'playing') return;
      this.currentIndex += 1;
      this.speakCurrentSegment();
    };

    window.speechSynthesis.speak(utterance);
  }

  public pause(): void {
    if (!this.isSupported() || this.status !== 'playing') return;
    window.speechSynthesis.pause();
    this.status = 'paused';
    this.emit();
  }

  public resume(): void {
    if (!this.isSupported() || this.status !== 'paused') return;
    window.speechSynthesis.resume();
    this.status = 'playing';
    this.emit();
  }

  public stop(): void {
    if (this.isSupported()) {
      window.speechSynthesis.cancel();
    }
    this.queue = [];
    this.currentIndex = 0;
    this.status = 'idle';
    this.activeSourceId = null;
    this.emit();
  }

  public replay(): void {
    if (!this.lastText) return;
    const source = this.activeSourceId ?? 'replay';
    this.play(source, this.lastText);
  }
}

export const narrator = new BilingualNarratorController();
