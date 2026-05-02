import { AnimationFrame } from './AnimationFrame';

export function Orientation() {
  return (
    <AnimationFrame
      title="Vertical ou horizontal"
      desc="Três quadros se alternam em destaque: vertical para Reels e Stories, quadrado para o feed, horizontal para o YouTube."
      className="anim-orient"
    >
      <rect
        className="orient-vertical"
        x="40"
        y="35"
        width="50"
        height="110"
        rx="4"
        fill="transparent"
        stroke="#1a1a1a"
        strokeWidth="2"
      />
      <text
        x="65"
        y="98"
        textAnchor="middle"
        fontSize="11"
        fontFamily="var(--font-sans), sans-serif"
        fontWeight="500"
        fill="#1a1a1a"
      >
        Reels
      </text>
      <text
        x="65"
        y="160"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-sans), sans-serif"
        fill="#4a4a4a"
      >
        9:16
      </text>
      <rect
        className="orient-square"
        x="115"
        y="55"
        width="70"
        height="70"
        rx="4"
        fill="transparent"
        stroke="#1a1a1a"
        strokeWidth="2"
      />
      <text
        x="150"
        y="95"
        textAnchor="middle"
        fontSize="11"
        fontFamily="var(--font-sans), sans-serif"
        fontWeight="500"
        fill="#1a1a1a"
      >
        Feed
      </text>
      <text
        x="150"
        y="160"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-sans), sans-serif"
        fill="#4a4a4a"
      >
        1:1
      </text>
      <rect
        className="orient-wide"
        x="205"
        y="60"
        width="80"
        height="60"
        rx="4"
        fill="transparent"
        stroke="#1a1a1a"
        strokeWidth="2"
      />
      <text
        x="245"
        y="95"
        textAnchor="middle"
        fontSize="11"
        fontFamily="var(--font-sans), sans-serif"
        fontWeight="500"
        fill="#1a1a1a"
      >
        YouTube
      </text>
      <text
        x="245"
        y="160"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-sans), sans-serif"
        fill="#4a4a4a"
      >
        16:9
      </text>
    </AnimationFrame>
  );
}
