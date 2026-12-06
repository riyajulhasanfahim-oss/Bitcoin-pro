import React, { useEffect, useRef } from 'react';

interface BgCandle {
  open: number;
  close: number;
  high: number;
  low: number;
  vol: number;
}

export const TradingBackdrop: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Seed realistic continuous background candles across the entire viewport width
    const candleCount = 68;
    const candles: BgCandle[] = [];
    let level = 0.38;
    for (let i = 0; i < candleCount; i++) {
      const wave =
        Math.sin(i * 0.23) * 0.06 +
        Math.cos(i * 0.51) * 0.03 +
        (i / candleCount) * 0.28;
      const open = level;
      const close = Math.max(0.14, Math.min(0.86, 0.26 + wave + ((i % 5) - 2) * 0.015));
      const high = Math.min(0.92, Math.max(open, close) + 0.025 + ((i * 7) % 4) * 0.01);
      const low = Math.max(0.08, Math.min(open, close) - 0.025 - ((i * 11) % 4) * 0.01);
      const vol = 0.2 + Math.abs(close - open) * 3.5 + ((i * 13) % 5) * 0.08;
      candles.push({ open, close, high, low, vol: Math.min(1, vol) });
      level = close;
    }

    // Subtle floating golden dust particles
    const particles = Array.from({ length: 34 }).map((_, idx) => ({
      x: ((idx * 173) % 1000) / 1000,
      y: ((idx * 277) % 1000) / 1000,
      r: 0.9 + (idx % 3) * 0.65,
      speed: 0.008 + (idx % 5) * 0.004,
      phase: idx * 0.7,
    }));

    let lastTick = performance.now();
    let offsetProgress = 0;

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTick) / 1000);
      lastTick = now;

      if (!prefersReducedMotion) {
        offsetProgress += dt * 0.42;
        if (offsetProgress >= 1) {
          offsetProgress -= 1;
          const prev = candles[candles.length - 1];
          const open = prev.close;
          const drift = (Math.random() - 0.47) * 0.065;
          const nextClose = Math.max(0.18, Math.min(0.86, open + drift));
          const high = Math.min(0.92, Math.max(open, nextClose) + Math.random() * 0.035 + 0.012);
          const low = Math.max(0.1, Math.min(open, nextClose) - Math.random() * 0.035 - 0.012);
          const vol = Math.min(1, 0.22 + Math.abs(nextClose - open) * 5 + Math.random() * 0.35);
          candles.shift();
          candles.push({ open, close: nextClose, high, low, vol });
        }
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Institutional Perspective Chart Grid
      const gridStep = width < 640 ? 44 : 62;
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.045)';
      ctx.beginPath();
      for (let x = (-(offsetProgress * gridStep) % gridStep); x < width; x += gridStep) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = 0; y < height; y += gridStep) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Subtle Fibonacci horizontal dashed reference lines
      ctx.save();
      ctx.setLineDash([6, 8]);
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.07)';
      [0.24, 0.46, 0.68].forEach((ratio) => {
        const y = height * ratio;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      });
      ctx.restore();

      // 2. Full-Width Smooth Market Candles & Volume Floor
      const stepX = width / (candleCount - 3);
      const shiftX = -offsetProgress * stepX;
      const chartTop = height * 0.1;
      const chartHeight = height * 0.72;
      const candleW = Math.max(4, Math.min(12, stepX * 0.52));

      // Moving average spline points
      const emaPoints: { x: number; y: number }[] = [];
      const emaSlowPoints: { x: number; y: number }[] = [];

      candles.forEach((c, idx) => {
        const cx = idx * stepX + shiftX;
        const yHigh = chartTop + (1 - c.high) * chartHeight;
        const yLow = chartTop + (1 - c.low) * chartHeight;
        const yOpen = chartTop + (1 - c.open) * chartHeight;
        const yClose = chartTop + (1 - c.close) * chartHeight;

        const isBull = c.close >= c.open;
        const bodyTop = Math.min(yOpen, yClose);
        const bodyH = Math.max(3, Math.abs(yClose - yOpen));

        // Candle glow + body
        ctx.strokeStyle = isBull ? 'rgba(34, 197, 94, 0.24)' : 'rgba(244, 63, 94, 0.20)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx, yHigh);
        ctx.lineTo(cx, yLow);
        ctx.stroke();

        ctx.fillStyle = isBull ? 'rgba(34, 197, 94, 0.16)' : 'rgba(244, 63, 94, 0.14)';
        ctx.fillRect(cx - candleW / 2, bodyTop, candleW, bodyH);

        // Bottom volume histogram across entire screen
        const volH = c.vol * (height * 0.11);
        ctx.fillStyle = isBull ? 'rgba(251, 191, 36, 0.10)' : 'rgba(168, 85, 247, 0.10)';
        ctx.fillRect(cx - candleW / 2, height - volH, candleW, volH);

        const midY = (yOpen + yClose) / 2;
        emaPoints.push({ x: cx, y: midY });
        emaSlowPoints.push({ x: cx, y: midY + 46 });
      });

      // 3. Glowing Golden EMA Trend Ribbon + Gradient Fill
      if (emaPoints.length > 2) {
        const areaGrad = ctx.createLinearGradient(0, chartTop, 0, height);
        areaGrad.addColorStop(0, 'rgba(251, 191, 36, 0.11)');
        areaGrad.addColorStop(0.6, 'rgba(147, 51, 234, 0.05)');
        areaGrad.addColorStop(1, 'rgba(6, 3, 24, 0)');

        ctx.beginPath();
        ctx.moveTo(emaPoints[0].x, height);
        emaPoints.forEach((p) => ctx.lineTo(p.x, p.y));
        ctx.lineTo(emaPoints[emaPoints.length - 1].x, height);
        ctx.closePath();
        ctx.fillStyle = areaGrad;
        ctx.fill();

        // Fast Golden EMA Line
        ctx.beginPath();
        ctx.moveTo(emaPoints[0].x, emaPoints[0].y);
        for (let i = 1; i < emaPoints.length - 1; i++) {
          const xc = (emaPoints[i].x + emaPoints[i + 1].x) / 2;
          const yc = (emaPoints[i].y + emaPoints[i + 1].y) / 2;
          ctx.quadraticCurveTo(emaPoints[i].x, emaPoints[i].y, xc, yc);
        }
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.34)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Slow Electric-Blue EMA Line
        ctx.beginPath();
        ctx.moveTo(emaSlowPoints[0].x, emaSlowPoints[0].y);
        for (let i = 1; i < emaSlowPoints.length - 1; i++) {
          const xc = (emaSlowPoints[i].x + emaSlowPoints[i + 1].x) / 2;
          const yc = (emaSlowPoints[i].y + emaSlowPoints[i + 1].y) / 2;
          ctx.quadraticCurveTo(emaSlowPoints[i].x, emaSlowPoints[i].y, xc, yc);
        }
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // 4. Subtle Floating Golden Bokeh Dust
      const tSec = now / 1000;
      particles.forEach((pt) => {
        const px = pt.x * width;
        const py = ((pt.y + tSec * pt.speed) % 1) * height;
        const alpha = 0.22 + 0.24 * Math.sin(tSec * 1.8 + pt.phase);
        ctx.beginPath();
        ctx.arc(px, height - py, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 240, 138, ${alpha.toFixed(2)})`;
        ctx.fill();
      });

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(draw);
      }
    };

    animId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="w-full h-full block opacity-95" />
      {/* Subtle radial edge vignette so center content stays crystal clear */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 45%, rgba(6,3,24,0.18) 0%, rgba(6,3,24,0.58) 100%)',
        }}
      />
    </div>
  );
};
