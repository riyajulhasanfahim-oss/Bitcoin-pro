import React from 'react';

export const BitcoinLogoCoin: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <defs>
      <radialGradient id="btcCoinOuter" cx="32%" cy="24%" r="76%">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="22%" stopColor="#FEF08A" />
        <stop offset="52%" stopColor="#FBBF24" />
        <stop offset="85%" stopColor="#D97706" />
        <stop offset="100%" stopColor="#92400E" />
      </radialGradient>
      <linearGradient id="btcCoinInner" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="45%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="30" fill="url(#btcCoinOuter)" stroke="#FEF9C3" strokeWidth="1.6" />
    <circle cx="32" cy="32" r="24" fill="url(#btcCoinInner)" stroke="#FFFBEB" strokeOpacity="0.8" strokeWidth="1.4" />
    <path
      d="M39.8 28.8c.5-3.4-2.1-5.2-5.6-6.4l1.1-4.6-2.8-.7-1.1 4.4c-.7-.2-1.5-.3-2.2-.5l1.1-4.5-2.8-.7-1.1 4.6c-.6-.1-1.2-.3-1.8-.4l-3.9-.9-.7 3s2.1.5 2 .5c1.1.3 1.3 1 1.3 1.6l-1.3 5.3c.1 0 .2 0 .3.1h-.3l-1.8 7.3c-.1.3-.5.9-1.2.7 0 0-2-.5-2-.5l-1.4 3.2 3.7.9c.7.2 1.4.4 2 .5l-1.2 4.7 2.8.7 1.1-4.6c.8.2 1.5.4 2.2.5l-1.1 4.5 2.8.7 1.2-4.7c4.8.9 8.4.5 9.9-3.8 1.2-3.5-.1-5.5-2.6-6.8 1.8-.4 3.2-1.6 3.5-4.1zm-6.3 8.8c-.9 3.5-6.8 1.6-8.7 1.1l1.5-6.2c1.9.5 8.1 1.4 7.2 5.1zm.9-8.9c-8 3.2-5.7 1.6-7.3 1.2l1.4-5.6c1.6.4 6.7 1.1 5.9 4.4z"
      fill="#FFFBEB"
    />
  </svg>
);

export const DiamondPlanIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="diaTop" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFBEB" />
        <stop offset="45%" stopColor="#FEF08A" />
        <stop offset="100%" stopColor="#F59E0B" />
      </linearGradient>
      <linearGradient id="diaBottom" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#B45309" />
      </linearGradient>
    </defs>
    <polygon points="12,8 36,8 44,18 24,42 4,18" fill="url(#diaBottom)" stroke="#FEF9C3" strokeWidth="1.6" />
    <polygon points="12,8 36,8 32,18 16,18" fill="url(#diaTop)" />
    <polygon points="4,18 16,18 24,42" fill="#D97706" fillOpacity="0.88" />
    <polygon points="44,18 32,18 24,42" fill="#92400E" fillOpacity="0.85" />
    <polygon points="16,18 32,18 24,42" fill="#FEF08A" fillOpacity="0.8" />
  </svg>
);

export const HeroBitcoinStage: React.FC = () => (
  <div className="relative w-full h-[225px] sm:h-[340px] lg:h-[400px] flex items-center justify-center select-none pointer-events-none">
    {/* Intense golden + cosmic aura */}
    <div className="absolute w-[240px] sm:w-[340px] h-[240px] sm:h-[340px] rounded-full bg-amber-400/25 blur-3xl" />
    <div className="absolute w-[180px] sm:w-[240px] h-[180px] sm:h-[240px] rounded-full bg-yellow-300/25 blur-2xl -translate-y-4" />

    <svg viewBox="0 0 540 440" className="w-full h-full max-w-[520px] drop-shadow-[0_0_36px_rgba(251,191,36,0.45)]" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="globeGlow" cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#2563EB" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#060318" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="heroCoinFace" cx="32%" cy="24%" r="76%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="18%" stopColor="#FEF9C3" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="76%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>
        <linearGradient id="heroCoinRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF9C3" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
        <linearGradient id="pedestalGold" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="25%" stopColor="#FBBF24" />
          <stop offset="50%" stopColor="#FEF9C3" />
          <stop offset="75%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id="arrowGreen" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="60%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
      </defs>

      {/* Holographic Digital Globe */}
      <circle cx="270" cy="185" r="158" fill="url(#globeGlow)" stroke="#FACC15" strokeOpacity="0.34" strokeWidth="1.2" />
      <ellipse cx="270" cy="185" rx="158" ry="52" stroke="#60A5FA" strokeOpacity="0.28" strokeWidth="1" />
      <ellipse cx="270" cy="185" rx="158" ry="104" stroke="#FDE047" strokeOpacity="0.2" strokeWidth="1" />
      <ellipse cx="270" cy="185" rx="78" ry="158" stroke="#60A5FA" strokeOpacity="0.26" strokeWidth="1" />
      <ellipse cx="270" cy="185" rx="122" ry="158" stroke="#FDE047" strokeOpacity="0.18" strokeWidth="1" />
      <line x1="112" y1="185" x2="428" y2="185" stroke="#FEF08A" strokeOpacity="0.24" strokeWidth="1" />

      {/* Sparkle Stars around Coin */}
      <g className="animate-sparkle">
        <path d="M128 118 L131 128 L141 131 L131 134 L128 144 L125 134 L115 131 L125 128 Z" fill="#FEF9C3" />
        <path d="M402 92 L405 101 L414 104 L405 107 L402 116 L399 107 L390 104 L399 101 Z" fill="#FDE047" />
        <path d="M160 250 L162 256 L168 258 L162 260 L160 266 L158 260 L152 258 L158 256 Z" fill="#FEF08A" />
        <path d="M388 268 L390 275 L397 277 L390 279 L388 286 L386 279 L379 277 L386 275 Z" fill="#FDE047" />
      </g>

      {/* Background Candlesticks Left & Right */}
      <g opacity="0.86">
        <line x1="94" y1="242" x2="94" y2="296" stroke="#EF4444" strokeWidth="2" />
        <rect x="88" y="255" width="12" height="28" rx="1.5" fill="#EF4444" />
        <line x1="116" y1="226" x2="116" y2="288" stroke="#22C55E" strokeWidth="2" />
        <rect x="110" y="238" width="12" height="36" rx="1.5" fill="#22C55E" />
        <line x1="138" y1="205" x2="138" y2="270" stroke="#22C55E" strokeWidth="2" />
        <rect x="132" y="218" width="12" height="38" rx="1.5" fill="#22C55E" />

        <line x1="398" y1="168" x2="398" y2="242" stroke="#22C55E" strokeWidth="2" />
        <rect x="392" y="182" width="12" height="44" rx="1.5" fill="#22C55E" />
        <line x1="420" y1="154" x2="420" y2="220" stroke="#EF4444" strokeWidth="2" />
        <rect x="414" y="168" width="12" height="32" rx="1.5" fill="#EF4444" />
        <line x1="442" y1="126" x2="442" y2="196" stroke="#22C55E" strokeWidth="2" />
        <rect x="436" y="142" width="12" height="38" rx="1.5" fill="#22C55E" />
      </g>

      {/* Rising Green/Gold Trend Arrow */}
      <path
        d="M112 315 L195 262 L245 276 L372 128 L352 110 L432 76 L410 160 L390 142 L254 306 L195 288 L120 330 Z"
        fill="url(#arrowGreen)"
        opacity="0.95"
      />

      {/* Glowing Concentric Golden Pedestal Discs */}
      <ellipse cx="270" cy="378" rx="188" ry="38" fill="#1E1B4B" fillOpacity="0.72" stroke="#F59E0B" strokeWidth="2" />
      <ellipse cx="270" cy="370" rx="158" ry="31" fill="#451A03" fillOpacity="0.7" stroke="#FDE047" strokeWidth="2" />
      <ellipse cx="270" cy="356" rx="126" ry="25" fill="url(#pedestalGold)" stroke="#FEF9C3" strokeWidth="1.6" />
      <ellipse cx="270" cy="340" rx="102" ry="20" fill="url(#pedestalGold)" stroke="#FEF9C3" strokeWidth="1.6" />
      <ellipse cx="270" cy="326" rx="84" ry="15" fill="#FDE047" fillOpacity="0.34" stroke="#FEF08A" strokeWidth="1.6" />

      {/* Glowing Golden Energy Rings */}
      <ellipse cx="270" cy="242" rx="122" ry="28" stroke="#FDE047" strokeOpacity="0.82" strokeWidth="2" />
      <ellipse cx="270" cy="256" rx="140" ry="32" stroke="#F59E0B" strokeOpacity="0.58" strokeWidth="1.6" />

      {/* 3D Sparkling Golden Bitcoin Coin */}
      <g className="animate-float-slow">
        <circle cx="278" cy="196" r="106" fill="url(#heroCoinRim)" />
        <circle cx="268" cy="194" r="106" fill="url(#heroCoinFace)" stroke="#FFFFFF" strokeWidth="3.2" />
        <circle cx="268" cy="194" r="88" fill="none" stroke="#B45309" strokeOpacity="0.45" strokeWidth="3" strokeDasharray="6 4" />
        <circle cx="268" cy="194" r="81" fill="none" stroke="#FFFBEB" strokeOpacity="0.85" strokeWidth="2.2" />
        <path
          d="M298 180.5c2-13.5-8.3-20.8-22.4-25.6l4.6-18.3-11.1-2.8-4.5 17.8c-2.9-.7-5.9-1.4-8.9-2.1l4.5-17.9-11.1-2.8-4.6 18.3c-2.4-.6-4.8-1.1-7.1-1.7l0-.1-15.4-3.8-3 11.9s8.2 1.9 8.1 2c4.5 1.1 5.3 4.1 5.2 6.5l-5.2 20.9c.3.1.7.2 1.2.4l-1.2-.3-7.3 29.2c-.6 1.4-2 3.5-5.1 2.7.1.2-8.1-2-8.1-2l-5.5 12.8 14.5 3.6c2.7.7 5.3 1.4 7.9 2.1l-4.6 18.6 11.1 2.8 4.6-18.4c3 .8 6 1.6 8.9 2.3l-4.6 18.2 11.1 2.8 4.6-18.5c19 3.6 33.3 2.1 39.3-15.1 4.9-13.8-.2-21.8-10.3-27 7.3-1.7 12.8-6.5 14.3-16.5zm-25.6 35.8c-3.5 13.9-26.9 6.4-34.5 4.5l6.2-24.7c7.6 1.9 31.9 5.6 28.3 20.2zm3.4-36c-3.1 12.6-22.6 6.2-29 4.6l5.6-22.4c6.3 1.6 26.7 4.5 23.4 17.8z"
          fill="#78350F"
          transform="translate(2, 3)"
          opacity="0.38"
        />
        <path
          d="M298 180.5c2-13.5-8.3-20.8-22.4-25.6l4.6-18.3-11.1-2.8-4.5 17.8c-2.9-.7-5.9-1.4-8.9-2.1l4.5-17.9-11.1-2.8-4.6 18.3c-2.4-.6-4.8-1.1-7.1-1.7l0-.1-15.4-3.8-3 11.9s8.2 1.9 8.1 2c4.5 1.1 5.3 4.1 5.2 6.5l-5.2 20.9c.3.1.7.2 1.2.4l-1.2-.3-7.3 29.2c-.6 1.4-2 3.5-5.1 2.7.1.2-8.1-2-8.1-2l-5.5 12.8 14.5 3.6c2.7.7 5.3 1.4 7.9 2.1l-4.6 18.6 11.1 2.8 4.6-18.4c3 .8 6 1.6 8.9 2.3l-4.6 18.2 11.1 2.8 4.6-18.5c19 3.6 33.3 2.1 39.3-15.1 4.9-13.8-.2-21.8-10.3-27 7.3-1.7 12.8-6.5 14.3-16.5zm-25.6 35.8c-3.5 13.9-26.9 6.4-34.5 4.5l6.2-24.7c7.6 1.9 31.9 5.6 28.3 20.2zm3.4-36c-3.1 12.6-22.6 6.2-29 4.6l5.6-22.4c6.3 1.6 26.7 4.5 23.4 17.8z"
          fill="#FFFBEB"
        />
        {/* Specular shine reflection */}
        <path
          d="M196 142 C214 108 260 94 300 104 C264 108 224 124 202 152 Z"
          fill="#FFFFFF"
          opacity="0.45"
        />
      </g>
    </svg>
  </div>
);

export const CoinStackIllustration: React.FC<{ withCrown?: boolean; className?: string }> = ({
  withCrown = false,
  className = 'w-20 h-11 sm:w-28 sm:h-14',
}) => (
  <svg
    viewBox="0 0 140 74"
    className={`${className} mx-auto drop-shadow-[0_4px_14px_rgba(250,204,21,0.65)]`}
    fill="none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="stackGold" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#92400E" />
        <stop offset="28%" stopColor="#FACC15" />
        <stop offset="56%" stopColor="#FFFBEB" />
        <stop offset="82%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#78350F" />
      </linearGradient>
    </defs>

    {withCrown && (
      <g>
        <path
          d="M28 52 L20 20 L48 36 L70 10 L92 36 L120 20 L112 52 Z"
          fill="url(#stackGold)"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="20" cy="18" r="4.2" fill="#FFFBEB" />
        <circle cx="70" cy="8" r="5.2" fill="#FFFBEB" />
        <circle cx="120" cy="18" r="4.2" fill="#FFFBEB" />
      </g>
    )}

    {[56, 48, 40].map((y, idx) => (
      <g key={`l-${idx}`}>
        <ellipse cx="44" cy={y + 4} rx="20" ry="6.5" fill="#92400E" />
        <ellipse cx="44" cy={y} rx="20" ry="6.5" fill="url(#stackGold)" stroke="#FFFBEB" strokeWidth="1" />
      </g>
    ))}

    {[58, 50, 42, 34].map((y, idx) => (
      <g key={`r-${idx}`}>
        <ellipse cx="94" cy={y + 4} rx="20" ry="6.5" fill="#92400E" />
        <ellipse cx="94" cy={y} rx="20" ry="6.5" fill="url(#stackGold)" stroke="#FFFBEB" strokeWidth="1" />
      </g>
    ))}

    {[62, 54, 46, 38, 30, 22].map((y, idx) => (
      <g key={`c-${idx}`}>
        <ellipse cx="69" cy={y + 4} rx="22" ry="7" fill="#78350F" />
        <ellipse cx="69" cy={y} rx="22" ry="7" fill="url(#stackGold)" stroke="#FFFFFF" strokeWidth="1.1" />
      </g>
    ))}
  </svg>
);

export const SparklingBitcoinCenterpiece: React.FC<{
  btcPrice?: number;
  changePct?: number;
}> = ({ btcPrice = 98750.32, changePct = 2.45 }) => (
  <div className="relative mx-auto flex w-full max-w-[440px] sm:max-w-[680px] h-[175px] sm:h-[235px] items-center justify-center select-none pointer-events-none">
    {/* Deep 24K Golden Radiant Aura */}
    <div className="absolute w-[185px] h-[185px] sm:w-[250px] sm:h-[250px] rounded-full bg-amber-500/40 blur-3xl" />
    <div className="absolute w-[125px] h-[125px] sm:w-[170px] sm:h-[170px] rounded-full bg-yellow-400/35 blur-2xl" />

    <svg
      viewBox="0 0 560 250"
      className="w-full h-full drop-shadow-[0_0_32px_rgba(245,158,11,0.68)]"
      fill="none"
      aria-label="24K Golden Bitcoin Trading Centerpiece"
    >
      <defs>
        <radialGradient id="centerAura" cx="50%" cy="48%" r="50%">
          <stop offset="0%" stopColor="#FDE047" stopOpacity="0.65" />
          <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#060318" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="centerCoinFace" cx="32%" cy="26%" r="74%">
          <stop offset="0%" stopColor="#FFF5AD" />
          <stop offset="18%" stopColor="#FDE047" />
          <stop offset="46%" stopColor="#F59E0B" />
          <stop offset="76%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </radialGradient>
        <linearGradient id="centerCoinInnerRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FACC15" />
          <stop offset="50%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#FDE047" />
        </linearGradient>
        <linearGradient id="centerCoinSymbol" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFBEB" />
          <stop offset="42%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id="centerCoinRim" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="50%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
        <linearGradient id="centerPedestal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#78350F" />
          <stop offset="25%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FEF08A" />
          <stop offset="75%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id="trendGoldGreen" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#4ADE80" />
        </linearGradient>
      </defs>

      {/* Subtle Terminal Grid Framing the Coin */}
      <g stroke="rgba(251, 191, 36, 0.1)" strokeWidth="0.9">
        <line x1="20" y1="42" x2="540" y2="42" />
        <line x1="20" y1="88" x2="540" y2="88" />
        <line x1="20" y1="134" x2="540" y2="134" />
        <line x1="20" y1="180" x2="540" y2="180" />
        <line x1="80" y1="18" x2="80" y2="215" />
        <line x1="160" y1="18" x2="160" y2="215" />
        <line x1="400" y1="18" x2="400" y2="215" />
        <line x1="480" y1="18" x2="480" y2="215" />
      </g>

      {/* Dashed Price Support / Resistance Lines */}
      <line x1="24" y1="68" x2="536" y2="68" stroke="#4ADE80" strokeOpacity="0.32" strokeDasharray="4 4" strokeWidth="1" />
      <line x1="24" y1="158" x2="536" y2="158" stroke="#FBBF24" strokeOpacity="0.28" strokeDasharray="4 4" strokeWidth="1" />

      {/* Left Order-Book Depth Bars (Bids & Asks) */}
      <g opacity="0.55">
        <rect x="16" y="48" width="26" height="5" rx="1" fill="#F43F5E" />
        <rect x="16" y="57" width="18" height="5" rx="1" fill="#F43F5E" />
        <rect x="16" y="66" width="34" height="5" rx="1" fill="#F43F5E" />
        <rect x="16" y="144" width="32" height="5" rx="1" fill="#22C55E" />
        <rect x="16" y="153" width="22" height="5" rx="1" fill="#22C55E" />
        <rect x="16" y="162" width="40" height="5" rx="1" fill="#22C55E" />
      </g>

      {/* Left Flank Realistic Candlestick Series + Volume */}
      <g opacity="0.88">
        {[
          { x: 58, o: 162, c: 146, h: 138, l: 174, bull: true, v: 18 },
          { x: 76, o: 146, c: 156, h: 140, l: 168, bull: false, v: 14 },
          { x: 94, o: 156, c: 132, h: 124, l: 164, bull: true, v: 26 },
          { x: 112, o: 132, c: 118, h: 108, l: 142, bull: true, v: 22 },
          { x: 130, o: 118, c: 128, h: 110, l: 138, bull: false, v: 16 },
          { x: 148, o: 128, c: 100, h: 88, l: 135, bull: true, v: 30 },
          { x: 166, o: 100, c: 84, h: 74, l: 112, bull: true, v: 28 },
        ].map((k, idx) => {
          const color = k.bull ? '#22C55E' : '#F43F5E';
          const top = Math.min(k.o, k.c);
          const height = Math.max(5, Math.abs(k.c - k.o));
          return (
            <g key={`lc-${idx}`}>
              <line x1={k.x} y1={k.h} x2={k.x} y2={k.l} stroke={color} strokeWidth="1.6" />
              <rect x={k.x - 4.5} y={top} width="9" height={height} rx="1" fill={color} />
              <rect x={k.x - 4} y={208 - k.v} width="8" height={k.v} rx="1" fill={color} fillOpacity="0.4" />
            </g>
          );
        })}
      </g>

      {/* Right Flank Realistic Candlestick Series + Volume */}
      <g opacity="0.88">
        {[
          { x: 394, o: 130, c: 112, h: 102, l: 140, bull: true, v: 24 },
          { x: 412, o: 112, c: 122, h: 105, l: 132, bull: false, v: 15 },
          { x: 430, o: 122, c: 96, h: 86, l: 128, bull: true, v: 29 },
          { x: 448, o: 96, c: 82, h: 72, l: 106, bull: true, v: 25 },
          { x: 466, o: 82, c: 92, h: 74, l: 102, bull: false, v: 18 },
          { x: 484, o: 92, c: 64, h: 52, l: 98, bull: true, v: 34 },
          { x: 502, o: 64, c: 46, h: 34, l: 74, bull: true, v: 32 },
        ].map((k, idx) => {
          const color = k.bull ? '#22C55E' : '#F43F5E';
          const top = Math.min(k.o, k.c);
          const height = Math.max(5, Math.abs(k.c - k.o));
          return (
            <g key={`rc-${idx}`}>
              <line x1={k.x} y1={k.h} x2={k.x} y2={k.l} stroke={color} strokeWidth="1.6" />
              <rect x={k.x - 4.5} y={top} width="9" height={height} rx="1" fill={color} />
              <rect x={k.x - 4} y={208 - k.v} width="8" height={k.v} rx="1" fill={color} fillOpacity="0.4" />
            </g>
          );
        })}
      </g>

      {/* Right Order-Book Depth Bars */}
      <g opacity="0.55">
        <rect x="518" y="48" width="28" height="5" rx="1" fill="#22C55E" />
        <rect x="524" y="57" width="22" height="5" rx="1" fill="#22C55E" />
        <rect x="514" y="66" width="32" height="5" rx="1" fill="#22C55E" />
        <rect x="520" y="144" width="26" height="5" rx="1" fill="#F43F5E" />
        <rect x="526" y="153" width="20" height="5" rx="1" fill="#F43F5E" />
        <rect x="516" y="162" width="30" height="5" rx="1" fill="#F43F5E" />
      </g>

      {/* Sweeping Golden-Green Trend Curve Around & Behind Coin */}
      <path
        d="M 48 168 C 110 144, 155 112, 220 116 C 285 120, 345 118, 410 92 C 456 74, 488 52, 518 32"
        stroke="url(#trendGoldGreen)"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.82"
      />
      <polygon points="524,26 510,30 518,40" fill="#4ADE80" />

      {/* Live Trading Pill Readouts Flanking Coin */}
      <g>
        <rect x="20" y="18" width="114" height="22" rx="6" fill="#0B0626" fillOpacity="0.88" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1" />
        <circle cx="31" cy="29" r="3" fill="#22C55E" />
        <text x="40" y="33" fill="#FDE047" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          BTC/USDT LIVE
        </text>

        <rect x="424" y="16" width="122" height="22" rx="6" fill="#0B0626" fillOpacity="0.88" stroke="#22C55E" strokeOpacity="0.7" strokeWidth="1" />
        <text x="485" y="31" textAnchor="middle" fill="#4ADE80" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          ${btcPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </text>

        <rect x="444" y="186" width="98" height="20" rx="5" fill="#064E3B" fillOpacity="0.85" stroke="#34D399" strokeOpacity="0.7" strokeWidth="1" />
        <text x="493" y="199" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          &#9650; +{changePct.toFixed(2)}%
        </text>
      </g>

      {/* Sunburst Aura & Technical Fibonacci Circular Dial Around Coin */}
      <circle cx="280" cy="116" r="106" fill="url(#centerAura)" />
      <circle cx="280" cy="116" r="95" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 5" />
      <circle cx="280" cy="116" r="85" stroke="#FDE047" strokeOpacity="0.32" strokeWidth="1" />
      <ellipse cx="280" cy="116" rx="108" ry="34" stroke="#F59E0B" strokeOpacity="0.32" strokeWidth="1.1" />
      <ellipse cx="280" cy="144" rx="116" ry="22" stroke="#FDE047" strokeOpacity="0.65" strokeWidth="1.6" />
      <ellipse cx="280" cy="154" rx="136" ry="26" stroke="#D97706" strokeOpacity="0.5" strokeWidth="1.3" />

      {/* Golden Sunburst Rays */}
      <g opacity="0.62" stroke="#FDE047" strokeLinecap="round">
        <line x1="280" y1="6" x2="280" y2="26" strokeWidth="2.2" />
        <line x1="206" y1="26" x2="222" y2="44" strokeWidth="1.8" />
        <line x1="354" y1="26" x2="338" y2="44" strokeWidth="1.8" />
        <line x1="176" y1="86" x2="198" y2="92" strokeWidth="1.8" />
        <line x1="384" y1="86" x2="362" y2="92" strokeWidth="1.8" />
      </g>

      {/* Glowing 24K Golden Pedestal */}
      <ellipse cx="280" cy="218" rx="118" ry="18" fill="#451A03" fillOpacity="0.72" stroke="#FBBF24" strokeWidth="1.6" />
      <ellipse cx="280" cy="208" rx="92" ry="14" fill="url(#centerPedestal)" stroke="#FEF08A" strokeWidth="1.5" />
      <ellipse cx="280" cy="199" rx="70" ry="10" fill="#FDE047" fillOpacity="0.42" stroke="#FFFBEB" strokeWidth="1.2" />

      {/* Animated Golden Sparkles */}
      <g className="animate-sparkle">
        <path d="M188 46 L191 56 L201 59 L191 62 L188 72 L185 62 L175 59 L185 56 Z" fill="#FEF08A" />
        <path d="M374 42 L377 52 L387 55 L377 58 L374 68 L371 58 L361 55 L371 52 Z" fill="#FDE047" />
        <path d="M168 158 L170 164 L176 166 L170 168 L168 174 L166 168 L160 166 L166 164 Z" fill="#FBBF24" />
        <path d="M392 152 L394 159 L401 161 L394 163 L392 170 L390 163 L383 161 L390 159 Z" fill="#FEF9C3" />
      </g>

      {/* Main 24K Pure Golden 3D Bitcoin Coin */}
      <g className="animate-float-slow">
        {/* 3D Beveled Gold Rim */}
        <circle cx="288" cy="114" r="76" fill="url(#centerCoinRim)" />
        {/* Rich 24K Gold Coin Face */}
        <circle cx="279" cy="112" r="76" fill="url(#centerCoinFace)" stroke="#FEF08A" strokeWidth="3.2" />
        {/* Engraved Milled Gold Rings */}
        <circle cx="279" cy="112" r="63" fill="none" stroke="#92400E" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="5 3.5" />
        <circle cx="279" cy="112" r="57" fill="none" stroke="url(#centerCoinInnerRing)" strokeWidth="2.2" />

        {/* Deep 3D Gold Embossed Bitcoin B */}
        <path
          d="M300 102.5c1.4-9.4-5.8-14.5-15.6-17.8l3.2-12.7-7.7-1.9-3.1 12.4c-2-.5-4.1-1-6.2-1.5l3.1-12.5-7.7-1.9-3.2 12.7c-1.7-.4-3.3-.8-4.9-1.2l-10.7-2.7-2.1 8.3s5.7 1.3 5.6 1.4c3.1.8 3.7 2.9 3.6 4.5l-3.6 14.5c.2.1.5.1.8.3l-.8-.2-5.1 20.3c-.4 1-1.4 2.4-3.5 1.9.1.1-5.6-1.4-5.6-1.4l-3.8 8.9 10.1 2.5c1.9.5 3.7 1 5.5 1.5l-3.2 12.9 7.7 1.9 3.2-12.8c2.1.6 4.2 1.1 6.2 1.6l-3.2 12.6 7.7 1.9 3.2-12.9c13.2 2.5 23.1 1.5 27.3-10.5 3.4-9.6-.1-15.2-7.2-18.8 5.1-1.2 8.9-4.5 10-11.5zm-17.8 24.9c-2.4 9.7-18.7 4.4-24 3.1l4.3-17.2c5.3 1.3 22.2 3.9 19.7 14.1zm2.4-25c-2.2 8.8-15.7 4.3-20.2 3.2l3.9-15.6c4.4 1.1 18.6 3.1 16.3 12.4z"
          fill="#78350F"
          transform="translate(2.5, 3)"
          opacity="0.52"
        />
        <path
          d="M300 102.5c1.4-9.4-5.8-14.5-15.6-17.8l3.2-12.7-7.7-1.9-3.1 12.4c-2-.5-4.1-1-6.2-1.5l3.1-12.5-7.7-1.9-3.2 12.7c-1.7-.4-3.3-.8-4.9-1.2l-10.7-2.7-2.1 8.3s5.7 1.3 5.6 1.4c3.1.8 3.7 2.9 3.6 4.5l-3.6 14.5c.2.1.5.1.8.3l-.8-.2-5.1 20.3c-.4 1-1.4 2.4-3.5 1.9.1.1-5.6-1.4-5.6-1.4l-3.8 8.9 10.1 2.5c1.9.5 3.7 1 5.5 1.5l-3.2 12.9 7.7 1.9 3.2-12.8c2.1.6 4.2 1.1 6.2 1.6l-3.2 12.6 7.7 1.9 3.2-12.9c13.2 2.5 23.1 1.5 27.3-10.5 3.4-9.6-.1-15.2-7.2-18.8 5.1-1.2 8.9-4.5 10-11.5zm-17.8 24.9c-2.4 9.7-18.7 4.4-24 3.1l4.3-17.2c5.3 1.3 22.2 3.9 19.7 14.1zm2.4-25c-2.2 8.8-15.7 4.3-20.2 3.2l3.9-15.6c4.4 1.1 18.6 3.1 16.3 12.4z"
          fill="url(#centerCoinSymbol)"
          stroke="#FEF9C3"
          strokeWidth="0.8"
        />
        {/* Golden Specular Sheen */}
        <path
          d="M225 76 C240 50 274 40 304 48 C276 52 248 62 231 83 Z"
          fill="#FEF9C3"
          opacity="0.58"
        />
      </g>
    </svg>
  </div>
);

export const BkashBrandMark: React.FC = () => (
  <div className="flex items-center gap-2 scale-90 sm:scale-100">
    <span className="text-xl sm:text-[26px] font-bold tracking-tight text-white">
      <span className="text-pink-500 font-extrabold">b</span>Kash
    </span>
    <svg viewBox="0 0 48 48" className="w-7 h-7 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
      <polygon points="8,10 26,18 18,32" fill="#E11D48" />
      <polygon points="26,18 42,12 28,28" fill="#EC4899" />
      <polygon points="18,32 28,28 24,42" fill="#BE185D" />
      <polygon points="26,18 28,28 18,32" fill="#F472B6" />
    </svg>
  </div>
);

export const BinanceBrandMark: React.FC = () => (
  <div className="flex flex-col items-center gap-0.5 scale-90 sm:scale-100">
    <svg viewBox="0 0 48 48" className="w-7 h-7 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
      <path d="M24 6L15 15L18.5 18.5L24 13L29.5 18.5L33 15L24 6Z" fill="#FACC15" />
      <path d="M9.5 20.5L6 24L9.5 27.5L13 24L9.5 20.5Z" fill="#FACC15" />
      <path d="M24 19L19 24L24 29L29 24L24 19Z" fill="#FACC15" />
      <path d="M38.5 20.5L35 24L38.5 27.5L42 24L38.5 20.5Z" fill="#FACC15" />
      <path d="M24 42L15 33L18.5 29.5L24 35L29.5 29.5L33 33L24 42Z" fill="#FACC15" />
    </svg>
    <span className="text-sm sm:text-base font-extrabold tracking-[0.18em] text-amber-300">BINANCE</span>
  </div>
);

export const RedTopBrandMark: React.FC = () => (
  <div className="flex items-center gap-2 scale-90 sm:scale-100">
    <svg viewBox="0 0 48 48" className="w-8 h-8 sm:w-9 sm:h-9" fill="none" aria-hidden="true">
      <path
        d="M36 10C22 8 10 16 10 26C10 35 20 40 34 38C22 36 17 31 17 25C17 18 24 13 36 10Z"
        fill="#EF4444"
      />
      <path
        d="M39 16C29 15 22 19 22 25C22 30 27 33 36 33C29 31 26 28 26 24.5C26 20.5 31 18 39 16Z"
        fill="#F87171"
      />
    </svg>
    <span className="text-lg sm:text-2xl font-extrabold tracking-tight text-red-500">
      RedTop<sup className="text-[9px] font-semibold ml-0.5 text-red-400">TM</sup>
    </span>
  </div>
);

export const BankPaymentBrandMark: React.FC = () => (
  <div className="flex flex-col items-center gap-0.5 scale-90 sm:scale-100">
    <svg viewBox="0 0 56 44" className="w-9 h-7 sm:w-11 sm:h-9" fill="none" aria-hidden="true">
      <polygon points="28,3 4,15 52,15" fill="#FEF08A" />
      <rect x="6" y="16" width="44" height="3" fill="#FDE047" />
      <rect x="11" y="20" width="5" height="15" fill="#CBD5E1" />
      <rect x="21" y="20" width="5" height="15" fill="#E2E8F0" />
      <rect x="30" y="20" width="5" height="15" fill="#E2E8F0" />
      <rect x="40" y="20" width="5" height="15" fill="#CBD5E1" />
      <rect x="5" y="36" width="46" height="4" rx="1" fill="#FEF08A" />
    </svg>
    <span className="text-xs sm:text-base font-bold text-amber-100 whitespace-nowrap">Bank Payment</span>
  </div>
);
