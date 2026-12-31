import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flag,
  Grid,
  RotateCcw,
  Send,
  Timer,
  X,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  formatDurationMMSS,
  getQuestionsForGroup,
  QUESTIONS,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
} from '../data/questions';
import { OptionKey, QuestionItem } from '../types';
import { NarratorBar } from './NarratorBar';
import { RheologyGraph } from './RheologyGraph';

interface WorkspacePageProps {
  mode: 'practice' | 'tryout';
  groupIndex: number;
  answers: Record<number, OptionKey | undefined>;
  revealedMap: Record<number, boolean>;
  flagsMap: Record<number, boolean>;
  remainingSeconds: number;
  onSelectOption: (questionNumber: number, option: OptionKey) => void;
  onToggleFlag: (questionNumber: number) => void;
  onRetryQuestion: (questionNumber: number) => void;
  onOpenExplanation: (questionNumber: number) => void;
  onChangeGroup: (nextGroupIndex: number, scrollToQuestion?: number) => void;
  onRequestFinishTryOut: () => void;
}

export function WorkspacePage({
  mode,
  groupIndex,
  answers,
  revealedMap,
  flagsMap,
  remainingSeconds,
  onSelectOption,
  onToggleFlag,
  onRetryQuestion,
  onOpenExplanation,
  onChangeGroup,
  onRequestFinishTryOut,
}: WorkspacePageProps) {
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);

  const isTryOut = mode === 'tryout';
  const group = STIMULUS_GROUPS[groupIndex] ?? STIMULUS_GROUPS[0];
  const groupQuestions = getQuestionsForGroup(group.id);
  const totalGroups = STIMULUS_GROUPS.length;

  const answeredTotal = QUESTIONS.filter((q) => Boolean(answers[q.number])).length;
  const flaggedTotal = QUESTIONS.filter((q) => Boolean(flagsMap[q.number])).length;

  const rangeStart = group.questionNumbers[0];
  const rangeEnd = group.questionNumbers[group.questionNumbers.length - 1];

  const isUrgent = isTryOut && remainingSeconds <= 60;
  const isWarning = isTryOut && remainingSeconds > 60 && remainingSeconds <= 300;

  const stimulusNarrationText = [
    `${group.label}: ${group.title}.`,
    ...group.paragraphs.map((p) =>
      p.formula ? `${p.text} Rumus: ${p.formula.display}. ${p.formula.description}` : p.text,
    ),
    group.graph ? `${group.graph.caption}` : '',
  ]
    .filter(Boolean)
    .join(' ');

  const buildQuestionNarration = (q: QuestionItem) =>
    [
      `Soal nomor ${q.number}. ${q.prompt}`,
      ...q.options.map((o) => `Pilihan ${o.key}: ${o.text}.`),
    ].join(' ');

  const jumpToQuestion = (qNumber: number) => {
    const targetIdx = STIMULUS_GROUPS.findIndex((g) => g.questionNumbers.includes(qNumber));
    if (targetIdx >= 0) {
      setNavDrawerOpen(false);
      onChangeGroup(targetIdx, qNumber);
      setTimeout(() => {
        const el = document.getElementById(`question-card-${qNumber}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
    }
  };

  return (
    <main className="max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-5 animate-fade-up">
      {/* Sub-toolbar: mode label, group slider, timer, navigator, finish button */}
      <div className="rounded-xl bg-[#0B152C]/95 border border-slate-700/75 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <span
            className={`text-xs font-bold tracking-wider uppercase ${
              isTryOut ? 'text-amber-300' : 'text-cyan-300'
            }`}
          >
            {isTryOut ? 'Mode Try Out SNBT 2027' : 'Mode Latihan'}
          </span>
          <span aria-hidden="true" className="text-slate-600">·</span>
          <span className="text-xs sm:text-sm font-semibold text-white">
            {group.label} ({groupIndex + 1}/{totalGroups}) — Soal {rangeStart}–{rangeEnd}
          </span>
          <span aria-hidden="true" className="hidden sm:inline text-slate-600">·</span>
          <span className="hidden sm:inline text-xs font-mono tabular-nums text-slate-300">
            Terjawab: {answeredTotal}/{TOTAL_QUESTIONS}
          </span>
          {isTryOut && flaggedTotal > 0 && (
            <>
              <span aria-hidden="true" className="hidden sm:inline text-slate-600">·</span>
              <span className="hidden sm:inline text-xs font-mono tabular-nums text-amber-300">
                Ditandai: {flaggedTotal}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {isTryOut && (
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-mono tabular-nums text-sm font-bold ${
                isUrgent
                  ? 'bg-rose-500/20 border-rose-400/70 text-rose-200 animate-pulse'
                  : isWarning
                    ? 'bg-amber-500/18 border-amber-400/60 text-amber-200'
                    : 'bg-slate-900 border-cyan-500/40 text-cyan-200'
              }`}
              aria-label={`Sisa waktu ujian ${formatDurationMMSS(remainingSeconds)}`}
            >
              <Timer className="w-4 h-4" />
              {formatDurationMMSS(remainingSeconds)}
            </div>
          )}

          <button
            type="button"
            onClick={() => setNavDrawerOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600/70 text-xs font-semibold text-slate-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Grid className="w-3.5 h-3.5" />
            Navigasi Soal
          </button>

          {isTryOut && (
            <button
              type="button"
              onClick={onRequestFinishTryOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Send className="w-3.5 h-3.5" />
              SELESAI TRY OUT
            </button>
          )}
        </div>
      </div>

      {/* Group Slide Quick Selector */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scroll">
        {STIMULUS_GROUPS.map((g, idx) => {
          const active = idx === groupIndex;
          const groupDone = g.questionNumbers.filter((n) => Boolean(answers[n])).length;
          const groupAllDone = groupDone === g.questionNumbers.length;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => onChangeGroup(idx)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                active
                  ? isTryOut
                    ? 'bg-amber-400 text-slate-950 border-amber-300'
                    : 'bg-cyan-500 text-slate-950 border-cyan-300'
                  : groupAllDone
                    ? 'bg-emerald-500/12 text-emerald-200 border-emerald-500/35 hover:bg-emerald-500/20'
                    : 'bg-[#0B152C] text-slate-300 border-slate-700/70 hover:border-slate-500'
              }`}
            >
              {g.label} ({g.questionNumbers[0]}–{g.questionNumbers[g.questionNumbers.length - 1]})
            </button>
          );
        })}
      </div>

      {/* Split-Pane Shared Stimulus + Grouped Questions */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* LEFT: Shared Stimulus Box (sticky on desktop so students never lose the passage) */}
        <section
          aria-label={`Stimulus ${group.label}`}
          className="xl:col-span-6 xl:sticky xl:top-20"
        >
          <div className="neon-wave-box">
            <div className="neon-wave-inner p-5 sm:p-6 xl:max-h-[calc(100vh-11rem)] xl:overflow-y-auto custom-scroll space-y-4">
              <div className="space-y-1.5 border-b border-slate-700/60 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-semibold text-amber-300">
                    {group.label} untuk Soal Nomor {rangeStart}–{rangeEnd}
                  </span>
                  <span className="text-slate-400">{group.domain}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white leading-snug">
                  {group.title}
                </h2>
                <div className="pt-2">
                  <NarratorBar
                    sourceId={`stimulus-${group.id}`}
                    text={stimulusNarrationText}
                    label="Bacaan Stimulus"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {group.paragraphs.map((para, idx) => (
                  <div key={idx} className="space-y-3">
                    <p className="reading-prose text-justify hyphens-auto">
                      {para.text}
                    </p>
                    {para.formula && (
                      <div className="rounded-xl bg-[#071024] border border-blue-500/35 px-4 py-3.5 text-center space-y-1.5">
                        <div className="font-mono text-lg sm:text-xl font-semibold text-cyan-200 tracking-wide">
                          {para.formula.display}
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {para.formula.description}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {group.graph && <RheologyGraph config={group.graph} />}

              <div className="pt-3 border-t border-slate-800/80 text-xs text-slate-400 italic">
                ({group.sourceNote})
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT: All Questions Belonging to This Shared Stimulus */}
        <section
          aria-label={`Daftar soal ${group.label}`}
          className="xl:col-span-6 space-y-5"
        >
          {groupQuestions.map((q) => {
            const selected = answers[q.number];
            const isRevealed = !isTryOut && Boolean(revealedMap[q.number]);
            const isCorrect = selected === q.correctOption;
            const isFlagged = Boolean(flagsMap[q.number]);

            return (
              <article
                id={`question-card-${q.number}`}
                key={q.number}
                className={isRevealed ? (isCorrect ? 'neon-wave-box-emerald' : 'neon-wave-box-gold') : 'neon-wave-box-gold'}
              >
                <div className="neon-wave-inner p-5 sm:p-6 space-y-4">
                  {/* Question Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-cyan-300">
                        Soal {q.number}
                      </span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="text-slate-400">{q.difficultyLabel}</span>
                    </div>

                    {isTryOut && (
                      <button
                        type="button"
                        onClick={() => onToggleFlag(q.number)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer border ${
                          isFlagged
                            ? 'bg-amber-500/25 border-amber-400 text-amber-200'
                            : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-amber-400/50'
                        }`}
                        aria-label={`Tandai soal ${q.number} untuk ditinjau kembali`}
                      >
                        <Flag className="w-3.5 h-3.5" />
                        {isFlagged ? 'Ditandai' : 'Tandai'}
                      </button>
                    )}

                    {!isTryOut && selected && (
                      <button
                        type="button"
                        onClick={() => onRetryQuestion(q.number)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-cyan-200 cursor-pointer"
                        aria-label={`Ulangi soal ${q.number}`}
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Ulangi
                      </button>
                    )}
                  </div>

                  {/* Question Stem */}
                  <h3 className="text-[15.5px] sm:text-base font-semibold text-white leading-relaxed">
                    {q.prompt}
                  </h3>

                  {/* Options A–E */}
                  <div className="space-y-2.5" role="radiogroup" aria-label={`Pilihan jawaban soal ${q.number}`}>
                    {q.options.map((opt) => {
                      const active = selected === opt.key;
                      const showRight = isRevealed && opt.key === q.correctOption;
                      const showWrong = isRevealed && active && opt.key !== q.correctOption;

                      let styleClass =
                        'bg-[#0A1328] hover:bg-[#122042] border-slate-700/80 hover:border-cyan-400/60 text-slate-100';
                      if (showRight) {
                        styleClass = 'bg-emerald-500/18 border-emerald-400 text-emerald-50';
                      } else if (showWrong) {
                        styleClass = 'bg-rose-500/18 border-rose-400 text-rose-50';
                      } else if (active) {
                        styleClass = isTryOut
                          ? 'bg-amber-500/20 border-amber-400 text-amber-50'
                          : 'bg-blue-600/25 border-cyan-400 text-white';
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => onSelectOption(q.number, opt.key)}
                          className={`w-full text-left rounded-xl border px-4 py-3 transition-all cursor-pointer flex items-start gap-3 ${styleClass}`}
                        >
                          <span
                            className={`mt-0.5 inline-flex items-center justify-center w-6 h-6 rounded-md font-mono text-xs font-bold shrink-0 ${
                              showRight
                                ? 'bg-emerald-500 text-slate-950'
                                : showWrong
                                  ? 'bg-rose-500 text-white'
                                  : active
                                    ? isTryOut
                                      ? 'bg-amber-400 text-slate-950'
                                      : 'bg-cyan-400 text-slate-950'
                                    : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {opt.key}
                          </span>
                          <span className="text-sm sm:text-[14.5px] leading-relaxed flex-1">
                            {opt.text}
                          </span>
                          {showRight && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />}
                          {showWrong && <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-1" />}
                        </button>
                      );
                    })}
                  </div>

                  {/* Practice-mode feedback banner */}
                  {isRevealed && selected && (
                    <div
                      className={`rounded-lg px-3.5 py-2.5 text-xs sm:text-sm font-medium flex items-center gap-2 ${
                        isCorrect
                          ? 'bg-emerald-500/12 text-emerald-200 border border-emerald-500/30'
                          : 'bg-rose-500/12 text-rose-200 border border-rose-500/30'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          Tepat sekali! Jawaban {q.correctOption} adalah kunci benar.
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 shrink-0" />
                          Kurang tepat. Kunci jawaban benar adalah opsi {q.correctOption}.
                        </>
                      )}
                    </div>
                  )}

                  {/* Narrator + BUKA PEMBAHASAN Row */}
                  <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                    <NarratorBar
                      sourceId={`question-${q.number}`}
                      text={buildQuestionNarration(q)}
                      label={`Soal ${q.number}`}
                      compact
                    />

                    {!isTryOut && (
                      <button
                        type="button"
                        onClick={() => onOpenExplanation(q.number)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500/20 to-cyan-500/20 hover:from-amber-500/30 hover:to-cyan-500/30 border border-amber-400/50 text-xs font-bold text-amber-100 transition-all cursor-pointer whitespace-nowrap"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        BUKA PEMBAHASAN
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Group bottom action bar */}
          <div className="rounded-xl bg-[#0B152C] border border-slate-700/70 p-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={groupIndex <= 0}
              onClick={() => onChangeGroup(groupIndex - 1)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            {!isTryOut && (
              <button
                type="button"
                onClick={() => onOpenExplanation(groupQuestions[0].number)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/55 text-xs font-bold text-amber-200 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                BUKA PEMBAHASAN {group.label.toUpperCase()}
              </button>
            )}

            {groupIndex < totalGroups - 1 ? (
              <button
                type="button"
                onClick={() => onChangeGroup(groupIndex + 1)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                  isTryOut
                    ? 'bg-amber-400 hover:bg-amber-300 text-slate-950'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
                }`}
              >
                Berikutnya
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : isTryOut ? (
              <button
                type="button"
                onClick={onRequestFinishTryOut}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                SELESAI TRY OUT
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onChangeGroup(0)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs sm:text-sm font-bold transition-colors cursor-pointer"
              >
                Kembali ke Teks 1
              </button>
            )}
          </div>
        </section>
      </div>

      {/* Question Navigator Modal Drawer */}
      {navDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/78 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Nomor Soal"
        >
          <div className="w-full max-w-2xl rounded-2xl bg-[#0D1832] border border-slate-600/60 shadow-2xl p-6 space-y-5 animate-fade-up">
            <div className="flex items-center justify-between gap-4 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-lg font-bold text-white">Navigasi 30 Nomor Soal</h2>
                <p className="text-xs text-slate-400">
                  Klik nomor soal untuk langsung melompat ke kelompok stimulus terkait.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNavDrawerOpen(false)}
                className="p-2 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Tutup navigasi soal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2.5">
              {QUESTIONS.map((q) => {
                const answered = Boolean(answers[q.number]);
                const flagged = Boolean(flagsMap[q.number]);
                const isCurrentGroup = group.questionNumbers.includes(q.number);

                let btnStyle = 'bg-slate-900 border-slate-700 text-slate-300 hover:border-cyan-400';
                if (flagged && isTryOut) {
                  btnStyle = 'bg-amber-500/25 border-amber-400 text-amber-200';
                } else if (answered) {
                  btnStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                }

                return (
                  <button
                    key={q.number}
                    type="button"
                    onClick={() => jumpToQuestion(q.number)}
                    className={`relative h-12 rounded-xl border font-mono tabular-nums text-sm font-bold transition-all cursor-pointer ${btnStyle} ${
                      isCurrentGroup ? 'ring-2 ring-cyan-400/70' : ''
                    }`}
                  >
                    {q.number}
                    {answered && (
                      <span className="block text-[10px] font-normal opacity-80">
                        {answers[q.number]}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-500/35 border border-emerald-400" />
                Sudah dijawab ({answeredTotal})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-slate-900 border border-slate-700" />
                Belum dijawab ({TOTAL_QUESTIONS - answeredTotal})
              </span>
              {isTryOut && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded bg-amber-500/35 border border-amber-400" />
                  Ditandai ({flaggedTotal})
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
