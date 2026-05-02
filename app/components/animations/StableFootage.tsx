import { AnimationFrame } from './AnimationFrame';

export function StableFootage() {
  return (
    <AnimationFrame
      title="Imagem estável"
      desc="Uma câmera treme até três pontos de apoio (cotovelos e tripé) aparecerem; aí a imagem firma."
      className="anim-stable"
    >
      <g className="stable-camera">
        <rect
          x="118"
          y="58"
          width="84"
          height="58"
          rx="6"
          fill="none"
          stroke="#1a1a1a"
          strokeWidth="2"
        />
        <circle cx="160" cy="87" r="14" fill="none" stroke="#1a1a1a" strokeWidth="2" />
        <circle cx="160" cy="87" r="6" fill="#e07856" />
      </g>
      <line x1="100" y1="140" x2="220" y2="140" stroke="#d8d2c4" strokeWidth="1" />
      <circle className="stable-dot stable-dot--1" cx="120" cy="140" r="4" fill="#e07856" />
      <circle className="stable-dot stable-dot--2" cx="160" cy="140" r="4" fill="#e07856" />
      <circle className="stable-dot stable-dot--3" cx="200" cy="140" r="4" fill="#e07856" />
      <line x1="120" y1="140" x2="160" y2="156" stroke="#1a1a1a" strokeWidth="1.5" />
      <line x1="200" y1="140" x2="160" y2="156" stroke="#1a1a1a" strokeWidth="1.5" />
    </AnimationFrame>
  );
}
