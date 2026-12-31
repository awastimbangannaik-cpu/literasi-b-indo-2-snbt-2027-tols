import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { narrator, NarratorStatus } from '../utils/narrator';

interface NarratorBarProps {
  sourceId: string;
  text: string;
  label?: string;
  compact?: boolean;
}

export function NarratorBar({
  sourceId,
  text,
  label = 'Narator Suara',
  compact = false,
}: NarratorBarProps) {
  const [snap, setSnap] = useState<{ status: NarratorStatus; activeSourceId: string | null }>(() =>
    narrator.getSnapshot(),
  );

  useEffect(() => {
    return narrator.subscribe(() => {
      setSnap(narrator.getSnapshot());
    });
  }, []);

  const isActive = snap.activeSourceId === sourceId;
  const isPlaying = isActive && snap.status === 'playing';
  const isPaused = isActive && snap.status === 'paused';
  const isUnsupported = snap.status === 'unsupported';

  if (isUnsupported) {
    return (
      <div className="inline-flex items-center gap-2 text-xs text-amber-300/90">
        <Volume2 className="w-3.5 h-3.5 shrink-0" />
        <span>Fitur narator suara tidak tersedia di peramban ini. Aplikasi tetap berjalan normal.</span>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${compact ? '' : 'pt-1'}`}>
      {!compact && (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 mr-1">
          <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
          {label}
        </span>
      )}

      {!isPlaying && !isPaused && (
        <button
          type="button"
          onClick={() => narrator.play(sourceId, text)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/35 text-xs font-semibold text-cyan-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label={`Putar narasi ${label}`}
        >
          <Play className="w-3.5 h-3.5" />
          PUTAR NARASI
        </button>
      )}

      {isPlaying && (
        <button
          type="button"
          onClick={() => narrator.pause()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/45 text-xs font-semibold text-amber-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label={`Jeda narasi ${label}`}
        >
          <Pause className="w-3.5 h-3.5" />
          PAUSE
        </button>
      )}

      {isPaused && (
        <button
          type="button"
          onClick={() => narrator.resume()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/45 text-xs font-semibold text-emerald-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          aria-label={`Lanjutkan narasi ${label}`}
        >
          <Play className="w-3.5 h-3.5" />
          LANJUTKAN
        </button>
      )}

      {(isPlaying || isPaused) && (
        <>
          <button
            type="button"
            onClick={() => narrator.stop()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/35 text-xs font-semibold text-rose-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={`Hentikan narasi ${label}`}
          >
            <Square className="w-3 h-3" />
            BERHENTI
          </button>
          <button
            type="button"
            onClick={() => narrator.play(sourceId, text)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-600/50 text-xs font-semibold text-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={`Ulangi narasi ${label}`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            ULANGI
          </button>
        </>
      )}
    </div>
  );
}
