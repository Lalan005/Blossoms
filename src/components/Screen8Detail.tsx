import React from 'react';
import { ArrowLeft, Star } from 'lucide-react';
import { CompletedArtwork } from '../types';
import { formatDuration } from '../utils/share';
import { ArtworkVisual } from './ArtworkVisual';

interface Screen8DetailProps {
  artwork: CompletedArtwork;
  onBack: () => void;
  onShareCard: (artwork: CompletedArtwork) => void;
  onCopyHex: (hex: string) => void;
}

export const Screen8Detail: React.FC<Screen8DetailProps> = ({
  artwork,
  onBack,
  onShareCard,
  onCopyHex,
}) => {
  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Header matching Figma Screen 7 */}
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

      {/* Detail Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pt-4 pb-3 space-y-3">
        <div>
          <h2 className="font-display text-[21px] font-bold text-[#1D4339] leading-tight">
            {artwork.title}
          </h2>
          <p className="mt-0.5 text-[12px] text-[#6E7771]">Your botanical collection</p>
        </div>

        {/* White Artwork Detail Card */}
        <div className="rounded-2xl bg-white border border-[#E5E0D5] p-4 space-y-3.5">
          {/* Square Cream Artwork Frame */}
          <div className="mx-auto w-[176px] h-[176px] rounded-2xl overflow-hidden bg-[#FAF6EE] border border-[#EDE7DA]">
            <ArtworkVisual
              imageUrl={artwork.imageUrl}
              alt={artwork.title}
              className="w-full h-full"
            />
          </div>

          {/* 1-5 Berry Stars */}
          <div className="flex items-center justify-center gap-3.5">
            {[1, 2, 3, 4, 5].map((value) => (
              <Star
                key={value}
                className={`h-4 w-4 ${
                  value <= artwork.rating
                    ? 'fill-[#BA3B6B] text-[#BA3B6B]'
                    : 'text-[#BA3B6B]'
                }`}
                strokeWidth={1.75}
              />
            ))}
          </div>

          {/* Time spent row */}
          <div className="flex items-center justify-between">
            <span className="text-[12px] font-medium text-[#6E7771]">Time spent</span>
            <span className="rounded-full bg-[#DCECE4] px-5 py-1 font-mono-tabular text-xs font-semibold text-[#1D4339]">
              {formatDuration(artwork.timeSpentSeconds)}
            </span>
          </div>

          {/* Challenge details bordered box */}
          <div className="rounded-xl border border-[#E5E0D5] p-3 space-y-2.5">
            <h3 className="font-display text-[14px] font-bold text-[#1D4339]">
              Challenge details
            </h3>

            {/* Grouped Sage Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="rounded-full bg-[#DCECE4] px-3 py-1 text-[11px] font-medium text-[#1D4339]">
                {artwork.theme}
              </span>
              <span className="rounded-full bg-[#DCECE4] px-3 py-1 text-[11px] font-medium text-[#1D4339]">
                {artwork.prompt.tool.name}
              </span>
              <span className="rounded-full bg-[#DCECE4] px-3 py-1 text-[11px] font-medium text-[#1D4339]">
                {artwork.prompt.palette.name}
              </span>
            </div>

            {/* Color Palette Swatches inside Challenge details */}
            <div className="rounded-xl border border-[#E5E0D5] p-2.5 grid grid-cols-4 gap-2">
              {artwork.prompt.palette.colors.map((c) => (
                <button
                  key={c.hex}
                  type="button"
                  onClick={() => onCopyHex(c.hex)}
                  title={`Copy ${c.hex}`}
                  className="flex flex-col items-center gap-1 active:scale-95 transition-transform cursor-pointer"
                >
                  <span
                    className="h-6 w-6 rounded-md border border-black/10"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span className="text-[11px] font-medium text-[#4E5650]">{c.name}</span>
                </button>
              ))}
            </div>

            {artwork.reflection && (
              <p className="text-[11.5px] leading-relaxed text-[#5C665F] pt-0.5">
                {artwork.reflection}
              </p>
            )}
          </div>
        </div>

        {/* Primary Berry Share Study Button */}
        <button
          type="button"
          onClick={() => onShareCard(artwork)}
          className="w-full min-h-[48px] rounded-xl bg-[#BA3B6B] px-5 py-3 text-[14.5px] font-semibold text-white shadow-sm flex items-center justify-center transition-all duration-150 hover:bg-[#A6305D] active:scale-[0.98] cursor-pointer"
        >
          Share study
        </button>
      </div>
    </div>
  );
};
