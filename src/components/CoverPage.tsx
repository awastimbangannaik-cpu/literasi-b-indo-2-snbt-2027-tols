import { ArrowRight, BookOpen, LayoutDashboard, Timer } from 'lucide-react';
import { TOTAL_QUESTIONS, TOTAL_TRYOUT_SECONDS } from '../data/questions';
import { CoverIllustration } from './CoverIllustration';

interface CoverPageProps {
  onStartPractice: () => void;
  onStartTryOut: () => void;
  onOpenDashboard: () => void;
  answeredPracticeCount: number;
  hasTryOutHistory: boolean;
}

export function CoverPage({
  onStartPractice,
  onStartTryOut,
  onOpenDashboard,
  answeredPracticeCount,
  hasTryOutHistory,
}: CoverPageProps) {
  const minutesLabel = `${(TOTAL_TRYOUT_SECONDS / 60).toFixed(1).replace('.', ',')} Menit`;

  return (
    <div className="min-h-screen bg-premium-grid flex flex-col justify-between">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4 flex items-center justify-between">
        <div className="text-sm font-bold tracking-wider text-amber-300 whitespace-nowrap">
          GACOR MISTER JONAS
        </div>
        <button
          type="button"
          onClick={onOpenDashboard}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-200 hover:text-cyan-200 transition-colors cursor-pointer whitespace-nowrap"
        >
          <LayoutDashboard className="w-4 h-4" />
          Dashboard Utama
        </button>
      </div>

      <main className="flex-1 flex items-center max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Left: Title, Identity, CTAs */}
          <div className="lg:col-span-6 space-y-6 animate-fade-up">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold tracking-[0.14em] text-cyan-300 uppercase">
                PROGRAM LATIHAN DAN TRY OUT SNBT 2027
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[3.1rem] font-extrabold leading-[1.12] tracking-tight text-white [text-wrap:balance]">
                LITERASI DALAM BAHASA INDONESIA
                <span className="block mt-2 bg-gradient-to-r from-amber-300 via-yellow-200 to-cyan-300 bg-clip-text text-transparent">
                  GACOR MISTER JONAS 2
                </span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Latih ketajaman membaca kritis, inferensi teks, analisis grafik ilmiah, dan penalaran sastra dengan 7 stimulus terpadu, pembahasan formal serta cara cepat, narator suara dwibahasa, dan simulasi skor IRT{' '}
              <span className="whitespace-nowrap">200–800.</span>
            </p>

            <div className="flex flex-wrap lg:flex-nowrap items-center gap-x-2.5 gap-y-1 text-xs font-mono tabular-nums text-slate-300">
              <span className="whitespace-nowrap">{TOTAL_QUESTIONS} Soal PG</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="whitespace-nowrap">7 Stimulus</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="whitespace-nowrap">{minutesLabel}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="whitespace-nowrap">Skor IRT 200–800</span>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                type="button"
                onClick={onStartPractice}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm sm:text-base shadow-[0_10px_28px_rgba(37,99,235,0.42)] transition-all cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-5 h-5" />
                MULAI BELAJAR
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onStartTryOut}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-amber-500/12 hover:bg-amber-500/22 border border-amber-400/65 text-amber-200 font-bold text-sm sm:text-base transition-all cursor-pointer whitespace-nowrap"
              >
                <Timer className="w-5 h-5" />
                MULAI TRY OUT
              </button>
            </div>

            {(answeredPracticeCount > 0 || hasTryOutHistory) && (
              <div className="text-xs text-slate-400 pt-1">
                Progres tersimpan otomatis di peramban ·{' '}
                <span className="font-mono tabular-nums text-cyan-200">
                  {answeredPracticeCount}/{TOTAL_QUESTIONS}
                </span>{' '}
                soal latihan telah dijawab.
              </div>
            )}
          </div>

          {/* Right: Custom SVG Illustration */}
          <div className="lg:col-span-6 animate-fade-up" style={{ animationDelay: '120ms' }}>
            <CoverIllustration />
          </div>
        </div>
      </main>

      <footer className="border-t border-slate-800/80 bg-[#050A18]/80 py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <p className="italic text-cyan-100/85">
            “Baca, pahami, analisis, dan taklukkan SNBT 2027 dengan kepala dingin!”
          </p>
          <span className="whitespace-nowrap">Identitas Resmi · GACOR MISTER JONAS</span>
        </div>
      </footer>
    </div>
  );
}
