import React, { useMemo, useState } from 'react';
import { CandlePoint, Timeframe } from '../types/crypto';
import { BitcoinLogoCoin } from './Graphics';

interface LiveCandlestickChartProps {
  candlesByTf: Record<Timeframe, CandlePoint[]>;
  livePrice: number;
  changePct: number;
}

const TIMEFRAMES: Timeframe[] = ['1s', '1m', '5m', '15m', '1h', '4h', '1d'];

export const LiveCandlestickChart: React.FC<LiveCandlestickChartProps> = ({
  candlesByTf,
  livePrice,
  changePct,
}) => {
  const [timeframe, setTimeframe] = useState<Timeframe>('1s');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const candles = useMemo(() => {
    const base = candlesByTf[timeframe];
    if (base.length === 0) return [];
    if (timeframe === '1s') {
      return base;
    }
    const updated = [...base];
    const last = { ...updated[updated.length - 1] };
    last.close = livePrice;
    last.high = Math.max(last.high, livePrice);
    last.low = Math.min(last.low, livePrice);
    updated[updated.length - 1] = last;
    return updated;
  }, [candlesByTf, timeframe, livePrice]);

  const svgWidth = 1040;
  const svgHeight = 296;
  const priceAreaHeight = 216;
  const volTop = 226;
  const volHeight = 42;
  const xAxisY = 286;
  const rightAxisWidth = 88;
  const chartPlotWidth = svgWidth - rightAxisWidth;

  const { minPrice, maxPrice, maxVol } = useMemo(() => {
    let minP = Infinity;
    let maxP = -Infinity;
    let maxV = 1;
    for (const c of candles) {
      if (c.low < minP) minP = c.low;
      if (c.high > maxP) maxP = c.high;
      if (c.volume > maxV) maxV = c.volume;
    }
    const pad = Math.max(18, (maxP - minP) * 0.16);
    return {
      minPrice: minP - pad,
      maxPrice: maxP + pad,
      maxVol: maxV,
    };
  }, [candles]);

  const priceToY = (price: number) => {
    const ratio = (price - minPrice) / Math.max(1, maxPrice - minPrice);
    return priceAreaHeight - 10 - ratio * (priceAreaHeight - 20);
  };

  const gridPrices = useMemo(() => {
    const step = (maxPrice - minPrice) / 4;
    const roundUnit = timeframe === '1s' ? 10 : 100;
    return [
      Math.round((maxPrice - step * 0.4) / roundUnit) * roundUnit,
      Math.round((maxPrice - step * 1.4) / roundUnit) * roundUnit,
      Math.round((maxPrice - step * 2.4) / roundUnit) * roundUnit,
      Math.round((maxPrice - step * 3.4) / roundUnit) * roundUnit,
    ];
  }, [minPrice, maxPrice, timeframe]);

  const stepX = chartPlotWidth / Math.max(1, candles.length);
  const candleWidth = Math.max(5, Math.min(11, stepX * 0.56));
  const hoveredCandle = hoveredIdx !== null ? candles[hoveredIdx] : null;
  const latestCandle = candles[candles.length - 1];

  return (
    <section className="py-3 pb-6 sm:py-4 sm:pb-8">
      <div className="mx-auto max-w-[1220px] px-3 sm:px-6">
        <div className="neon-panel-wide rounded-xl sm:rounded-2xl p-3 sm:p-5">
          {/* Chart Top Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 pb-3 border-b border-amber-400/20">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <BitcoinLogoCoin className="w-6 h-6 sm:w-8 sm:h-8 shrink-0" />
              <span className="font-display text-base sm:text-xl font-bold text-white whitespace-nowrap">
                BTC/USDT
              </span>
              <span className="font-mono text-base sm:text-xl font-bold text-emerald-400 tabular-nums whitespace-nowrap">
                ${livePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-xs font-bold text-emerald-400 tabular-nums whitespace-nowrap">
                &#9650; +{changePct.toFixed(2)}%
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2">
              <div className="flex items-center gap-0.5 sm:gap-1 rounded-lg bg-[#0b0724] p-0.5 sm:p-1 border border-amber-400/30">
                {TIMEFRAMES.map((tf) => (
                  <button
                    key={tf}
                    type="button"
                    onClick={() => setTimeframe(tf)}
                    className={`rounded-md px-2 py-1 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      timeframe === tf
                        ? 'bg-amber-400 text-slate-950 font-extrabold shadow-[0_0_10px_rgba(251,191,36,0.65)]'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/60 bg-emerald-500/20 px-2.5 py-1 text-[11px] sm:text-xs font-bold text-emerald-300 whitespace-nowrap">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>1s Live Trading</span>
              </div>
            </div>
          </div>

          {/* OHLC Readout Strip */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-mono text-slate-300 tabular-nums">
            {hoveredCandle ? (
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-amber-300">{hoveredCandle.time}</span>
                <span>O: <strong className="text-white">${hoveredCandle.open.toLocaleString('en-US')}</strong></span>
                <span>H: <strong className="text-emerald-400">${hoveredCandle.high.toLocaleString('en-US')}</strong></span>
                <span>L: <strong className="text-rose-400">${hoveredCandle.low.toLocaleString('en-US')}</strong></span>
                <span>C: <strong className="text-white">${hoveredCandle.close.toLocaleString('en-US')}</strong></span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-3 text-slate-300">
                <span>Live Tick: <strong className="text-amber-300">{latestCandle?.time}</strong></span>
                <span>Interval: <strong className="text-emerald-400">1s Auto-Stream</strong></span>
              </div>
            )}
            <span className="text-slate-400 hidden sm:inline">
              24h Vol: <strong className="text-amber-200">$42.8B</strong>
            </span>
          </div>

          {/* SVG Candlestick & Volume Chart */}
          <div className="mt-2 relative rounded-xl bg-[#050316]/90 border border-amber-400/25 p-1.5 sm:p-2 overflow-hidden">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              className="w-full h-[195px] sm:h-[275px] select-none"
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {gridPrices.map((gp, idx) => {
                const y = priceToY(gp);
                return (
                  <g key={`grid-${idx}`}>
                    <line
                      x1="0"
                      y1={y}
                      x2={chartPlotWidth}
                      y2={y}
                      stroke="rgba(251, 191, 36, 0.1)"
                      strokeWidth="1"
                    />
                    <text
                      x={chartPlotWidth + 8}
                      y={y + 4}
                      fill="#E2E8F0"
                      fontSize="12"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {gp.toLocaleString('en-US')}
                    </text>
                  </g>
                );
              })}

              {[0.15, 0.35, 0.55, 0.75, 0.92].map((pct, i) => {
                const cIdx = Math.min(candles.length - 1, Math.floor(candles.length * pct));
                const xPos = chartPlotWidth * pct;
                return (
                  <g key={`vgrid-${i}`}>
                    <line
                      x1={xPos}
                      y1="0"
                      x2={xPos}
                      y2={volTop + volHeight}
                      stroke="rgba(148, 163, 184, 0.09)"
                      strokeWidth="1"
                    />
                    {candles[cIdx] && (
                      <text
                        x={xPos}
                        y={xAxisY}
                        textAnchor="middle"
                        fill="#94A3B8"
                        fontSize="11"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {candles[cIdx].time}
                      </text>
                    )}
                  </g>
                );
              })}

              <line
                x1="0"
                y1={volTop - 4}
                x2={chartPlotWidth}
                y2={volTop - 4}
                stroke="rgba(251, 191, 36, 0.2)"
                strokeWidth="1"
              />

              <line
                x1="0"
                y1={priceToY(livePrice)}
                x2={chartPlotWidth}
                y2={priceToY(livePrice)}
                stroke="#22C55E"
                strokeDasharray="4 4"
                strokeOpacity="0.7"
                strokeWidth="1.2"
              />
              <rect
                x={chartPlotWidth + 4}
                y={priceToY(livePrice) - 10}
                width="82"
                height="20"
                rx="4"
                fill="#16A34A"
              />
              <text
                x={chartPlotWidth + 45}
                y={priceToY(livePrice) + 4}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {livePrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </text>

              {candles.map((c, idx) => {
                const centerX = idx * stepX + stepX / 2;
                const isBull = c.close >= c.open;
                const color = isBull ? '#22C55E' : '#F43F5E';
                const volColor = isBull ? 'rgba(34, 197, 94, 0.56)' : 'rgba(244, 63, 94, 0.56)';

                const yHigh = priceToY(c.high);
                const yLow = priceToY(c.low);
                const yOpen = priceToY(c.open);
                const yClose = priceToY(c.close);

                const bodyTop = Math.min(yOpen, yClose);
                const bodyHeight = Math.max(3, Math.abs(yClose - yOpen));
                const vBarHeight = Math.max(4, (c.volume / maxVol) * volHeight);

                return (
                  <g
                    key={`candle-${idx}`}
                    onMouseEnter={() => setHoveredIdx(idx)}
                    onClick={() => setHoveredIdx(idx)}
                    className="cursor-crosshair"
                  >
                    {hoveredIdx === idx && (
                      <rect
                        x={idx * stepX}
                        y="0"
                        width={stepX}
                        height={volTop + volHeight}
                        fill="rgba(251, 191, 36, 0.16)"
                      />
                    )}
                    <line x1={centerX} y1={yHigh} x2={centerX} y2={yLow} stroke={color} strokeWidth="1.6" />
                    <rect
                      x={centerX - candleWidth / 2}
                      y={bodyTop}
                      width={candleWidth}
                      height={bodyHeight}
                      rx="1"
                      fill={color}
                    />
                    <rect
                      x={centerX - candleWidth / 2}
                      y={volTop + volHeight - vBarHeight}
                      width={candleWidth}
                      height={vBarHeight}
                      rx="1"
                      fill={volColor}
                    />
                    <rect x={idx * stepX} y="0" width={stepX} height={volTop + volHeight} fill="transparent" />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
