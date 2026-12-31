import { ArrowRight, BarChart3, BookOpen, CheckCircle2, LineChart, Timer, TrendingUp } from 'lucide-react';
import { STIMULUS_GROUPS, TOTAL_QUESTIONS, TOTAL_TRYOUT_SECONDS } from '../data/questions';
import { PersistedState } from '../types';

interface DashboardPageProps {
  state: PersistedState;
  onStartPracticeAt: (groupIndex: number) => void;
  onStartTryOut: () => void;
  onResumeTryOut: () => void;
  onViewLastResults: () => void;
}

export function DashboardPage({
  state,
  onStartPracticeAt,
  onStartTryOut,
  onResumeTryOut,
  onViewLastResults,
}: DashboardPageProps) {
  const answeredPracticeCount = Object.values(state.practiceAnswers).filter(Boolean).length;
  const practicePercent = Math.round((answeredPracticeCount / TOTAL_QUESTIONS) * 100);
  const answeredTryoutCount = Object.values(state.tryoutAnswers).filter(Boolean).length;
  const history = state.tryoutHistory;
  const bestScore = history.length > 0 ? Math.max(...history.map((h) => h.irtScore)) : null;
  const latestResult = history.length > 0 ? history[history.length - 1] : null;
  const minutesLabel = `${(TOTAL_TRYOUT_SECONDS / 60).toFixed(1).replace('.', ',')} menit`;

  return (
    <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fade-up">
      {/* Intro heading */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800/90 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold tracking-wider text-amber-300 uppercase">
            Dashboard Utama · Program SNBT 2027
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Literasi dalam Bahasa Indonesia Gacor Mister Jonas 2
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl">
            Struktur evaluasi mengikuti tepat 30 soal dan 7 kelompok stimulus terpadu. Pilih Mode Latihan untuk belajar bertahap bersama pembahasan lengkap, atau Mode Try Out untuk simulasi waktu resmi {minutesLabel}.
          </p>
        </div>

        <div className="flex items-center gap-6 shrink-0 text-sm">
          <div>
            <div className="text-xs text-slate-400">Progres Latihan</div>
            <div className="text-xl font-bold font-mono tabular-nums text-cyan-300">
              {answeredPracticeCount}/{TOTAL_QUESTIONS}
            </div>
          </div>
          <div className="h-9 w-px bg-slate-800" />
          <div>
            <div className="text-xs text-slate-400">Skor IRT Terbaik</div>
            <div className="text-xl font-bold font-mono tabular-nums text-amber-300">
              {bestScore ?? '—'}
            </div>
          </div>
        </div>
      </section>

      {/* Primary Mode Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
        <div className="neon-wave-box">
          <div className="neon-wave-inner p-6 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-cyan-300 font-semibold text-sm">
                  <BookOpen className="w-5 h-5" />
                  Mode Latihan
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-400">
                  Tanpa batas waktu
                </span>
              </div>

              <h2 className="text-xl font-bold text-white">
                Belajar Bertahap per Stimulus Bersama
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Kerjakan soal santai per kelompok teks, dengarkan narasi suara dwibahasa, cek jawaban benar atau salah langsung, dan buka Pembahasan Formal maupun Cara Cepat kapan saja.
              </p>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span>Progres jawaban tersimpan</span>
                  <span className="font-mono tabular-nums font-semibold text-cyan-200">
                    {practicePercent}%
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300"
                    style={{ width: `${practicePercent}%` }}
                  />
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => onStartPracticeAt(state.practiceGroupIndex)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm transition-all cursor-pointer"
              >
                {answeredPracticeCount > 0 ? 'LANJUTKAN LATIHAN' : 'MULAI MODE LATIHAN'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="neon-wave-box-gold">
          <div className="neon-wave-inner p-6 flex flex-col justify-between h-full">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-amber-300 font-semibold text-sm">
                  <Timer className="w-5 h-5" />
                  Mode Try Out SNBT 2027
                </div>
                <span className="text-xs font-mono tabular-nums text-slate-400">
                  {minutesLabel} · IRT 2PL
                </span>
              </div>

              <h2 className="text-xl font-bold text-white">
                Simulasi Ujian Penuh dengan Penilaian IRT
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Uji ketahanan waktu pada seluruh 30 soal sesuai urutan sumber. Kunci jawaban dan pembahasan disembunyikan selama ujian, dilengkapi penanda tinjauan ulang dan estimasi skor 200–800.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300 pt-1">
                <span>Riwayat ujian: <strong className="font-mono tabular-nums text-amber-200">{history.length}x</strong></span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span>
                  Status:{' '}
                  <strong className="text-slate-100">
                    {state.tryoutInProgress
                      ? `Sedang berlangsung (${answeredTryoutCount}/${TOTAL_QUESTIONS})`
                      : state.tryoutCompleted
                        ? 'Selesai dievaluasi'
                        : 'Siap dimulai'}
                  </strong>
                </span>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row gap-3">
              {state.tryoutInProgress ? (
                <button
                  type="button"
                  onClick={onResumeTryOut}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  LANJUTKAN TRY OUT
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onStartTryOut}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  MULAI TRY OUT
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              {latestResult && (
                <button
                  type="button"
                  onClick={onViewLastResults}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600/60 text-slate-100 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BarChart3 className="w-4 h-4" />
                  Hasil Terakhir
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stimulus Groups Index */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-white">
              Daftar 7 Kelompok Stimulus (30 Soal)
            </h2>
            <p className="text-xs text-slate-400">
              Setiap kelompok menampilkan satu stimulus utuh bersama seluruh soal terkait dalam satu slide.
            </p>
          </div>
          <span className="text-xs text-slate-400">
            Klik kelompok untuk membuka di Mode Latihan
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STIMULUS_GROUPS.map((group, idx) => {
            const doneCount = group.questionNumbers.filter((n) => Boolean(state.practiceAnswers[n])).length;
            const totalInGroup = group.questionNumbers.length;
            const isComplete = doneCount === totalInGroup;
            const rangeText = `${group.questionNumbers[0]}–${group.questionNumbers[group.questionNumbers.length - 1]}`;

            return (
              <button
                key={group.id}
                type="button"
                onClick={() => onStartPracticeAt(idx)}
                className="text-left rounded-xl bg-[#0B152C] hover:bg-[#101E3D] border border-slate-700/70 hover:border-cyan-400/55 p-4 transition-all cursor-pointer flex flex-col justify-between gap-3 group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-cyan-300">
                      {group.label} · Soal {rangeText}
                    </span>
                    <span className="text-slate-400 font-mono tabular-nums">
                      {doneCount}/{totalInGroup}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-cyan-100 transition-colors leading-snug">
                    {group.shortTitle}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {group.domain}
                    {group.stimulusType === 'text_and_graph' ? ' · Teks & Grafik' : ' · Teks Bacaan'}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs">
                  <span className={isComplete ? 'inline-flex items-center gap-1 text-emerald-300 font-medium' : 'text-slate-400'}>
                    {isComplete ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Selesai
                      </>
                    ) : doneCount > 0 ? (
                      'Sedang dipelajari'
                    ) : (
                      'Belum dikerjakan'
                    )}
                  </span>
                  <span className="text-cyan-300 font-semibold group-hover:translate-x-0.5 transition-transform">
                    Buka →
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Score Progression Chart if Try Out history exists */}
      {history.length > 0 && (
        <section className="rounded-2xl bg-[#0B152C] border border-slate-700/70 p-6 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-amber-300" />
              <h2 className="text-base font-bold text-white">
                Grafik Perkembangan Skor Try Out (IRT 200–800)
              </h2>
            </div>
            <button
              type="button"
              onClick={onViewLastResults}
              className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 cursor-pointer whitespace-nowrap"
            >
              Lihat Detail Evaluasi →
            </button>
          </div>
          <HistoryMiniChart scores={history.map((h) => h.irtScore)} labels={history.map((_, i) => `TO ${i + 1}`)} />
        </section>
      )}

      {history.length === 0 && (
        <section className="rounded-xl bg-[#0A1328]/75 border border-slate-800 p-5 flex items-center gap-3 text-sm text-slate-300">
          <LineChart className="w-5 h-5 text-cyan-400 shrink-0" />
          <span>
            Grafik perkembangan skor IRT akan muncul secara otomatis di sini setelah kamu menyelesaikan Try Out SNBT 2027 pertamamu.
          </span>
        </section>
      )}
    </main>
  );
}

export function HistoryMiniChart({ scores, labels }: { scores: number[]; labels: string[] }) {
  const width = 680;
  const height = 190;
  const padL = 48;
  const padR = 24;
  const padT = 20;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const yMin = 200;
  const yMax = 800;
  const yScale = (val: number) => padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;
  const xScale = (idx: number) =>
    scores.length === 1 ? padL + plotW / 2 : padL + (idx / (scores.length - 1)) * plotW;

  const polyline = scores.map((s, i) => `${xScale(i)},${yScale(s)}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" role="img" aria-label="Grafik perkembangan skor IRT">
      {[200, 400, 600, 800].map((tick) => (
        <g key={tick}>
          <line
            x1={padL}
            y1={yScale(tick)}
            x2={width - padR}
            y2={yScale(tick)}
            stroke="rgba(148,163,184,0.16)"
            strokeDasharray="4 4"
          />
          <text
            x={padL - 8}
            y={yScale(tick) + 4}
            textAnchor="end"
            fill="#94A3B8"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            {tick}
          </text>
        </g>
      ))}
      {scores.length > 1 && (
        <polyline
          fill="none"
          stroke="#38BDF8"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyline}
        />
      )}
      {scores.map((s, i) => (
        <g key={`${labels[i]}-${i}`}>
          <circle cx={xScale(i)} cy={yScale(s)} r="5.5" fill="#FBBF24" stroke="#060D1F" strokeWidth="2" />
          <text
            x={xScale(i)}
            y={yScale(s) - 12}
            textAnchor="middle"
            fill="#FDE68A"
            fontSize="11"
            fontWeight="600"
            fontFamily="IBM Plex Mono, monospace"
          >
            {s}
          </text>
          <text
            x={xScale(i)}
            y={height - 10}
            textAnchor="middle"
            fill="#CBD5E1"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {labels[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}
