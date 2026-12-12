import React from 'react';
import { Palette } from 'lucide-react';
import { BotanicalBloomSvg } from './BotanicalBloomSvg';

interface ArtworkVisualProps {
  imageUrl: string;
  alt: string;
  className?: string;
}

export const ArtworkVisual: React.FC<ArtworkVisualProps> = ({
  imageUrl,
  alt,
  className = '',
}) => {
  if (imageUrl === 'botanical-bloom-svg') {
    return (
      <div className={`flex items-center justify-center bg-[#FAF6EE] p-3 ${className}`}>
        <BotanicalBloomSvg className="w-full h-full max-w-[130px] max-h-[130px]" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FAF6EE] ${className}`}>
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center text-[#9AA69F]">
        <Palette className="h-6 w-6" />
      </div>
    </div>
  );
};
