import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CompletedArtwork } from '../types';
import { ArtworkVisual } from './ArtworkVisual';

interface Screen6SuccessProps {
  artwork: CompletedArtwork;
  streak: number;
  onBack: () => void;
  onOpenGallery: () => void;
  onNewChallenge: () => void;
}

export const Screen6Success: React.FC<Screen6SuccessProps> = ({
  artwork,
  streak,
  onBack,
  onOpenGallery,
  onNewChallenge,
}) => {
  const minutesSpent = Math.max(1, Math.round(artwork.timeSpentSeconds / 60));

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

      {/* Celebration Content matching Figma Screen 5 */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center w-full"
        >
          {/* Cream Circle Artwork Halo */}
          <div className="h-[188px] w-[188px] rounded-full bg-[#F5F0E5] border border-[#EDE7DA] overflow-hidden flex items-center justify-center p-4 shadow-xs">
            <ArtworkVisual
              imageUrl={artwork.imageUrl}
              alt={artwork.title}
              className="w-full h-full rounded-full"
            />
          </div>

          <h2 className="mt-4 font-display text-[17px] font-bold text-[#1D4339] text-center">
            A little practice. A new bloom.
          </h2>
          <p className="mt-0.5 text-xs font-medium text-[#226A5C]">
            Challenge Bloomed! · {streak} day streak
          </p>

          {/* Soft Sage Gallery Button */}
          <button
            type="button"
            onClick={onOpenGallery}
            className="mt-4 w-full min-h-[44px] rounded-xl bg-[#DCECE4] hover:bg-[#CFE3D9] px-4 py-2.5 text-[13.5px] font-semibold text-[#1D4339] flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>Saved to your gallery</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Primary Berry New Challenge Button */}
          <button
            type="button"
            onClick={onNewChallenge}
            className="mt-2.5 w-full min-h-[48px] rounded-xl bg-[#BA3B6B] hover:bg-[#A6305D] px-5 py-3 text-[14.5px] font-semibold text-white shadow-sm flex items-center justify-center transition-all active:scale-[0.98] cursor-pointer"
          >
            New challenge
          </button>

          {/* Growth Card matching Figma */}
          <div className="mt-3.5 w-full rounded-2xl bg-white border border-[#E5E0D5] p-4">
            <h3 className="font-display text-[14px] font-bold text-[#1D4339]">
              Your growth this session
            </h3>

            <div className="mt-3 grid grid-cols-2 gap-4">
              <div>
                <div className="font-display text-[22px] font-bold font-mono-tabular text-[#1D4339] leading-none">
                  1
                </div>
                <div className="mt-1 text-[11px] text-[#6E7771]">Study completed</div>
              </div>
              <div>
                <div className="font-display text-[22px] font-bold font-mono-tabular text-[#1D4339] leading-none">
                  {minutesSpent} min
                </div>
                <div className="mt-1 text-[11px] text-[#6E7771]">Time creating</div>
              </div>
            </div>

            {/* Deep Teal Progress Bar */}
            <div className="mt-3.5 h-1.5 w-full rounded-full bg-[#DCECE4] overflow-hidden">
              <div className="h-full w-full rounded-full bg-[#226A5C]" />
            </div>
            <p className="mt-2 text-[11px] text-[#6E7771]">
              Challenge complete · keep growing
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
