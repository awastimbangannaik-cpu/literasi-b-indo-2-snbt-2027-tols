import { Home, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { ReactNode, useEffect, useState } from 'react';

interface AppHeaderProps {
  onGoHome: () => void;
  onGoDashboard: () => void;
  onOpenReset: () => void;
  showDashboardLink?: boolean;
  positionLabel?: string;
}

export function AppHeader({
  onGoHome,
  onGoDashboard,
  onOpenReset,
  showDashboardLink = true,
  positionLabel,
}: AppHeaderProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen API may be restricted in certain sandboxed iframes; ignore cleanly.
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-700/60 bg-[#060D1F]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onGoHome}
          className="text-left group cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md"
          aria-label="Kembali ke halaman cover"
        >
          <span className="text-xs sm:text-sm font-bold tracking-wide text-slate-100 group-hover:text-cyan-200 transition-colors">
            <span className="text-amber-300">GACOR MISTER JONAS</span>
            <span className="hidden md:inline text-slate-500 mx-2">|</span>
            <span className="hidden md:inline text-cyan-200">LITERASI BAHASA INDONESIA</span>
            <span className="hidden lg:inline text-slate-500 mx-2">|</span>
            <span className="hidden lg:inline text-slate-200">SNBT 2027</span>
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {positionLabel && (
            <span className="hidden sm:inline font-mono tabular-nums text-xs text-slate-300 mr-1 whitespace-nowrap">
              {positionLabel}
            </span>
          )}

          {showDashboardLink && (
            <button
              type="button"
              onClick={onGoDashboard}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 hover:text-white hover:bg-slate-800/80 border border-slate-700/70 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              aria-label="Buka Dashboard Utama"
            >
              <Home className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-cyan-100 hover:bg-cyan-500/15 border border-cyan-500/35 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk ke mode layar penuh'}
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{isFullscreen ? 'KELUAR' : 'FULLSCREEN'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenReset}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-200 hover:bg-rose-500/15 border border-rose-500/35 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Reset progres latihan dan try out"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">RESET PROGRES</span>
          </button>
        </div>
      </div>
    </header>
  );
}

interface AppFooterProps {
  motivation: string;
  slideLabel?: string;
}

export function AppFooter({ motivation, slideLabel }: AppFooterProps) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050A18]/90 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
        <p className="text-sm font-medium text-cyan-100/90 italic">
          “{motivation}”
        </p>
        <div className="text-xs text-slate-400 whitespace-nowrap shrink-0">
          {slideLabel ? `${slideLabel} · ` : ''}Gacor Mister Jonas 2 · SNBT 2027
        </div>
      </div>
    </footer>
  );
}

interface ConfirmModalProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  tone?: 'danger' | 'primary';
  onConfirm: () => void;
  onCancel: () => void;
  children?: ReactNode;
}

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel = 'BATAL',
  tone = 'primary',
  onConfirm,
  onCancel,
  children,
}: ConfirmModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/78 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-[#0D1832] border border-slate-600/60 shadow-2xl p-6 animate-fade-up">
        <h2 id="modal-title" className="text-lg font-bold text-white">
          {title}
        </h2>
        <p className="mt-2 text-sm text-slate-300 leading-relaxed">{message}</p>
        {children}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 border border-slate-600/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
              tone === 'danger'
                ? 'bg-rose-600 hover:bg-rose-500 text-white'
                : 'bg-cyan-500 hover:bg-cyan-400 text-slate-950'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
