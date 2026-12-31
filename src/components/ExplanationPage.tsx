import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { getGroupById, TOTAL_QUESTIONS } from '../data/questions';
import { OptionKey, QuestionItem } from '../types';
import { NarratorBar } from './NarratorBar';

interface ExplanationPageProps {
  question: QuestionItem;
  selectedOption?: OptionKey;
  onBack: () => void;
  onNavigateQuestion: (nextNum: number) => void;
  backLabel?: string;
}

export function ExplanationPage({
  question,
  selectedOption,
  onBack,
  onNavigateQuestion,
  backLabel = 'Kembali ke Soal',
}: ExplanationPageProps) {
  const group = getGroupById(question.groupId);
  const isCorrect = selectedOption === question.correctOption;

  const formalNarrationText = `Pembahasan formal soal nomor ${question.number}. Kunci jawaban yang benar adalah ${question.correctOption}. Analisis stimulus: ${question.explanation.stimulusAnalysis} Pembahasan lengkap: ${question.explanation.formalExplanation} Alasan jawaban benar: ${question.explanation.correctReason}`;

  const fastNarrationText = `Pembahasan cara cepat soal nomor ${question.number}. Strategi cepat: ${question.explanation.fastStrategy} Tips dan trik SNBT: ${question.explanation.snbtTips}`;

  return (
    <main className="max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 animate-fade-up">
      {/* Top Action Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-slate-600/60 text-xs sm:text-sm font-semibold text-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {backLabel}
        </button>

        <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-300">
          <span>{group?.label}</span>
          <span aria-hidden="true">·</span>
          <span className="text-cyan-300 font-semibold">
            Soal {question.number} / {TOTAL_QUESTIONS}
          </span>
        </div>
      </div>

      {/* Question Recap & Key Answer Card */}
      <div className="neon-wave-box-emerald">
        <div className="neon-wave-inner p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-semibold text-emerald-300">
              Kunci Jawaban Resmi · {question.competency}
            </div>
            <div className="text-xs font-mono tabular-nums text-slate-400">
              Tingkat Kesulitan: {question.difficultyLabel} · b = {question.irt.b.toFixed(2)}
            </div>
          </div>

          <h1 className="text-lg sm:text-xl font-bold text-white leading-snug">
            {question.number}. {question.prompt}
          </h1>

          <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-800/90">
            <div className="inline-flex items-center gap-2 text-sm font-bold text-emerald-300">
              <CheckCircle2 className="w-5 h-5" />
              Kunci Benar: Opsi {question.correctOption}
            </div>

            {selectedOption ? (
              <div
                className={`inline-flex items-center gap-2 text-sm font-semibold ${
                  isCorrect ? 'text-emerald-200' : 'text-rose-300'
                }`}
              >
                {isCorrect ? (
                  <>Jawabanmu: {selectedOption} (Benar)</>
                ) : (
                  <>
                    <XCircle className="w-4 h-4" />
                    Jawabanmu: {selectedOption} (Kurang Tepat)
                  </>
                )}
              </div>
            ) : (
              <span className="text-xs text-slate-400">Kamu belum memilih jawaban untuk soal ini.</span>
            )}
          </div>

          <p className="text-sm text-emerald-100/95 bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-3.5 leading-relaxed">
            <strong>Inti Jawaban ({question.correctOption}):</strong>{' '}
            {question.options.find((o) => o.key === question.correctOption)?.text}
          </p>
        </div>
      </div>

      {/* Formal Explanation Section */}
      <section className="neon-wave-box">
        <div className="neon-wave-inner p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-300" />
              <h2 className="text-lg font-bold text-white">Pembahasan Formal</h2>
            </div>
            <NarratorBar
              sourceId={`exp-formal-${question.number}`}
              text={formalNarrationText}
              label="Pembahasan Formal"
            />
          </div>

          <div className="space-y-4 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1.5">
                Analisis Stimulus
              </h3>
              <p className="text-slate-200">{question.explanation.stimulusAnalysis}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1.5">
                Langkah Penalaran
              </h3>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-200">
                {question.explanation.reasoningSteps.map((step, i) => (
                  <li key={i}>{step}</li>
                ))}
              </ol>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-1.5">
                Penjelasan Sistematis
              </h3>
              <p className="text-slate-100">{question.explanation.formalExplanation}</p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-1.5">
                Alasan Jawaban {question.correctOption} Benar
              </h3>
              <p className="text-emerald-100">{question.explanation.correctReason}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Option-by-option Analysis */}
      <section className="rounded-2xl bg-[#0B152C] border border-slate-700/75 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-sky-300" />
          <h2 className="text-base font-bold text-white">
            Analisis Seluruh Pilihan Jawaban (A–E)
          </h2>
        </div>

        <div className="space-y-3">
          {question.options.map((opt) => {
            const optCorrect = opt.key === question.correctOption;
            const optPicked = opt.key === selectedOption;
            return (
              <div
                key={opt.key}
                className={`rounded-xl p-3.5 border text-sm leading-relaxed ${
                  optCorrect
                    ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-100'
                    : optPicked
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-100'
                      : 'bg-slate-900/60 border-slate-800 text-slate-300'
                }`}
              >
                <div className="flex flex-wrap items-center gap-2 font-semibold mb-1">
                  <span className="font-mono">{opt.key}.</span>
                  <span className="text-slate-100 font-medium">{opt.text}</span>
                  {optCorrect && (
                    <span className="text-xs text-emerald-300 font-bold">· Benar</span>
                  )}
                  {!optCorrect && optPicked && (
                    <span className="text-xs text-rose-300 font-bold">· Pilihanmu</span>
                  )}
                </div>
                <p className="text-xs sm:text-sm opacity-95">
                  {question.explanation.optionAnalysis[opt.key]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Fast Strategy & SNBT Tips */}
      <section className="neon-wave-box-gold">
        <div className="neon-wave-inner p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-300" />
              <h2 className="text-lg font-bold text-white">Pembahasan Cara Cepat & Tips SNBT</h2>
            </div>
            <NarratorBar
              sourceId={`exp-fast-${question.number}`}
              text={fastNarrationText}
              label="Cara Cepat"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-4 space-y-1.5">
              <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Zap className="w-3.5 h-3.5" />
                Strategi Cepat
              </h3>
              <p className="text-sm text-amber-50 leading-relaxed">
                {question.explanation.fastStrategy}
              </p>
            </div>

            <div className="rounded-xl bg-cyan-500/10 border border-cyan-500/25 p-4 space-y-1.5">
              <h3 className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300">
                <Lightbulb className="w-3.5 h-3.5" />
                Tips & Trik SNBT
              </h3>
              <p className="text-sm text-cyan-50 leading-relaxed">
                {question.explanation.snbtTips}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Previous / Next Question Explanation Navigation */}
      <div className="flex items-center justify-between gap-4 pt-2">
        <button
          type="button"
          disabled={question.number <= 1}
          onClick={() => onNavigateQuestion(question.number - 1)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Pembahasan No. {Math.max(1, question.number - 1)}
        </button>

        <button
          type="button"
          disabled={question.number >= TOTAL_QUESTIONS}
          onClick={() => onNavigateQuestion(question.number + 1)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 disabled:cursor-not-allowed text-xs sm:text-sm font-bold text-slate-950 transition-colors cursor-pointer"
        >
          Pembahasan No. {Math.min(TOTAL_QUESTIONS, question.number + 1)}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </main>
  );
}
