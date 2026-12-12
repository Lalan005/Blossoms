import React from 'react';
import { ArrowLeft, Eye, RefreshCw } from 'lucide-react';
import { ChallengePrompt } from '../types';

interface Screen2PromptProps {
  prompt: ChallengePrompt;
  onBack: () => void;
  onRerollSubject: () => void;
  onRerollPalette: () => void;
  onRerollTool: () => void;
  onRerollAll: () => void;
  onInspectPalette: () => void;
  onAcceptChallenge: () => void;
}

export const Screen2Prompt: React.FC<Screen2PromptProps> = ({
  prompt,
  onBack,
  onRerollSubject,
  onRerollPalette,
  onRerollTool,
  onRerollAll,
  onInspectPalette,
  onAcceptChallenge,
}) => {
  return (
    <div className="flex-1 flex flex-col min-h-0">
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

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-3 space-y-3">
        <p className="font-display text-[15px] font-bold text-[#1D4339]">
          A fresh challenge, just for you
        </p>

        {/* Main White Result Card */}
        <div className="rounded-2xl bg-white border border-[#E5E0D5] p-4 space-y-3.5">
          {/* Subject Title + Reroll */}
          <div className="relative text-center px-6">
            <h2 className="font-display text-[17px] font-bold text-[#1D4339] leading-snug">
              {prompt.subject.title}
            </h2>
            <button
              type="button"
              onClick={onRerollSubject}
              title="Reroll subject"
              aria-label="Reroll subject"
              className="absolute right-0 top-0 p-1.5 rounded-lg text-[#6E7771] hover:text-[#BA3B6B] hover:bg-[#FAF6EE] transition-colors active:scale-90 cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Centered Stacked Soft Sage Pills matching Figma */}
          <div className="flex flex-col items-center gap-1.5">
            <span className="inline-flex items-center justify-center min-w-[116px] rounded-full bg-[#DCECE4] px-4 py-1 text-xs font-medium text-[#1D4339]">
              {prompt.theme}
            </span>
            <button
              type="button"
              onClick={onRerollTool}
              title="Click to reroll tool style"
              className="inline-flex items-center justify-center gap-1.5 min-w-[116px] rounded-full bg-[#DCECE4] hover:bg-[#CEE3D8] px-4 py-1 text-xs font-medium text-[#1D4339] transition-colors active:scale-95 cursor-pointer"
            >
              <span>{prompt.tool.name}</span>
              <RefreshCw className="h-2.5 w-2.5 opacity-60" />
            </button>
            <button
              type="button"
              onClick={onRerollPalette}
              title="Click to reroll palette"
              className="inline-flex items-center justify-center gap-1.5 min-w-[116px] rounded-full bg-[#DCECE4] hover:bg-[#CEE3D8] px-4 py-1 text-xs font-medium text-[#1D4339] transition-colors active:scale-95 cursor-pointer"
            >
              <span>{prompt.palette.name}</span>
              <RefreshCw className="h-2.5 w-2.5 opacity-60" />
            </button>
          </div>

          {/* Prompt Description + Tool Rule */}
          <div className="text-[12.5px] leading-relaxed text-[#5C665F]">
            <p>{prompt.subject.description}</p>
            <p className="mt-1 text-[11.5px] text-[#7A847D]">{prompt.tool.rule}</p>
          </div>

          {/* Time limit row */}
          <div className="flex items-center justify-between pt-0.5">
            <span className="text-[12.5px] font-medium text-[#5C665F]">Time limit</span>
            <span className="rounded-full bg-[#DCECE4] px-5 py-1 font-mono-tabular text-xs font-medium text-[#1D4339]">
              10:00
            </span>
          </div>

          {/* Color palette sub-box */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[12.5px] font-medium text-[#5C665F]">Color palette</span>
              <button
                type="button"
                onClick={onInspectPalette}
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#BA3B6B] hover:underline cursor-pointer"
              >
                <Eye className="h-3 w-3" />
                <span>Inspect Palette</span>
              </button>
            </div>

            <div className="rounded-xl border border-[#E5E0D5] p-2.5 grid grid-cols-4 gap-2">
              {prompt.palette.colors.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  onClick={onInspectPalette}
                  className="flex flex-col items-center gap-1 group cursor-pointer active:scale-95 transition-transform"
                >
                  <span
                    className="h-6 w-6 rounded-md border border-black/10 shadow-xs"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-[11px] font-medium text-[#4E5650] group-hover:text-[#1D4339]">
                    {swatch.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={onAcceptChallenge}
            className="w-full min-h-[48px] rounded-xl bg-[#BA3B6B] px-5 py-3 text-[14.5px] font-semibold text-white shadow-sm flex items-center justify-center transition-all duration-150 hover:bg-[#A6305D] active:scale-[0.98] cursor-pointer"
          >
            Accept challenge
          </button>

          <button
            type="button"
            onClick={onRerollAll}
            className="w-full min-h-[46px] rounded-xl bg-white border border-[#BA3B6B] px-5 py-2.5 text-[14px] font-semibold text-[#BA3B6B] flex items-center justify-center transition-all duration-150 hover:bg-[#FDF4F7] active:scale-[0.98] cursor-pointer"
          >
            Reroll prompt
          </button>
        </div>
      </div>
    </div>
  );
};
