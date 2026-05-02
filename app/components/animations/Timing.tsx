import { AnimationFrame } from './AnimationFrame';

export function Timing() {
  return (
    <AnimationFrame
      title="Quando filmar o depois"
      desc="Linha do tempo entre o procedimento e o registro do resultado. Uma barra avança até o dia certo, marcado em destaque."
      className="anim-timing"
    >
      <text
        x="50"
        y="50"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-sans), sans-serif"
        fill="#4a4a4a"
      >
        procedimento
      </text>
      <text
        x="270"
        y="50"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-sans), sans-serif"
        fontWeight="500"
        fill="#e07856"
      >
        depois
      </text>
      <line x1="50" y1="92" x2="270" y2="92" stroke="#d8d2c4" strokeWidth="2" />
      <line
        className="timing-progress"
        x1="50"
        y1="92"
        x2="270"
        y2="92"
        stroke="#e07856"
        strokeWidth="2"
        strokeDasharray="220"
      />
      <circle cx="50" cy="92" r="7" fill="#1a1a1a" />
      <circle cx="160" cy="92" r="5" fill="#f4f1ea" stroke="#1a1a1a" strokeWidth="1.5" />
      <circle cx="270" cy="92" r="9" fill="#e07856" />
      <text
        x="50"
        y="116"
        textAnchor="middle"
        fontSize="10"
        fontFamily="var(--font-sans), sans-serif"
        fill="#4a4a4a"
      >
        dia 0
      </text>
      <text
        x="160"
        y="116"
        textAnchor="middle"
        fontSize="10"
        fontFamily="var(--font-sans), sans-serif"
        fill="#4a4a4a"
      >
        dia 7
      </text>
      <text
        x="270"
        y="116"
        textAnchor="middle"
        fontSize="10"
        fontFamily="var(--font-sans), sans-serif"
        fontWeight="500"
        fill="#e07856"
      >
        dia 14
      </text>
    </AnimationFrame>
  );
}
