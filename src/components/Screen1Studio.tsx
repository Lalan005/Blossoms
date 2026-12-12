import React, { useState } from 'react';
import { ArrowLeft, ChevronDown, Play } from 'lucide-react';
import { DIFFICULTIES, THEMES } from '../data/challenges';
import { ActiveChallengeState, DifficultyLevel, ThemeCategory } from '../types';
import { formatDuration } from '../utils/share';
import { ConstraintWheel } from './ConstraintWheel';

interface Screen1StudioProps {
  selectedTheme: ThemeCategory;
  selectedDifficulty: DifficultyLevel | null;
  onSelectTheme: (theme: ThemeCategory) => void;
  onSelectDifficulty: (difficulty: DifficultyLevel | null) => void;
  wheelRotation: number;
  isSpinning: boolean;
  isLoadingPrompt: boolean;
  onSpin: () => void;
  onCancelLoading: () => void;
  activeChallenge: ActiveChallengeState | null;
  onResumeChallenge: () => void;
}

export const Screen1Studio: React.FC<Screen1StudioProps> = ({
  selectedTheme,
  selectedDifficulty,
  onSelectTheme,
  onSelectDifficulty,
  wheelRotation,
  isSpinning,
  isLoadingPrompt,
  onSpin,
  onCancelLoading,
  activeChallenge,
  onResumeChallenge,
}) => {
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  const currentThemeObj = THEMES.find((t) => t.id === selectedTheme) ?? THEMES[0];
  const busy = isSpinning || isLoadingPrompt;

  // Dedicated Loading State view matching "Generate prompt · Loading" Figma screen
  if (isLoadingPrompt) {
    return (
      <div className="relative flex-1 flex flex-col min-h-0">
        <header className="shrink-0 relative flex items-center justify-center px-4 h-[56px] border-b border-[#E3DDD0]">
          <button
            type="button"
            onClick={onCancelLoading}
            className="absolute left-4 min-h-[34px] px-3 py-1 rounded-xl bg-white border border-[#E5E0D5] flex items-center gap-1 text-xs font-medium text-[#1D4339] hover:border-[#BA3B6B]/40 transition-all active:scale-95 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
          <span className="font-display italic font-bold text-[22px] text-[#1D4339] leading-none">
            Blossoms
          </span>
        </header>

        <div className="flex-1 flex flex-col px-5 pt-4 pb-6">
          <h2 className="font-display text-[22px] font-bold tracking-tight text-[#1D4339] leading-tight">
            Make room to create
          </h2>

          <div
            role="status"
            aria-live="polite"
            className="mt-7 rounded-2xl bg-white border border-[#E5E0D5] px-6 py-11 flex flex-col items-center text-center shadow-[0_2px_10px_rgba(29,67,57,0.03)]"
          >
            {/* Berry-magenta arc spinner on soft blush ring track */}
            <svg
              viewBox="0 0 48 48"
              className="h-12 w-12 animate-spin"
              aria-hidden="true"
            >
              <circle
                cx="24"
                cy="24"
                r="19"
                fill="none"
                stroke="#F8E3EC"
                strokeWidth="4"
              />
              <path
                d="M24 5 A19 19 0 0 1 43 24"
                fill="none"
                stroke="#BA3B6B"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>

            <h3 className="mt-6 font-display text-[17px] font-bold text-[#1D4339]">
              Generating your prompt...
            </h3>
            <p className="mt-2 text-[12.5px] leading-relaxed text-[#6E7771] max-w-[230px]">
              Picking a subject, palette, and time limit for your next study.
            </p>

            <span className="mt-5 inline-flex items-center rounded-full bg-[#DCECE4] px-4 py-1 text-[11.5px] font-medium text-[#1D4339]">
              {currentThemeObj.label}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex-1 flex flex-col min-h-0 overflow-y-auto no-scrollbar">
      {/* Centered Blossoms Header + Divider */}
      <header className="shrink-0 px-5 pt-4 pb-2.5 border-b border-[#E3DDD0] flex items-center justify-center">
        <h1 className="font-display italic font-bold text-[22px] tracking-tight text-[#1D4339] leading-none">
          Blossoms
        </h1>
      </header>

      <div className="flex-1 flex flex-col px-5 pt-4 pb-3">
        {/* Main Serif Headline */}
        <h2 className="font-display text-[22px] font-bold tracking-tight text-[#1D4339] leading-tight">
          Make room to create
        </h2>

        {/* Active Session Quick Resume (if timer running/paused) */}
        {activeChallenge && activeChallenge.accepted && (
          <button
            type="button"
            onClick={onResumeChallenge}
            disabled={busy}
            className="mt-2.5 w-full flex items-center justify-between rounded-xl bg-[#DCECE4] border border-[#C6DDD1] px-3.5 py-2 text-left transition-all duration-150 hover:bg-[#D0E4DA] active:scale-[0.98] cursor-pointer disabled:opacity-50"
          >
            <div className="min-w-0 pr-2">
              <div className="text-[11px] font-semibold text-[#226A5C]">
                Resume active study
              </div>
              <div className="text-xs font-medium text-[#1D4339] truncate">
                {activeChallenge.prompt.subject.title}
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0 rounded-full bg-[#226A5C] px-2.5 py-1 font-mono-tabular text-[11px] font-semibold text-white">
              <Play className="h-3 w-3 fill-current" />
              <span>{formatDuration(activeChallenge.remainingSeconds)}</span>
            </div>
          </button>
        )}

        {/* Theme · tap to switch */}
        <section className="mt-3">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11.5px] font-medium text-[#6E7771]">
              Theme · tap to switch
            </span>
            {selectedDifficulty && (
              <span className="text-[11px] font-medium text-[#226A5C]">
                {selectedDifficulty}
              </span>
            )}
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            className="w-full min-h-[44px] rounded-xl bg-white border border-[#E5E0D5] hover:border-[#BA3B6B]/40 px-3.5 py-2.5 flex items-center justify-between text-left transition-all duration-150 active:scale-[0.99] cursor-pointer disabled:opacity-60"
          >
            <span className="text-[13.5px] font-medium text-[#1D4339]">
              {currentThemeObj.label}
            </span>
            <ChevronDown
              className={`h-4 w-4 text-[#6E7771] transition-transform duration-200 ${
                drawerOpen ? 'rotate-180 text-[#BA3B6B]' : ''
              }`}
            />
          </button>

          {/* Expandable Theme & Optional Difficulty Drawer */}
          {drawerOpen && (
            <div className="mt-2 rounded-2xl bg-white border border-[#E5E0D5] p-3 space-y-2.5 shadow-sm">
              <div className="grid grid-cols-2 gap-1.5">
                {THEMES.map((item) => {
                  const active = selectedTheme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      disabled={busy}
                      onClick={() => onSelectTheme(item.id)}
                      className={`min-h-[38px] rounded-xl px-2.5 py-1.5 text-left border transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                        active
                          ? 'bg-[#DCECE4] border-[#226A5C]/40 text-[#1D4339]'
                          : 'bg-[#FAF6EE] border-[#E5E0D5] text-[#4E5650] hover:border-[#BA3B6B]/30'
                      }`}
                    >
                      <div className="text-xs font-semibold">{item.id}</div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-1.5 border-t border-[#E5E0D5]">
                <div className="text-[11px] font-medium text-[#6E7771] mb-1.5">
                  Difficulty (optional)
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {DIFFICULTIES.map((diff) => {
                    const active = selectedDifficulty === diff.id;
                    return (
                      <button
                        key={diff.id}
                        type="button"
                        disabled={busy}
                        onClick={() => onSelectDifficulty(active ? null : diff.id)}
                        className={`min-h-[34px] rounded-lg px-2 py-1 text-[11.5px] font-medium transition-all duration-150 active:scale-[0.97] cursor-pointer ${
                          active
                            ? 'bg-[#BA3B6B] text-white font-semibold'
                            : 'bg-[#FAF6EE] text-[#4E5650] border border-[#E5E0D5] hover:text-[#1D4339]'
                        }`}
                      >
                        {diff.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Botanical Constraint Wheel */}
        <div className="flex-1 flex flex-col items-center justify-center py-3">
          <ConstraintWheel
            rotation={wheelRotation}
            isSpinning={isSpinning}
            hasJustLanded={false}
            onPressWheel={onSpin}
          />
        </div>

        {/* White Info Card */}
        <div className="mb-3 rounded-2xl bg-white border border-[#E5E0D5] px-4 py-4">
          <h3 className="font-display text-[15px] font-bold text-[#1D4339]">
            Your next idea starts here
          </h3>
          <p className="mt-1 text-[12.5px] text-[#6E7771]">
            Spin the Wheel, then let inspiration bloom.
          </p>
        </div>

        {/* Primary Berry CTA */}
        <button
          type="button"
          onClick={onSpin}
          disabled={busy}
          className="w-full min-h-[48px] rounded-xl bg-[#BA3B6B] px-5 py-3 text-[14.5px] font-semibold text-white shadow-sm flex items-center justify-center gap-2 transition-all duration-150 hover:bg-[#A6305D] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          <span>{isSpinning ? 'Spinning wheel...' : 'Generate prompt'}</span>
        </button>

        <p className="mt-2.5 text-center text-[11.5px] text-[#6E7771]">
          A little practice. A little growth.
        </p>
      </div>
    </div>
  );
};
