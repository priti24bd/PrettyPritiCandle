import { useId } from 'react';

interface CandleArtworkProps {
  id: string;
  className?: string;
  animateFlame?: boolean;
}

export function CandleArtwork({ id, className = '', animateFlame = true }: CandleArtworkProps) {
  const uid = useId().replace(/:/g, '');
  const flameClass = animateFlame ? 'flame-flicker' : '';

  const renderFlame = (cx: number, cy: number) => (
    <g>
      <circle cx={cx} cy={cy - 10} r={34} fill={`url(#halo-${uid})`} />
      <path d={`M${cx} ${cy + 6}v-10`} stroke="#3F2836" strokeWidth="2.5" strokeLinecap="round" />
      <g className={flameClass}>
        <path
          d={`M${cx} ${cy - 34}C${cx + 13} ${cy - 14} ${cx + 9} ${cy - 2} ${cx} ${cy - 2}S${cx - 13} ${cy - 14} ${cx} ${cy - 34}z`}
          fill={`url(#flame-${uid})`}
        />
        <ellipse cx={cx} cy={cy - 9} rx="4" ry="7" fill="#FFF4BF" opacity="0.95" />
      </g>
    </g>
  );

  const sharedDefs = (
    <defs>
      <radialGradient id={`halo-${uid}`}>
        <stop offset="0%" stopColor="#FFD978" stopOpacity="0.82" />
        <stop offset="55%" stopColor="#F5A623" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#FFD978" stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`flame-${uid}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFD25A" />
        <stop offset="100%" stopColor="#E67E17" />
      </linearGradient>
      <radialGradient id={`shadow-${uid}`}>
        <stop offset="0%" stopColor="#321328" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#321328" stopOpacity="0" />
      </radialGradient>
    </defs>
  );

  if (id === 'lavender-calm' || id === 'rose-blush') {
    const isLavender = id === 'lavender-calm';
    const bg = isLavender ? '#EFEAF8' : '#F9EBF1';
    const c1 = isLavender ? '#A68EE0' : '#E778AC';
    const c2 = isLavender ? '#CFC0F6' : '#F8BED8';
    const c3 = isLavender ? '#7B61BF' : '#BF417B';
    const rim = isLavender ? '#FAF7FF' : '#FFF7FA';
    const labelAccent = isLavender ? '#7B468E' : '#9E3167';

    return (
      <svg
        viewBox="0 0 240 200"
        className={className}
        role="img"
        aria-label={isLavender ? 'Illustration of Lavender Calm soy jar candle' : 'Illustration of Rose Blush soy jar candle'}
      >
        {sharedDefs}
        <defs>
          <linearGradient id={`jar-${uid}`} x1="0" x2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="38%" stopColor={c2} />
            <stop offset="100%" stopColor={c3} />
          </linearGradient>
          <linearGradient id={`glass-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="240" height="200" fill={bg} />
        <ellipse cx="120" cy="176" rx="72" ry="12" fill={`url(#shadow-${uid})`} />

        {/* Subtle botanical sprig accent */}
        <path
          d="M52 166 Q44 134 56 106"
          fill="none"
          stroke={c3}
          strokeWidth="1.5"
          strokeOpacity="0.35"
        />
        <ellipse cx="48" cy="134" rx="4" ry="7" transform="rotate(-24 48 134)" fill={c1} opacity="0.4" />
        <ellipse cx="56" cy="118" rx="4" ry="7" transform="rotate(18 56 118)" fill={c1} opacity="0.4" />

        {/* Candle jar body */}
        <path d="M74 82V156Q74 175 120 175T166 156V82z" fill={`url(#jar-${uid})`} />
        <ellipse cx="120" cy="82" rx="46" ry="11" fill={rim} />
        <ellipse cx="120" cy="83" rx="41" ry="8.5" fill="#FFFDF9" opacity="0.85" />

        {/* Glass reflection */}
        <path d="M84 92V156" stroke={`url(#glass-${uid})`} strokeWidth="6" strokeLinecap="round" />
        <path d="M154 94V154" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.22" strokeLinecap="round" />

        {/* Woven paper apothecary label */}
        <rect x="90" y="106" width="60" height="42" rx="4" fill="#FFFDF9" stroke={c3} strokeOpacity="0.18" />
        <line x1="98" y1="114" x2="142" y2="114" stroke={labelAccent} strokeOpacity="0.25" strokeWidth="1" />
        <text
          x="120"
          y="128"
          textAnchor="middle"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontSize="12.5"
          fontWeight="700"
          fill={labelAccent}
        >
          Pretty Priti
        </text>
        <text
          x="120"
          y="139"
          textAnchor="middle"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="6.5"
          letterSpacing="1.2"
          fill="#6B4A5F"
        >
          {isLavender ? 'LAVENDER' : 'ROSE BLUSH'}
        </text>

        {renderFlame(120, 78)}
      </svg>
    );
  }

  if (id === 'pink-bloom' || id === 'lilac-lotus') {
    const isPink = id === 'pink-bloom';
    const bg = isPink ? '#EDF4E4' : '#E9F1FA';
    const p1 = isPink ? '#E574AA' : '#9B83DA';
    const p2 = isPink ? '#FAD1E3' : '#D9CEF9';
    const p3 = isPink ? '#C9487A' : '#7458BC';
    const core = isPink ? '#F9C97B' : '#FFE08A';

    return (
      <svg
        viewBox="0 0 240 200"
        className={className}
        role="img"
        aria-label={isPink ? 'Illustration of Pink Bloom flower candle' : 'Illustration of Lilac Lotus flower candle'}
      >
        {sharedDefs}
        <defs>
          <linearGradient id={`petal-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p2} />
            <stop offset="55%" stopColor={p1} />
            <stop offset="100%" stopColor={p3} />
          </linearGradient>
        </defs>
        <rect width="240" height="200" fill={bg} />
        <ellipse cx="120" cy="176" rx="74" ry="12" fill={`url(#shadow-${uid})`} />

        {/* Subtle ceramic saucer base */}
        <ellipse cx="120" cy="164" rx="60" ry="11" fill="#FFFDF9" stroke="#321328" strokeOpacity="0.08" />

        {/* Layered wax petals */}
        <g transform="translate(20 48) scale(1 0.66)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="100"
              cy="97"
              rx="22"
              ry="39"
              fill={`url(#petal-${uid})`}
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="1.2"
              transform={`rotate(${deg} 100 128)`}
            />
          ))}
        </g>

        <ellipse cx="120" cy="133" rx="28" ry="19" fill={core} />
        <ellipse cx="120" cy="131" rx="22" ry="14" fill="#FFF4CE" opacity="0.55" />
        {renderFlame(120, 126)}
      </svg>
    );
  }

  if (id === 'sunny-mango') {
    return (
      <svg
        viewBox="0 0 240 200"
        className={className}
        role="img"
        aria-label="Illustration of Sunny Mango fruit candle"
      >
        {sharedDefs}
        <defs>
          <linearGradient id={`mango-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE174" />
            <stop offset="45%" stopColor="#F6AE2D" />
            <stop offset="100%" stopColor="#E16818" />
          </linearGradient>
        </defs>
        <rect width="240" height="200" fill="#EEF5E4" />
        <ellipse cx="120" cy="176" rx="68" ry="11" fill={`url(#shadow-${uid})`} />

        {/* Sculpted mango silhouette */}
        <path
          d="M132 70C190 74 190 172 118 176C60 178 60 124 88 100Q110 70 132 70z"
          fill={`url(#mango-${uid})`}
        />
        <path d="M92 108Q78 134 94 156" fill="none" stroke="#FFF9D6" strokeWidth="4" strokeOpacity="0.45" strokeLinecap="round" />

        {/* Mango leaf */}
        <path d="M136 74q22-32 50-14q-22 30-50 14z" fill="#5B8F22" />
        <path d="M138 73q22-14 43-12" fill="none" stroke="#A6D46A" strokeWidth="1.2" opacity="0.6" />

        {renderFlame(128, 68)}
      </svg>
    );
  }

  if (id === 'orange-glow') {
    const dimples: Array<[number, number]> = [];
    for (let x = 84; x <= 156; x += 14) {
      for (let y = 104; y <= 156; y += 14) {
        const dx = x - 120;
        const dy = y - 126;
        if (dx * dx + dy * dy < 42 * 42) {
          dimples.push([x, y]);
        }
      }
    }
    return (
      <svg
        viewBox="0 0 240 200"
        className={className}
        role="img"
        aria-label="Illustration of Orange Glow fruit candle"
      >
        {sharedDefs}
        <defs>
          <radialGradient id={`orange-${uid}`} cx="38%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFC86B" />
            <stop offset="50%" stopColor="#F58A1F" />
            <stop offset="100%" stopColor="#CF5B0A" />
          </radialGradient>
        </defs>
        <rect width="240" height="200" fill="#FAF0DF" />
        <ellipse cx="120" cy="176" rx="64" ry="11" fill={`url(#shadow-${uid})`} />

        <circle cx="120" cy="126" r="50" fill={`url(#orange-${uid})`} />
        {dimples.map(([x, y], idx) => (
          <circle key={idx} cx={x} cy={y} r="1.35" fill="#A64908" opacity="0.42" />
        ))}
        <path d="M125 78q24-22 42-4q-22 22-42 4z" fill="#3D7015" />
        <path d="M127 77q18-10 34-4" fill="none" stroke="#8FBF5E" strokeWidth="1.2" opacity="0.55" />

        {renderFlame(118, 74)}
      </svg>
    );
  }

  const isBoy = id === 'little-boy';
  const bg = isBoy ? '#E8F2FB' : '#F9EBF1';
  const coat1 = isBoy ? '#8CC0F2' : '#F7B2D1';
  const coat2 = isBoy ? '#4F95DD' : '#E879AE';
  const coat3 = isBoy ? '#2A6CB0' : '#C4447F';

  return (
    <svg
      viewBox="0 0 240 200"
      className={className}
      role="img"
      aria-label={isBoy ? 'Illustration of Little Boy character candle' : 'Illustration of Little Girl character candle'}
    >
      {sharedDefs}
      <defs>
        <linearGradient id={`char-${uid}`} x1="0" x2="1">
          <stop offset="0%" stopColor={coat2} />
          <stop offset="42%" stopColor={coat1} />
          <stop offset="100%" stopColor={coat3} />
        </linearGradient>
      </defs>
      <rect width="240" height="200" fill={bg} />
      <ellipse cx="120" cy="176" rx="64" ry="11" fill={`url(#shadow-${uid})`} />

      {isBoy ? (
        <path d="M88 176Q88 116 120 116T152 176z" fill={`url(#char-${uid})`} />
      ) : (
        <>
          <path d="M88 176L107 118H133L152 176z" fill={`url(#char-${uid})`} />
          <circle cx="83" cy="88" r="14" fill="#633806" />
          <circle cx="157" cy="88" r="14" fill="#633806" />
        </>
      )}

      <circle cx="120" cy="90" r="36" fill="#F5C4B3" />
      <path d="M84 88Q86 52 120 52T156 88Q136 66 84 88z" fill="#633806" />
      <circle cx="107" cy="94" r="3" fill="#2C2C2A" />
      <circle cx="133" cy="94" r="3" fill="#2C2C2A" />
      <circle cx="99" cy="101" r="4.5" fill="#E88B84" opacity="0.4" />
      <circle cx="141" cy="101" r="4.5" fill="#E88B84" opacity="0.4" />
      <path d="M109 108q11 9 22 0" stroke="#993C1D" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {renderFlame(120, 49)}
    </svg>
  );
}
