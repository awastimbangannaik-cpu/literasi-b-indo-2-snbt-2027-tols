import { useCallback, useEffect, useState } from 'react';
import { AppFooter, AppHeader, ConfirmModal } from './components/AppShell';
import { CoverPage } from './components/CoverPage';
import { DashboardPage } from './components/DashboardPage';
import { ExplanationPage } from './components/ExplanationPage';
import { ResultsPage } from './components/ResultsPage';
import { WorkspacePage } from './components/WorkspacePage';
import {
  getQuestionByNumber,
  QUESTIONS,
  STIMULUS_GROUPS,
  TOTAL_QUESTIONS,
  TOTAL_TRYOUT_SECONDS,
  VIEW_MOTIVATIONS,
} from './data/questions';
import { AppView, OptionKey, PersistedState } from './types';
import { evaluateTryOut } from './utils/irt';
import { narrator } from './utils/narrator';
import {
  clearPersistedState,
  loadPersistedState,
  savePersistedState,
} from './utils/storage';

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadPersistedState());
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'dashboard';
      }
    }
    return 'cover';
  });
  const [explanationQuestionNumber, setExplanationQuestionNumber] = useState<number>(1);
  const [explanationReturnView, setExplanationReturnView] = useState<'practice' | 'results'>('practice');
  const [resetModalOpen, setResetModalOpen] = useState(false);
  const [finishModalOpen, setFinishModalOpen] = useState(false);

  // Persist state on every update.
  useEffect(() => {
    savePersistedState(state);
  }, [state]);

  // Stop narration when switching pages.
  useEffect(() => {
    narrator.stop();
  }, [view]);

  const finishTryOut = useCallback(() => {
    setFinishModalOpen(false);
    setState((prev) => {
      const used = TOTAL_TRYOUT_SECONDS - prev.tryoutRemainingSeconds;
      const result = evaluateTryOut(
        QUESTIONS,
        prev.tryoutAnswers,
        used,
        TOTAL_TRYOUT_SECONDS,
      );
      return {
        ...prev,
        tryoutInProgress: false,
        tryoutCompleted: true,
        tryoutHistory: [...prev.tryoutHistory, result],
        lastTryoutResultId: result.id,
      };
    });
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Countdown timer for active Try Out session.
  useEffect(() => {
    if (view !== 'tryout' || !state.tryoutInProgress) return;
    const interval = window.setInterval(() => {
      setState((prev) => {
        if (!prev.tryoutInProgress) return prev;
        if (prev.tryoutRemainingSeconds <= 1) {
          return { ...prev, tryoutRemainingSeconds: 0 };
        }
        return { ...prev, tryoutRemainingSeconds: prev.tryoutRemainingSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [view, state.tryoutInProgress]);

  // Auto-submit when timer hits zero.
  useEffect(() => {
    if (view === 'tryout' && state.tryoutInProgress && state.tryoutRemainingSeconds === 0) {
      finishTryOut();
    }
  }, [view, state.tryoutInProgress, state.tryoutRemainingSeconds, finishTryOut]);

  const handleStartPractice = (groupIdx: number = state.practiceGroupIndex) => {
    setState((prev) => ({
      ...prev,
      practiceGroupIndex: Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, groupIdx)),
    }));
    setView('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartFreshTryOut = () => {
    setState((prev) => ({
      ...prev,
      tryoutAnswers: {},
      tryoutFlags: {},
      tryoutGroupIndex: 0,
      tryoutRemainingSeconds: TOTAL_TRYOUT_SECONDS,
      tryoutInProgress: true,
      tryoutCompleted: false,
    }));
    setView('tryout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResumeTryOut = () => {
    setView('tryout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectOption = (questionNumber: number, option: OptionKey) => {
    if (view === 'tryout') {
      setState((prev) => ({
        ...prev,
        tryoutAnswers: { ...prev.tryoutAnswers, [questionNumber]: option },
      }));
    } else {
      setState((prev) => ({
        ...prev,
        practiceAnswers: { ...prev.practiceAnswers, [questionNumber]: option },
        practiceRevealed: { ...prev.practiceRevealed, [questionNumber]: true },
      }));
    }
  };

  const handleToggleFlag = (questionNumber: number) => {
    setState((prev) => ({
      ...prev,
      tryoutFlags: {
        ...prev.tryoutFlags,
        [questionNumber]: !prev.tryoutFlags[questionNumber],
      },
    }));
  };

  const handleRetryQuestion = (questionNumber: number) => {
    setState((prev) => {
      const nextAnswers = { ...prev.practiceAnswers };
      const nextRevealed = { ...prev.practiceRevealed };
      delete nextAnswers[questionNumber];
      delete nextRevealed[questionNumber];
      return {
        ...prev,
        practiceAnswers: nextAnswers,
        practiceRevealed: nextRevealed,
      };
    });
  };

  const handleOpenExplanation = (questionNumber: number, returnTo: 'practice' | 'results' = 'practice') => {
    setExplanationQuestionNumber(questionNumber);
    setExplanationReturnView(returnTo);
    setView('explanation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleConfirmReset = () => {
    narrator.stop();
    const fresh = clearPersistedState();
    setState(fresh);
    setResetModalOpen(false);
    setFinishModalOpen(false);
    setView('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeGroupIndex = view === 'tryout' ? state.tryoutGroupIndex : state.practiceGroupIndex;
  const activeGroup = STIMULUS_GROUPS[activeGroupIndex] ?? STIMULUS_GROUPS[0];
  const latestResult =
    state.tryoutHistory.find((r) => r.id === state.lastTryoutResultId) ??
    state.tryoutHistory[state.tryoutHistory.length - 1] ??
    null;

  const answeredPracticeCount = Object.values(state.practiceAnswers).filter(Boolean).length;
  const answeredTryOutCount = Object.values(state.tryoutAnswers).filter(Boolean).length;

  const activeMotivation = (() => {
    if (view === 'cover') return VIEW_MOTIVATIONS.cover;
    if (view === 'dashboard') return VIEW_MOTIVATIONS.dashboard;
    if (view === 'results') return VIEW_MOTIVATIONS.results;
    if (view === 'explanation') {
      return getQuestionByNumber(explanationQuestionNumber)?.motivation ?? VIEW_MOTIVATIONS.dashboard;
    }
    return activeGroup.motivation;
  })();

  const positionLabel = (() => {
    if (view === 'practice' || view === 'tryout') {
      const start = activeGroup.questionNumbers[0];
      const end = activeGroup.questionNumbers[activeGroup.questionNumbers.length - 1];
      return `${activeGroup.label} · Soal ${start}–${end}`;
    }
    if (view === 'explanation') {
      return `Pembahasan ${explanationQuestionNumber}/${TOTAL_QUESTIONS}`;
    }
    return undefined;
  })();

  if (view === 'cover') {
    return (
      <CoverPage
        onStartPractice={() => handleStartPractice()}
        onStartTryOut={() => (state.tryoutInProgress ? handleResumeTryOut() : handleStartFreshTryOut())}
        onOpenDashboard={() => setView('dashboard')}
        answeredPracticeCount={answeredPracticeCount}
        hasTryOutHistory={state.tryoutHistory.length > 0}
      />
    );
  }

  const explanationQuestion = getQuestionByNumber(explanationQuestionNumber) ?? QUESTIONS[0];
  const explanationSelectedOption =
    explanationReturnView === 'results' && latestResult
      ? latestResult.answers[explanationQuestion.number]
      : state.practiceAnswers[explanationQuestion.number];

  return (
    <div className="min-h-screen bg-premium-grid flex flex-col">
      <AppHeader
        onGoHome={() => setView('cover')}
        onGoDashboard={() => setView('dashboard')}
        onOpenReset={() => setResetModalOpen(true)}
        showDashboardLink={view !== 'dashboard'}
        positionLabel={positionLabel}
      />

      <div className="flex-1">
        {view === 'dashboard' && (
          <DashboardPage
            state={state}
            onStartPracticeAt={(idx) => handleStartPractice(idx)}
            onStartTryOut={handleStartFreshTryOut}
            onResumeTryOut={handleResumeTryOut}
            onViewLastResults={() => setView('results')}
          />
        )}

        {(view === 'practice' || view === 'tryout') && (
          <WorkspacePage
            mode={view}
            groupIndex={activeGroupIndex}
            answers={view === 'tryout' ? state.tryoutAnswers : state.practiceAnswers}
            revealedMap={state.practiceRevealed}
            flagsMap={state.tryoutFlags}
            remainingSeconds={state.tryoutRemainingSeconds}
            onSelectOption={handleSelectOption}
            onToggleFlag={handleToggleFlag}
            onRetryQuestion={handleRetryQuestion}
            onOpenExplanation={(qNum) => handleOpenExplanation(qNum, 'practice')}
            onChangeGroup={(nextIdx, scrollToQ) => {
              setState((prev) =>
                view === 'tryout'
                  ? { ...prev, tryoutGroupIndex: nextIdx }
                  : { ...prev, practiceGroupIndex: nextIdx },
              );
              if (!scrollToQ) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            onRequestFinishTryOut={() => setFinishModalOpen(true)}
          />
        )}

        {view === 'explanation' && (
          <ExplanationPage
            question={explanationQuestion}
            selectedOption={explanationSelectedOption}
            onBack={() => setView(explanationReturnView)}
            backLabel={
              explanationReturnView === 'results' ? 'Kembali ke Hasil Try Out' : 'Kembali ke Soal'
            }
            onNavigateQuestion={(nextNum) => {
              const targetIdx = STIMULUS_GROUPS.findIndex((g) =>
                g.questionNumbers.includes(nextNum),
              );
              if (targetIdx >= 0 && explanationReturnView === 'practice') {
                setState((prev) => ({ ...prev, practiceGroupIndex: targetIdx }));
              }
              setExplanationQuestionNumber(nextNum);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {view === 'results' && latestResult && (
          <ResultsPage
            result={latestResult}
            history={state.tryoutHistory}
            onReviewExplanations={() => handleOpenExplanation(1, 'results')}
            onRetryTryOut={handleStartFreshTryOut}
            onGoDashboard={() => setView('dashboard')}
          />
        )}
      </div>

      <AppFooter
        motivation={activeMotivation}
        slideLabel={
          view === 'practice' || view === 'tryout'
            ? `${activeGroup.label} (${activeGroupIndex + 1}/${STIMULUS_GROUPS.length})`
            : view === 'explanation'
              ? `Pembahasan Soal ${explanationQuestion.number}`
              : undefined
        }
      />

      {/* Exact required Reset Progress Confirmation Modal */}
      <ConfirmModal
        open={resetModalOpen}
        title="Konfirmasi Reset Progres"
        message="Apakah Anda yakin ingin menghapus seluruh progres latihan dan memulai kembali dari awal?"
        cancelLabel="BATAL"
        confirmLabel="YA, RESET SEKARANG"
        tone="danger"
        onCancel={() => setResetModalOpen(false)}
        onConfirm={handleConfirmReset}
      />

      {/* Confirm Finish Try Out Modal */}
      <ConfirmModal
        open={finishModalOpen}
        title="Selesaikan Try Out SNBT 2027?"
        message={`Kamu telah menjawab ${answeredTryOutCount} dari ${TOTAL_QUESTIONS} soal. ${
          TOTAL_QUESTIONS - answeredTryOutCount > 0
            ? `Masih ada ${TOTAL_QUESTIONS - answeredTryOutCount} soal yang belum terjawab.`
            : 'Seluruh soal sudah terjawab.'
        } Setelah selesai, skor IRT 200–800 akan dihitung dan pembahasan dibuka.`}
        cancelLabel="KEMBALI KE UJIAN"
        confirmLabel="YA, SELESAI TRY OUT"
        tone="primary"
        onCancel={() => setFinishModalOpen(false)}
        onConfirm={finishTryOut}
      />
    </div>
  );
}
