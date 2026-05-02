import { AnimationFrame } from './AnimationFrame';

export function Lighting() {
  return (
    <AnimationFrame
      title="Luz com o que você tem"
      desc="O sol entra de lado por uma janela e ilumina uma pessoa em frente; uma sombra suave aparece no chão do lado oposto."
      className="anim-light"
    >
      <rect x="30" y="30" width="110" height="110" fill="#f4f1ea" stroke="#1a1a1a" strokeWidth="2" />
      <line x1="85" y1="30" x2="85" y2="140" stroke="#1a1a1a" strokeWidth="1" />
      <line x1="30" y1="85" x2="140" y2="85" stroke="#1a1a1a" strokeWidth="1" />
      <g className="light-sun">
        <circle cx="110" cy="70" r="10" fill="#e07856" />
        <g stroke="#e07856" strokeWidth="1.6" strokeLinecap="round">
          <line x1="110" y1="50" x2="110" y2="56" />
          <line x1="110" y1="84" x2="110" y2="90" />
          <line x1="90" y1="70" x2="96" y2="70" />
          <line x1="124" y1="70" x2="130" y2="70" />
          <line x1="95.5" y1="55.5" x2="100" y2="60" />
          <line x1="120" y1="80" x2="124.5" y2="84.5" />
          <line x1="95.5" y1="84.5" x2="100" y2="80" />
          <line x1="120" y1="60" x2="124.5" y2="55.5" />
        </g>
      </g>
      <line
        className="light-rim"
        x1="146"
        y1="80"
        x2="180"
        y2="80"
        stroke="#e07856"
        strokeWidth="1.5"
        strokeDasharray="2 4"
      />
      <line
        className="light-rim"
        x1="146"
        y1="104"
        x2="180"
        y2="104"
        stroke="#e07856"
        strokeWidth="1.5"
        strokeDasharray="2 4"
      />
      <line
        className="light-rim"
        x1="146"
        y1="128"
        x2="180"
        y2="128"
        stroke="#e07856"
        strokeWidth="1.5"
        strokeDasharray="2 4"
      />
      <circle cx="212" cy="74" r="12" fill="#1a1a1a" />
      <path
        d="M 184 142 c 0 -22 12 -36 28 -36 c 16 0 28 14 28 36 z"
        fill="#1a1a1a"
      />
      <path
        className="light-rim"
        d="M 200 74 a 12 12 0 0 1 4 -11"
        fill="none"
        stroke="#e07856"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        className="light-rim"
        d="M 188 132 q -2 -18 6 -28"
        fill="none"
        stroke="#e07856"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <ellipse
        className="light-shadow"
        cx="246"
        cy="146"
        rx="38"
        ry="5"
        fill="#1a1a1a"
      />
    </AnimationFrame>
  );
}
