import type { MemoryPhoto } from '../types/memory';

interface StarterSpec {
  fileName: string;
  palette: [string, string, string];
  motif: 'horizon' | 'eclipse' | 'prism' | 'wave' | 'aurora' | 'zenith' | 'monolith' | 'ember' | 'mist';
}

const STARTER_SPECS: StarterSpec[] = [
  { fileName: 'Stillness I.webp', palette: ['#0c1324', '#2b4570', '#c8d8e8'], motif: 'horizon' },
  { fileName: 'Eclipse Study.webp', palette: ['#09090d', '#3e2920', '#e5b887'], motif: 'eclipse' },
  { fileName: 'Glass Refraction.webp', palette: ['#10151c', '#3c5268', '#98b4cc'], motif: 'prism' },
  { fileName: 'Tidal Echo.webp', palette: ['#07161b', '#1b4956', '#84b8be'], motif: 'wave' },
  { fileName: 'Northern Veil.webp', palette: ['#070f17', '#1d4d4f', '#8bd3b8'], motif: 'aurora' },
  { fileName: 'Solstice Glow.webp', palette: ['#170d10', '#69343c', '#e6a89c'], motif: 'zenith' },
  { fileName: 'Monolith Dusk.webp', palette: ['#0d0d11', '#2b2c36', '#a8aab8'], motif: 'monolith' },
  { fileName: 'Amber Drift.webp', palette: ['#160e08', '#5e3819', '#dba167'], motif: 'ember' },
  { fileName: 'Silver Fog.webp', palette: ['#0c0e12', '#39414d', '#cfd5de'], motif: 'mist' }
];

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Failed to encode starter canvas'));
      },
      type,
      quality
    );
  });
}

function addSubtleGrain(ctx: CanvasRenderingContext2D, width: number, height: number, seed: number): void {
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  let s = seed * 9301 + 49297;
  for (let i = 0; i < data.length; i += 4) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const grain = ((s & 0xff) / 255 - 0.5) * 14;
    data[i] = Math.min(255, Math.max(0, data[i] + grain));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + grain));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);
}

function renderArtwork(canvas: HTMLCanvasElement, spec: StarterSpec, index: number): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  const [c0, c1, c2] = spec.palette;

  const bg = ctx.createLinearGradient(0, 0, w * 0.2, h);
  bg.addColorStop(0, c0);
  bg.addColorStop(0.55, c1);
  bg.addColorStop(1, '#050507');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  switch (spec.motif) {
    case 'horizon': {
      const sun = ctx.createRadialGradient(w * 0.5, h * 0.54, 8, w * 0.5, h * 0.54, w * 0.48);
      sun.addColorStop(0, c2);
      sun.addColorStop(0.35, c1);
      sun.addColorStop(1, 'transparent');
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(4, 6, 12, 0.72)';
      ctx.fillRect(0, h * 0.58, w, h * 0.42);
      const refl = ctx.createLinearGradient(0, h * 0.58, 0, h);
      refl.addColorStop(0, 'rgba(210, 225, 240, 0.25)');
      refl.addColorStop(1, 'transparent');
      ctx.fillStyle = refl;
      ctx.fillRect(w * 0.25, h * 0.58, w * 0.5, h * 0.42);
      break;
    }
    case 'eclipse': {
      const halo = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.14, w * 0.5, h * 0.48, w * 0.46);
      halo.addColorStop(0, c2);
      halo.addColorStop(0.28, c1);
      halo.addColorStop(1, 'transparent');
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, w, h);

      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.48, w * 0.165, 0, Math.PI * 2);
      ctx.fillStyle = '#060608';
      ctx.fill();
      break;
    }
    case 'prism': {
      for (let i = 0; i < 4; i++) {
        ctx.save();
        ctx.translate(w * (0.28 + i * 0.15), h * 0.5);
        ctx.rotate(-0.35 + i * 0.18);
        const beam = ctx.createLinearGradient(0, -h * 0.4, 0, h * 0.4);
        beam.addColorStop(0, 'transparent');
        beam.addColorStop(0.5, i % 2 === 0 ? 'rgba(200, 224, 245, 0.26)' : 'rgba(130, 170, 210, 0.16)');
        beam.addColorStop(1, 'transparent');
        ctx.fillStyle = beam;
        ctx.fillRect(-w * 0.08, -h * 0.5, w * 0.16, h);
        ctx.restore();
      }
      break;
    }
    case 'wave': {
      for (let layer = 0; layer < 5; layer++) {
        ctx.beginPath();
        const baseY = h * (0.42 + layer * 0.09);
        ctx.moveTo(0, h);
        for (let x = 0; x <= w; x += 8) {
          const y = baseY + Math.sin(x * 0.012 + layer * 1.1) * (18 + layer * 4);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = layer % 2 === 0 ? 'rgba(132, 184, 190, 0.14)' : 'rgba(6, 14, 18, 0.55)';
        ctx.fill();
      }
      break;
    }
    case 'aurora': {
      const ribbon = ctx.createRadialGradient(w * 0.65, h * 0.32, 10, w * 0.45, h * 0.45, w * 0.65);
      ribbon.addColorStop(0, c2);
      ribbon.addColorStop(0.45, c1);
      ribbon.addColorStop(1, 'transparent');
      ctx.globalAlpha = 0.72;
      ctx.fillStyle = ribbon;
      ctx.fillRect(0, 0, w, h);
      break;
    }
    case 'zenith': {
      const orb = ctx.createRadialGradient(w * 0.36, h * 0.36, 10, w * 0.42, h * 0.42, w * 0.55);
      orb.addColorStop(0, c2);
      orb.addColorStop(0.4, c1);
      orb.addColorStop(1, 'transparent');
      ctx.fillStyle = orb;
      ctx.fillRect(0, 0, w, h);
      break;
    }
    case 'monolith': {
      const glow = ctx.createRadialGradient(w * 0.5, h * 0.35, 10, w * 0.5, h * 0.45, w * 0.5);
      glow.addColorStop(0, 'rgba(220, 224, 236, 0.45)');
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(8, 8, 12, 0.88)';
      ctx.fillRect(w * 0.36, h * 0.24, w * 0.28, h * 0.76);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(w * 0.36, h * 0.24, w * 0.28, h * 0.76);
      break;
    }
    case 'ember': {
      const glow = ctx.createRadialGradient(w * 0.55, h * 0.6, 8, w * 0.5, h * 0.55, w * 0.52);
      glow.addColorStop(0, c2);
      glow.addColorStop(0.45, c1);
      glow.addColorStop(1, 'transparent');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      break;
    }
    case 'mist': {
      for (let i = 0; i < 4; i++) {
        const band = ctx.createLinearGradient(0, h * (0.2 + i * 0.16), 0, h * (0.5 + i * 0.16));
        band.addColorStop(0, 'transparent');
        band.addColorStop(0.5, 'rgba(218, 224, 232, 0.22)');
        band.addColorStop(1, 'transparent');
        ctx.fillStyle = band;
        ctx.fillRect(0, h * (0.15 + i * 0.16), w, h * 0.38);
      }
      break;
    }
  }
  ctx.restore();

  // Subtle vignette
  const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.28, w * 0.5, h * 0.5, w * 0.74);
  vig.addColorStop(0, 'transparent');
  vig.addColorStop(1, 'rgba(0, 0, 0, 0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  addSubtleGrain(ctx, w, h, index + 1);
}

export async function generateStarterMemories(): Promise<MemoryPhoto[]> {
  const fullCanvas = document.createElement('canvas');
  fullCanvas.width = 640;
  fullCanvas.height = 640;

  const thumbCanvas = document.createElement('canvas');
  thumbCanvas.width = 220;
  thumbCanvas.height = 220;
  const thumbCtx = thumbCanvas.getContext('2d');

  const now = Date.now();
  const results: MemoryPhoto[] = [];

  for (let i = 0; i < STARTER_SPECS.length; i++) {
    const spec = STARTER_SPECS[i];
    renderArtwork(fullCanvas, spec, i);

    if (thumbCtx) {
      thumbCtx.clearRect(0, 0, thumbCanvas.width, thumbCanvas.height);
      thumbCtx.drawImage(fullCanvas, 0, 0, thumbCanvas.width, thumbCanvas.height);
    }

    const imageBlob = await canvasToBlob(fullCanvas, 'image/webp', 0.9);
    const thumbnailBlob = await canvasToBlob(thumbCanvas, 'image/webp', 0.82);

    results.push({
      id: crypto.randomUUID(),
      imageBlob,
      thumbnailBlob,
      fileName: spec.fileName,
      dateAdded: now - (STARTER_SPECS.length - i) * 1000,
      note: '', // Never create fake notes automatically
      metadata: {
        width: 640,
        height: 640,
        size: imageBlob.size,
        type: imageBlob.type || 'image/webp',
        isStarter: true
      }
    });
  }

  return results;
}
