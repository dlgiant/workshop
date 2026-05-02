import { AnimationFrame } from './AnimationFrame';

export function CompositeMosaic() {
  return (
    <AnimationFrame
      title="Captura em mosaico"
      desc="Quatro fotos em uma grade dois por dois aparecem em sequência. Em seguida, uma moldura externa as envolve, representando a imagem composta final em alta resolução."
      className="anim-mosaic"
    >
      <rect
        className="mosaic-frame mosaic-frame--1"
        x="50"
        y="34"
        width="118"
        height="56"
        fill="#ece7dc"
        stroke="#1a1a1a"
        strokeWidth="1.5"
      />
      <rect
        className="mosaic-frame mosaic-frame--2"
        x="170"
        y="34"
        width="118"
        height="56"
        fill="#ece7dc"
        stroke="#1a1a1a"
        strokeWidth="1.5"
      />
      <rect
        className="mosaic-frame mosaic-frame--3"
        x="50"
        y="92"
        width="118"
        height="56"
        fill="#ece7dc"
        stroke="#1a1a1a"
        strokeWidth="1.5"
      />
      <rect
        className="mosaic-frame mosaic-frame--4"
        x="170"
        y="92"
        width="118"
        height="56"
        fill="#ece7dc"
        stroke="#1a1a1a"
        strokeWidth="1.5"
      />

      <circle className="mosaic-frame mosaic-frame--1" cx="90" cy="62" r="8" fill="#1a1a1a" opacity="0.5" />
      <rect
        className="mosaic-frame mosaic-frame--2"
        x="200"
        y="50"
        width="40"
        height="20"
        fill="#e07856"
        opacity="0.7"
      />
      <path
        className="mosaic-frame mosaic-frame--3"
        d="M 70 130 Q 100 110 130 125"
        fill="none"
        stroke="#1a1a1a"
        strokeWidth="2"
        opacity="0.5"
      />
      <circle className="mosaic-frame mosaic-frame--4" cx="240" cy="120" r="6" fill="#1a1a1a" opacity="0.5" />
      <rect
        className="mosaic-frame mosaic-frame--4"
        x="200"
        y="105"
        width="20"
        height="6"
        fill="#1a1a1a"
        opacity="0.5"
      />

      <rect
        className="mosaic-outline"
        x="46"
        y="30"
        width="246"
        height="124"
        rx="2"
        fill="none"
        stroke="#e07856"
        strokeWidth="2"
        strokeDasharray="740"
      />
    </AnimationFrame>
  );
}
