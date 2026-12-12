import { CompletedArtwork } from '../types';

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatReadableTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${String(secs).padStart(2, '0')}s`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function buildShareSummary(artwork: CompletedArtwork): string {
  const paletteHexes = artwork.prompt.palette.colors.map((c) => c.hex).join(' · ');
  return [
    `Blossoms Studio — "${artwork.title}"`,
    `${artwork.theme} · ${artwork.difficulty} · ${formatReadableTime(artwork.timeSpentSeconds)}`,
    `Subject: ${artwork.prompt.subject.title}`,
    `Palette: ${paletteHexes}`,
    `Tool Rule: ${artwork.prompt.tool.name}`,
    `Difficulty Rating: ${artwork.rating}/5`,
  ].join('\n');
}

export function exportShareCardPng(artwork: CompletedArtwork): Promise<void> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    const W = 780;
    const H = 1040;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve();
      return;
    }

    // Warm cream card background
    ctx.fillStyle = '#FAF6EE';
    ctx.fillRect(0, 0, W, H);

    // Subtle border frame
    ctx.strokeStyle = '#E5E0D5';
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, W - 40, H - 40);

    // Header
    ctx.fillStyle = '#1D4339';
    ctx.font = 'italic 700 28px Georgia, serif';
    ctx.fillText('Blossoms', 48, 74);

    ctx.fillStyle = '#6E7771';
    ctx.font = '500 20px sans-serif';
    ctx.fillText(`${artwork.theme} · ${artwork.difficulty} · ${formatReadableTime(artwork.timeSpentSeconds)}`, 48, 108);

    const finishRender = () => {
      // Title
      ctx.fillStyle = '#1D4339';
      ctx.font = '700 36px Georgia, serif';
      ctx.fillText(artwork.title.slice(0, 34), 48, 760);

      // Subject
      ctx.fillStyle = '#4E5650';
      ctx.font = '500 22px sans-serif';
      ctx.fillText(`Prompt: ${artwork.prompt.subject.title}`, 48, 804);

      // Tool Rule
      ctx.fillStyle = '#6E7771';
      ctx.font = '400 20px sans-serif';
      ctx.fillText(`Tool: ${artwork.prompt.tool.name}`, 48, 840);

      // Swatches
      const count = artwork.prompt.palette.colors.length;
      const boxWidth = Math.floor((W - 96 - (count - 1) * 16) / count);
      artwork.prompt.palette.colors.forEach((c, idx) => {
        const x = 48 + idx * (boxWidth + 16);
        const y = 885;
        ctx.fillStyle = c.hex;
        ctx.beginPath();
        ctx.roundRect(x, y, boxWidth, 64, 12);
        ctx.fill();
        ctx.strokeStyle = '#E5E0D5';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = '#1D4339';
        ctx.font = '600 17px monospace';
        ctx.fillText(c.hex, x + 8, y + 92);
      });

      try {
        const url = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = `blossoms-${artwork.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.png`;
        link.href = url;
        link.click();
      } catch {
        // Ignore if tainted
      }
      resolve();
    };

    if (artwork.imageUrl === 'botanical-bloom-svg') {
      // Draw crisp white container + botanical emblem
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(48, 136, W - 96, 560, 24);
      ctx.fill();
      ctx.strokeStyle = '#E5E0D5';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Stem & petals center
      ctx.strokeStyle = '#226A5C';
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(390, 430);
      ctx.quadraticCurveTo(382, 520, 396, 610);
      ctx.stroke();

      const petals = [
        [390, 305],
        [448, 345],
        [426, 405],
        [354, 405],
        [332, 345],
      ];
      ctx.fillStyle = '#D89CB3';
      ctx.strokeStyle = '#226A5C';
      ctx.lineWidth = 4;
      petals.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 38, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      ctx.fillStyle = '#C3D8CB';
      ctx.beginPath();
      ctx.arc(390, 360, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      finishRender();
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const boxX = 48;
      const boxY = 136;
      const boxW = W - 96;
      const boxH = 560;
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 20);
      ctx.clip();

      const scale = Math.max(boxW / img.width, boxH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, boxX + (boxW - dw) / 2, boxY + (boxH - dh) / 2, dw, dh);
      ctx.restore();
      finishRender();
    };
    img.onerror = () => {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(48, 136, W - 96, 560);
      finishRender();
    };
    img.src = artwork.imageUrl;
  });
}
