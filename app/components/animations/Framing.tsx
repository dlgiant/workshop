import { AnimationFrame } from './AnimationFrame';

export function Framing() {
  return (
    <AnimationFrame
      title="Enquadramento e regra dos terços"
      desc="O produto começa centralizado e desliza até uma das interseções da grade da regra dos terços."
      className="anim-frame"
    >
      <rect x="40" y="20" width="240" height="140" fill="none" stroke="#1a1a1a" strokeWidth="2" />
      <line x1="120" y1="20" x2="120" y2="160" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="200" y1="20" x2="200" y2="160" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="40" y1="66" x2="280" y2="66" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="40" y1="113" x2="280" y2="113" stroke="#d8d2c4" strokeWidth="1" />
      <circle className="frame-target" cx="200" cy="66" r="6" fill="none" stroke="#e07856" strokeWidth="2" />
      <circle cx="200" cy="113" r="4" fill="none" stroke="#e07856" strokeWidth="1.5" opacity="0.5" />
      <circle cx="120" cy="66" r="4" fill="none" stroke="#e07856" strokeWidth="1.5" opacity="0.5" />
      <circle cx="120" cy="113" r="4" fill="none" stroke="#e07856" strokeWidth="1.5" opacity="0.5" />
      <rect className="frame-product" x="190" y="56" width="22" height="22" rx="3" fill="#e07856" />
    </AnimationFrame>
  );
}
