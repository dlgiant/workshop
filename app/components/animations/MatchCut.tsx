import { AnimationFrame } from './AnimationFrame';

export function MatchCut() {
  return (
    <AnimationFrame
      title="Cortes no movimento e em J"
      desc="Uma forma se move da esquerda, atravessa a linha do corte e continua no quadro seguinte. A onda sonora começa antes do corte."
      className="anim-cut"
    >
      <rect x="32" y="40" width="120" height="68" rx="4" fill="#ece7dc" stroke="#1a1a1a" strokeWidth="2" />
      <rect x="168" y="40" width="120" height="68" rx="4" fill="#ece7dc" stroke="#1a1a1a" strokeWidth="2" />
      <line x1="160" y1="32" x2="160" y2="116" stroke="#1a1a1a" strokeWidth="2" strokeDasharray="3 3" />
      <circle className="cut-shape" cx="120" cy="74" r="14" fill="#e07856" />
      <line x1="32" y1="138" x2="288" y2="138" stroke="#d8d2c4" strokeWidth="1" />
      <path
        className="cut-wave"
        d="M 32 138 q 8 -8 16 0 t 16 0 t 16 4 t 16 -4 t 16 0 t 16 -8 t 16 8 t 16 0 t 16 -4 t 16 4 t 16 0 t 16 -2 t 16 2 t 16 0 t 16 0"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="1.5"
      />
    </AnimationFrame>
  );
}
