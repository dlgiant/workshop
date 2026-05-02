import { AnimationFrame } from './AnimationFrame';

export function BRoll() {
  return (
    <AnimationFrame
      title="Loop de B-roll"
      desc="Três pequenos quadros pulsam em sequência, representando planos curtos de detalhe que se alternam em loop."
      className="anim-broll"
    >
      <g className="broll-frame broll-frame--1">
        <rect x="32" y="55" width="76" height="70" rx="6" fill="#ece7dc" stroke="#1a1a1a" strokeWidth="2" />
        <circle cx="55" cy="80" r="6" fill="#e07856" />
        <circle cx="80" cy="100" r="6" fill="#1a1a1a" />
      </g>
      <g className="broll-frame broll-frame--2">
        <rect x="122" y="55" width="76" height="70" rx="6" fill="#ece7dc" stroke="#1a1a1a" strokeWidth="2" />
        <path d="M 138 95 Q 160 70 182 95 Q 160 120 138 95" fill="#e07856" />
      </g>
      <g className="broll-frame broll-frame--3">
        <rect x="212" y="55" width="76" height="70" rx="6" fill="#ece7dc" stroke="#1a1a1a" strokeWidth="2" />
        <line x1="225" y1="105" x2="275" y2="75" stroke="#1a1a1a" strokeWidth="2" />
        <line x1="230" y1="115" x2="270" y2="85" stroke="#e07856" strokeWidth="2" />
      </g>
      <path
        d="M 95 145 Q 160 160 225 145"
        fill="none"
        stroke="#d8d2c4"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
    </AnimationFrame>
  );
}
