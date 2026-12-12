import React, { useState } from 'react';
import { ArrowLeft, Eye, Pause, Play, RotateCcw, X } from 'lucide-react';
import { THEME_REFERENCES } from '../data/challenges';
import { ActiveChallengeState } from '../types';
import { formatDuration } from '../utils/share';
import { BotanicalBloomSvg } from './BotanicalBloomSvg';

interface Screen4WorkspaceProps {
  activeChallenge: ActiveChallengeState;
  onBack: () => void;
  onToggleTimer: () => void;
  onResetTimer: (minutes?: number) => void;
  onInspectPalette: () => void;
  onCopyHex: (hex: string) => void;
  onCompleteAndUpload: () => void;
}

export const Screen4Workspace: React.FC<Screen4WorkspaceProps> = ({
  activeChallenge,
  onBack,
  onToggleTimer,
  onResetTimer,
  onInspectPalette,
  onCopyHex,
  onCompleteAndUpload,
}) => {
  const { prompt, remainingSeconds, isRunning } = activeChallenge;
  const references = THEME_REFERENCES[prompt.theme] ?? THEME_REFERENCES.Botanical;

  const [failedIndices, setFailedIndices] = useState<Record<number, boolean>>({});
  const [expandedRef, setExpandedRef] = useState<string | null>(null);

  return (
    <div className="relative flex-1 flex flex-col min-h-0">
      {/* Header matching Figma */}
      <header className="shrink-0 relative flex items-center justify-center px-4 h-[56px] border-b border-[#E3DDD0]">
        <button
          type="button"
          onClick={onBack}
          className="absolute left-4 min-h-[34px] px-3 py-1 rounded-xl bg-white border border-[#E5E0D5] flex items-center gap-1 text-xs font-medium text-[#1D4339] hover:border-[#BA3B6B]/40 transition-all active:scale-95 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back</span>
        </button>
        <span className="font-display italic font-bold text-[22px] text-[#1D4339] leading-none">
          Blossoms
        </span>
      </header>

      {/* Scrollable Workspace matching Figma Screen 3 */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-3 space-y-3.5">
        <h2 className="font-display text-[21px] font-bold text-[#1D4339] leading-tight">
          Your creative space
        </h2>

        {/* Focus Time Row + Controls */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12.5px] font-medium text-[#5C665F]">Focus time</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTimer}
              className="min-h-[32px] rounded-full bg-[#226A5C] hover:bg-[#1B574B] px-3.5 py-1 flex items-center gap-1.5 text-white font-mono-tabular text-xs font-semibold transition-all active:scale-95 cursor-pointer"
            >
              {isRunning ? (
                <Pause className="h-3 w-3 fill-current" />
              ) : (
                <Play className="h-3 w-3 fill-current" />
              )}
              <span>
                {formatDuration(remainingSeconds)} ·{' '}
                {remainingSeconds === 0 ? 'Done' : isRunning ? 'Active' : 'Paused'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => onResetTimer()}
              title="Reset timer"
              aria-label="Reset timer"
              className="h-[32px] w-[32px] rounded-full bg-white border border-[#E5E0D5] flex items-center justify-center text-[#5C665F] hover:text-[#1D4339] transition-colors active:scale-90 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* References 2x3 Grid with Theme-Matched Images */}
        <section>
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[13px] font-bold text-[#1D4339]">References</h3>
            <div className="flex items-center gap-1">
              {[10, 25].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => onResetTimer(mins)}
                  className={`px-2 py-0.5 rounded-md font-mono-tabular text-[10.5px] font-medium transition-colors cursor-pointer ${
                    Math.round(activeChallenge.totalSeconds / 60) === mins
                      ? 'bg-[#DCECE4] text-[#1D4339]'
                      : 'text-[#6E7771] hover:text-[#1D4339]'
                  }`}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {references.map((url, idx) => {
              const failed = failedIndices[idx];
              return (
                <button
                  key={url}
                  type="button"
                  onClick={() => {
                    if (!failed) setExpandedRef(url);
                  }}
                  aria-label={`Inspect ${prompt.theme} reference ${idx + 1}`}
                  className="group aspect-square rounded-xl bg-[#F4EFE4] border border-[#EAE3D5] hover:border-[#BA3B6B]/50 overflow-hidden flex items-center justify-center transition-all active:scale-95 cursor-pointer"
                >
                  {failed ? (
                    <div className="p-2 w-full h-full flex items-center justify-center">
                      <BotanicalBloomSvg className="w-full h-full" />
                    </div>
                  ) : (
                    <img
                      src={url}
                      alt={`${prompt.theme} study reference ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIndices((prev) => ({ ...prev, [idx]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* Color Palette Row */}
        <section>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[12.5px] font-medium text-[#5C665F]">Color palette</span>
            <button
              type="button"
              onClick={onInspectPalette}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#BA3B6B] hover:underline cursor-pointer"
            >
              <Eye className="h-3 w-3" />
              <span>Inspect</span>
            </button>
          </div>
          <div className="rounded-xl bg-white border border-[#E5E0D5] p-2.5 grid grid-cols-4 gap-2">
            {prompt.palette.colors.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => onCopyHex(swatch.hex)}
                className="flex flex-col items-center gap-1 active:scale-95 transition-transform cursor-pointer"
              >
                <span
                  className="h-6 w-6 rounded-md border border-black/10"
                  style={{ backgroundColor: swatch.hex }}
                />
                <span className="text-[11px] font-medium text-[#4E5650]">
                  {swatch.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Mint-Sage Active Prompt Summary Card */}
        <section className="rounded-xl bg-[#DCECE4] px-3.5 py-3">
          <h4 className="font-display text-[15px] font-bold text-[#1D4339]">
            {prompt.subject.title}
          </h4>
          <p className="mt-0.5 text-[11.5px] font-medium text-[#3C5C51]">
            {prompt.theme} · {prompt.tool.name} · {prompt.palette.name}
          </p>
          <p className="mt-1 text-[11.5px] text-[#4E695F] leading-snug">
            {prompt.subject.description}
          </p>
        </section>

        {/* Complete Challenge CTA */}
        <button
          type="button"
          onClick={onCompleteAndUpload}
          className="w-full min-h-[48px] rounded-xl bg-[#BA3B6B] px-5 py-3 text-[14.5px] font-semibold text-white shadow-sm flex items-center justify-center transition-all duration-150 hover:bg-[#A6305D] active:scale-[0.98] cursor-pointer"
        >
          Complete challenge
        </button>
      </div>

      {/* Tap-to-Zoom Reference Lightbox */}
      {expandedRef && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setExpandedRef(null)}
          className="absolute inset-0 z-40 bg-[#1D4339]/75 backdrop-blur-xs flex items-center justify-center p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full rounded-2xl bg-white p-2.5 shadow-xl border border-[#E5E0D5]"
          >
            <button
              type="button"
              onClick={() => setExpandedRef(null)}
              aria-label="Close reference preview"
              className="absolute top-4 right-4 z-10 h-8 w-8 rounded-full bg-white/90 border border-[#E5E0D5] flex items-center justify-center text-[#1D4339] hover:text-[#BA3B6B] shadow-xs cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={expandedRef}
              alt={`${prompt.theme} reference enlarged`}
              referrerPolicy="no-referrer"
              className="w-full max-h-[420px] rounded-xl object-contain bg-[#FAF6EE]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
