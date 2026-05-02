import { AnimationFrame } from './AnimationFrame';

export function HeroShot() {
  return (
    <AnimationFrame
      title="O plano principal"
      desc="O quadro trava; em seguida aparecem, em sequência, a luz principal, a luz de preenchimento, o produto e a sombra de apoio."
      className="anim-hero"
    >
      <rect
        className="hero-element hero-element--1"
        x="40"
        y="20"
        width="240"
        height="140"
        rx="6"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="2"
      />
      <circle
        className="hero-element hero-element--2"
        cx="80"
        cy="55"
        r="14"
        fill="#e07856"
      />
      <circle
        className="hero-element hero-element--3"
        cx="240"
        cy="55"
        r="10"
        fill="none"
        stroke="#e07856"
        strokeWidth="2"
      />
      <rect
        className="hero-element hero-element--4"
        x="140"
        y="80"
        width="40"
        height="60"
        rx="3"
        fill="#1a1a1a"
      />
      <ellipse
        className="hero-element hero-element--5"
        cx="160"
        cy="148"
        rx="42"
        ry="4"
        fill="#1a1a1a"
        opacity="0.2"
      />
      <line
        x1="92"
        y1="64"
        x2="138"
        y2="92"
        stroke="#d8d2c4"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <line
        x1="228"
        y1="62"
        x2="182"
        y2="92"
        stroke="#d8d2c4"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
    </AnimationFrame>
  );
}
