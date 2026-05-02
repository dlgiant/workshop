import { AnimationFrame } from './AnimationFrame';

export function Reveal() {
  return (
    <AnimationFrame
      title="A aproximação"
      desc="A câmera avança no trilho enquanto o produto cresce dentro do quadro."
      className="anim-reveal"
    >
      <line x1="20" y1="120" x2="300" y2="120" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="20" y1="135" x2="300" y2="135" stroke="#d8d2c4" strokeWidth="1" />
      <g className="reveal-camera">
        <rect x="40" y="100" width="40" height="28" rx="3" fill="#1a1a1a" />
        <circle cx="60" cy="114" r="6" fill="#e07856" />
      </g>
      <rect x="200" y="60" width="80" height="80" rx="6" fill="none" stroke="#1a1a1a" strokeWidth="2" />
      <circle className="reveal-product" cx="240" cy="100" r="22" fill="#e07856" />
    </AnimationFrame>
  );
}
