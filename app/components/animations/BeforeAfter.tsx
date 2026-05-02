import { AnimationFrame } from './AnimationFrame';

export function BeforeAfter() {
  return (
    <AnimationFrame
      title="Padronização do antes e depois"
      desc="Dois quadros verticais 9 por 16 lado a lado, com a grade da regra dos terços visível em cada um. Uma linha de referência cruza as duas fotos no nível dos olhos para mostrar que o ângulo, a distância e o enquadramento são iguais."
      className="anim-beforeafter"
    >
      <text
        x="112"
        y="20"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-sans), sans-serif"
        fontWeight="500"
        fill="#4a4a4a"
      >
        antes
      </text>
      <text
        className="ba-after-label"
        x="208"
        y="20"
        textAnchor="middle"
        fontSize="9"
        fontFamily="var(--font-sans), sans-serif"
        fontWeight="500"
        fill="#4a4a4a"
      >
        depois
      </text>

      <rect x="76" y="26" width="72" height="128" rx="6" fill="#ece7dc" stroke="#1a1a1a" strokeWidth="2" />
      <line x1="100" y1="26" x2="100" y2="154" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="124" y1="26" x2="124" y2="154" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="76" y1="69" x2="148" y2="69" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="76" y1="111" x2="148" y2="111" stroke="#d8d2c4" strokeWidth="1" />
      <circle cx="112" cy="69" r="12" fill="#1a1a1a" />
      <path d="M 87 154 c 0 -56 12 -70 25 -70 c 13 0 25 14 25 70 z" fill="#1a1a1a" />

      <line x1="160" y1="18" x2="160" y2="162" stroke="#1a1a1a" strokeWidth="2" strokeDasharray="3 3" />

      <rect x="172" y="26" width="72" height="128" rx="6" fill="#ece7dc" stroke="#1a1a1a" strokeWidth="2" />
      <line x1="196" y1="26" x2="196" y2="154" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="220" y1="26" x2="220" y2="154" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="172" y1="69" x2="244" y2="69" stroke="#d8d2c4" strokeWidth="1" />
      <line x1="172" y1="111" x2="244" y2="111" stroke="#d8d2c4" strokeWidth="1" />
      <circle cx="208" cy="69" r="12" fill="#1a1a1a" />
      <path d="M 183 154 c 0 -56 12 -70 25 -70 c 13 0 25 14 25 70 z" fill="#1a1a1a" />

      <line
        className="ba-align"
        x1="76"
        y1="69"
        x2="244"
        y2="69"
        stroke="#e07856"
        strokeWidth="1.5"
        strokeDasharray="168"
      />
    </AnimationFrame>
  );
}
