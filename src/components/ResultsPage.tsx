import {
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  Info,
  RotateCcw,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { formatDurationMMSS } from '../data/questions';
import { TryOutResult } from '../types';
import { HistoryMiniChart } from './DashboardPage';

interface ResultsPageProps {
  result: TryOutResult;
  history: TryOutResult[];
  onReviewExplanations: () => void;
  onRetryTryOut: () => void;
  onGoDashboard: () => void;
}

export function ResultsPage({
  result,
  history,
  onReviewExplanations,
  onRetryTryOut,
  onGoDashboard,
}: ResultsPageProps) {
  const scorePercent = Math.round(((result.irtScore - 200) / 600) * 100);

  return (
    <main className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-7 animate-fade-up">
      {/* Header Hero Score Card */}
      <section className="neon-wave-box-gold">
        <div className="neon-wave-inner p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 text-center lg:text-left space-y-2 border-b lg:border-b-0 lg:border-r border-slate-800 pb-6 lg:pb-0 lg:pr-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
              <Award className="w-4 h-4" />
              Estimasi Skor IRT 2PL (Simulasi)
            </div>
            <div className="text-6xl sm:text-7xl font-extrabold font-mono tabular-nums bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 bg-clip-text text-transparent">
              {result.irtScore}
            </div>
            <p className="text-xs text-slate-400 font-mono tabular-nums">
              Rentang 200–800 · θ = {result.theta.toFixed(2)} (±{result.thetaSe.toFixed(2)})
            </p>
            <div className="pt-2">
              <span className="inline-block text-base font-bold text-white">
                Kategori: <span className="text-cyan-300">{result.category}</span>
              </span>
              <p className="mt-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
                {result.categoryDescription}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {/* Score Meter */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono tabular-nums text-slate-400">
                <span>200</span>
                <span>420</span>
                <span>520</span>
                <span>620</span>
                <span>710</span>
                <span>800</span>
              </div>
              <div className="h-3 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-rose-500 via-amber-400 to-cyan-400 transition-all duration-700"
                  style={{ width: `${Math.max(4, Math.min(100, scorePercent))}%` }}
                />
              </div>
            </div>

            {/* Key Summary Counts */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl bg-[#071024] border border-emerald-500/30 p-3.5">
                <div className="text-xs text-emerald-300 font-medium flex items-center gap-1 h-4">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" /> Benar
                </div>
                <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-white">
                  {result.correctCount}
                </div>
              </div>

              <div className="rounded-xl bg-[#071024] border border-rose-500/30 p-3.5">
                <div className="text-xs text-rose-300 font-medium flex items-center gap-1 h-4">
                  <XCircle className="w-3.5 h-3.5 shrink-0" /> Salah
                </div>
                <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-white">
                  {result.wrongCount}
                </div>
              </div>

              <div className="rounded-xl bg-[#071024] border border-slate-700 p-3.5">
                <div className="text-xs text-slate-300 font-medium flex items-center h-4">Kosong</div>
                <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-white">
                  {result.unansweredCount}
                </div>
              </div>

              <div className="rounded-xl bg-[#071024] border border-cyan-500/30 p-3.5">
                <div className="text-xs text-cyan-300 font-medium flex items-center gap-1 h-4">
                  <Target className="w-3.5 h-3.5 shrink-0" /> Akurasi
                </div>
                <div className="mt-1.5 text-2xl font-bold font-mono tabular-nums text-white">
                  {result.accuracyPercent}%
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-slate-300">
              <span>
                Waktu terpakai:{' '}
                <strong className="font-mono tabular-nums text-white">
                  {formatDurationMMSS(result.durationUsedSeconds)}
                </strong>{' '}
                dari {formatDurationMMSS(result.totalDurationSeconds)}
              </span>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={onReviewExplanations}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  Tinjau Pembahasan
                </button>
                <button
                  type="button"
                  onClick={onRetryTryOut}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Ulangi Try Out
                </button>
                <button
                  type="button"
                  onClick={onGoDashboard}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600/60 text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency disclaimer for simulated IRT */}
      <div className="rounded-xl bg-blue-500/8 border border-blue-500/25 px-4 py-3 flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
        <Info className="w-4 h-4 text-cyan-300 shrink-0 mt-0.5" />
        <span>
          <strong className="text-cyan-200">Catatan Transparansi Psikometrik:</strong>{' '}
          Skor ini dihitung secara deterministik menggunakan model Item Response Theory (IRT) 2PL berbasis estimasi kemampuan laten (MAP) dengan parameter kesulitan (<em>b</em>) dan daya pembeda (<em>a</em>) simulasi. Hasil ini ditujukan untuk evaluasi latihan dan bukan merupakan skor resmi UTBK-SNBT.
        </span>
      </div>

      {/* History Chart */}
      <section className="rounded-2xl bg-[#0B152C] border border-slate-700/70 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-amber-300" />
          <h2 className="text-base font-bold text-white">
            Grafik Perkembangan Performa Try Out
          </h2>
        </div>
        <HistoryMiniChart
          scores={history.map((h) => h.irtScore)}
          labels={history.map((_, i) => `TO ${i + 1}`)}
        />
      </section>

      {/* Competency Breakdown + Study Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl bg-[#0B152C] border border-slate-700/70 p-6 space-y-4">
          <h2 className="text-base font-bold text-white">
            Evaluasi Kemampuan per Kompetensi Literasi
          </h2>
          <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-2 custom-scroll">
            {result.competencyBreakdown.map((item) => (
              <div key={item.competency} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="text-slate-200 font-medium leading-snug">
                    {item.competency}
                  </span>
                  <span className="font-mono tabular-nums text-cyan-200 shrink-0">
                    {item.correct}/{item.total} ({item.accuracy}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.accuracy >= 80
                        ? 'bg-emerald-400'
                        : item.accuracy >= 50
                          ? 'bg-amber-400'
                          : 'bg-rose-400'
                    }`}
                    style={{ width: `${item.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl bg-[#0B152C] border border-slate-700/70 p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-300" />
            <h2 className="text-base font-bold text-white">Rekomendasi Belajar</h2>
          </div>
          <ul className="space-y-3 text-sm text-slate-200 leading-relaxed">
            {result.recommendations.map((rec, i) => (
              <li
                key={i}
                className="rounded-xl bg-[#071024] border border-slate-800 p-3.5 text-xs sm:text-sm"
              >
                {rec}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
