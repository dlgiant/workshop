import { AnimationFrame } from './AnimationFrame';

export function GlassReflection() {
  return (
    <AnimationFrame
      title="Reflexo em obras com vidro"
      desc="Uma pintura emoldurada com reflexo de janela visível na frente. Um filtro polarizador gira ao lado e o reflexo desaparece, revelando a obra inteira."
      className="anim-reflection"
    >
      <rect x="50" y="30" width="200" height="120" fill="#ece7dc" stroke="#1a1a1a" strokeWidth="2" />

      <circle cx="92" cy="72" r="14" fill="#1a1a1a" opacity="0.55" />
      <rect x="130" y="100" width="56" height="22" fill="#e07856" opacity="0.7" />
      <path
        d="M 150 50 Q 170 62 190 50 T 230 70"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="2"
        opacity="0.55"
      />
      <circle cx="206" cy="118" r="6" fill="#1a1a1a" opacity="0.55" />

      <polygon
        className="reflection"
        points="56,36 138,36 116,96 70,96"
        fill="#f4f1ea"
      />

      <g className="polarizer">
        <circle cx="290" cy="90" r="14" fill="none" stroke="#e07856" strokeWidth="2" />
        <line x1="280" y1="90" x2="300" y2="90" stroke="#e07856" strokeWidth="2" strokeLinecap="round" />
      </g>
    </AnimationFrame>
  );
}
