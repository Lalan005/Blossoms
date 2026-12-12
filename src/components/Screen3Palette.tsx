import React from 'react';
import { ArrowLeft, Copy } from 'lucide-react';
import { hexToRgb } from '../data/challenges';
import { PaletteSpec } from '../types';

interface Screen3PaletteProps {
  palette: PaletteSpec;
  onBack: () => void;
  onCopyText: (text: string, label: string) => void;
}

export const Screen3Palette: React.FC<Screen3PaletteProps> = ({
  palette,
  onBack,
  onCopyText,
}) => {
  const allHexCodes = palette.colors.map((c) => c.hex).join(', ');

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

      {/* Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-4 space-y-4">
        <div>
          <h2 className="font-display text-[21px] font-bold text-[#1D4339]">
            {palette.name}
          </h2>
          <p className="mt-1 text-[12.5px] text-[#6E7771] leading-relaxed">
            {palette.mood} · tap any swatch to copy
          </p>
        </div>

        {/* Proportion Strip */}
        <div className="h-4 w-full rounded-xl overflow-hidden flex border border-[#E5E0D5]">
          {palette.colors.map((c) => (
            <div key={c.hex} className="h-full flex-1" style={{ backgroundColor: c.hex }} />
          ))}
        </div>

        {/* Large Interactive Swatches */}
        <div className="space-y-2.5">
          {palette.colors.map((color) => {
            const rgb = hexToRgb(color.hex);
            return (
              <button
                key={color.hex}
                type="button"
                onClick={() => onCopyText(color.hex, `Copied ${color.hex} to clipboard`)}
                className="w-full rounded-2xl bg-white border border-[#E5E0D5] hover:border-[#BA3B6B]/50 p-3 flex items-center gap-3.5 text-left transition-all duration-150 active:scale-[0.98] cursor-pointer group"
              >
                <div
                  className="h-[58px] w-[68px] shrink-0 rounded-xl border border-black/10 shadow-xs"
                  style={{ backgroundColor: color.hex }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[#1D4339] truncate">
                      {color.name}
                    </span>
                    <span className="text-[11px] font-medium text-[#6E7771] shrink-0">
                      {color.role}
                    </span>
                  </div>
                  <div className="mt-1 font-mono-tabular text-[13px] font-semibold text-[#BA3B6B]">
                    {color.hex}
                  </div>
                  <div className="mt-0.5 font-mono-tabular text-[11px] text-[#6E7771]">
                    {rgb}
                  </div>
                </div>
                <div className="shrink-0 p-2 rounded-lg bg-[#FAF6EE] text-[#6E7771] group-hover:text-[#1D4339] transition-colors">
                  <Copy className="h-4 w-4" />
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => onCopyText(allHexCodes, `Copied hex codes: ${allHexCodes}`)}
          className="w-full min-h-[48px] rounded-xl bg-[#BA3B6B] px-5 py-3 text-[14.5px] font-semibold text-white shadow-sm flex items-center justify-center gap-2 transition-all duration-150 hover:bg-[#A6305D] active:scale-[0.98] cursor-pointer"
        >
          <Copy className="h-4 w-4" />
          <span>Copy Hex Codes</span>
        </button>
      </div>
    </div>
  );
};
