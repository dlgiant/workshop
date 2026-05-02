import { botoxDeepDive, type BotoxAspect } from '@/content/cases';

const FONT = 'var(--font-sans), sans-serif';

function AngleDiagram() {
  return (
    <svg
      viewBox="0 0 240 140"
      className="h-auto w-full"
      role="img"
      aria-label="Duas faces frontais lado a lado: uma em repouso e outra com sobrancelhas levantadas, mostrando que ambas as expressões devem ser fotografadas."
    >
      <circle cx="80" cy="58" r="22" fill="#1a1a1a" />
      <line x1="68" y1="51" x2="76" y2="51" stroke="#ece7dc" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="84" y1="51" x2="92" y2="51" stroke="#ece7dc" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="72" cy="59" r="1.5" fill="#ece7dc" />
      <circle cx="88" cy="59" r="1.5" fill="#ece7dc" />
      <line x1="74" y1="69" x2="86" y2="69" stroke="#ece7dc" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 52 130 c 0 -32 12 -42 28 -42 c 16 0 28 10 28 42 z" fill="#1a1a1a" />
      <text
        x="80"
        y="138"
        textAnchor="middle"
        fontSize="10"
        fontFamily={FONT}
        fontWeight="500"
        fill="#1a1a1a"
      >
        repouso
      </text>

      <circle cx="160" cy="58" r="22" fill="#1a1a1a" />
      <path d="M 148 53 q 4 -5 8 0" fill="none" stroke="#ece7dc" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M 164 53 q 4 -5 8 0" fill="none" stroke="#ece7dc" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="152" cy="61" r="1.5" fill="#ece7dc" />
      <circle cx="168" cy="61" r="1.5" fill="#ece7dc" />
      <line x1="151" y1="42" x2="169" y2="42" stroke="#e07856" strokeWidth="1.2" strokeDasharray="2 2" />
      <line x1="154" y1="71" x2="166" y2="71" stroke="#ece7dc" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M 132 130 c 0 -32 12 -42 28 -42 c 16 0 28 10 28 42 z" fill="#1a1a1a" />
      <text
        x="160"
        y="138"
        textAnchor="middle"
        fontSize="10"
        fontFamily={FONT}
        fontWeight="500"
        fill="#e07856"
      >
        expressão
      </text>
    </svg>
  );
}

function DistanceDiagram() {
  return (
    <svg
      viewBox="0 0 240 140"
      className="h-auto w-full"
      role="img"
      aria-label="Esquema mostrando um celular à esquerda com a câmera traseira voltada para um rosto à direita, separados por uma medida de 50 a 70 centímetros."
    >
      <rect x="20" y="40" width="24" height="52" rx="3" fill="#1a1a1a" />
      <circle cx="32" cy="54" r="4" fill="#e07856" />
      <text
        x="32"
        y="108"
        textAnchor="middle"
        fontSize="9"
        fontFamily={FONT}
        fontWeight="500"
        fill="#4a4a4a"
      >
        câmera traseira
      </text>

      <line x1="50" y1="66" x2="170" y2="66" stroke="#e07856" strokeWidth="1.5" strokeDasharray="3 3" />
      <line x1="50" y1="60" x2="50" y2="72" stroke="#e07856" strokeWidth="1.5" />
      <line x1="170" y1="60" x2="170" y2="72" stroke="#e07856" strokeWidth="1.5" />
      <text
        x="110"
        y="56"
        textAnchor="middle"
        fontSize="14"
        fontFamily={FONT}
        fontWeight="600"
        fill="#e07856"
      >
        50–70 cm
      </text>

      <circle cx="200" cy="54" r="20" fill="#1a1a1a" />
      <path d="M 172 130 c 0 -32 12 -42 28 -42 c 16 0 28 10 28 42 z" fill="#1a1a1a" />
    </svg>
  );
}

function LightDiagram() {
  return (
    <svg
      viewBox="0 0 240 140"
      className="h-auto w-full"
      role="img"
      aria-label="Três rostos lado a lado mostrando luz vinda de três direções diferentes: frontal (correto, com brilho na frente), de cima (errado, com olheiras escuras) e lateral (errado, com metade da face em sombra)."
    >
      <circle cx="40" cy="22" r="5" fill="#e07856" />
      <g stroke="#e07856" strokeWidth="1.2" strokeLinecap="round">
        <line x1="40" y1="14" x2="40" y2="16" />
        <line x1="32" y1="22" x2="34" y2="22" />
        <line x1="46" y1="22" x2="48" y2="22" />
        <line x1="34.5" y1="16.5" x2="36" y2="18" />
        <line x1="44" y1="18" x2="45.5" y2="16.5" />
      </g>
      <line x1="40" y1="29" x2="40" y2="36" stroke="#e07856" strokeWidth="1.2" strokeDasharray="2 2" />
      <circle cx="40" cy="58" r="20" fill="#1a1a1a" />
      <path d="M 16 130 c 0 -28 10 -42 24 -42 c 14 0 24 14 24 42 z" fill="#1a1a1a" />
      <path d="M 26 50 a 20 20 0 0 1 28 0" fill="none" stroke="#e07856" strokeWidth="2.4" strokeLinecap="round" />
      <text
        x="40"
        y="138"
        textAnchor="middle"
        fontSize="10"
        fontFamily={FONT}
        fontWeight="500"
        fill="#e07856"
      >
        frontal
      </text>

      <g transform="translate(80, 0)">
        <circle cx="40" cy="14" r="4" fill="#4a4a4a" />
        <line x1="40" y1="20" x2="40" y2="36" stroke="#4a4a4a" strokeWidth="1.2" strokeDasharray="2 2" />
        <circle cx="40" cy="58" r="20" fill="#1a1a1a" />
        <path d="M 16 130 c 0 -28 10 -42 24 -42 c 14 0 24 14 24 42 z" fill="#1a1a1a" />
        <ellipse cx="33" cy="61" rx="3" ry="2.2" fill="#000" opacity="0.55" />
        <ellipse cx="47" cy="61" rx="3" ry="2.2" fill="#000" opacity="0.55" />
        <text
          x="40"
          y="138"
          textAnchor="middle"
          fontSize="10"
          fontFamily={FONT}
          fontWeight="500"
          fill="#4a4a4a"
        >
          de cima ✗
        </text>
      </g>

      <g transform="translate(160, 0)">
        <circle cx="14" cy="48" r="4" fill="#4a4a4a" />
        <line x1="20" y1="50" x2="28" y2="54" stroke="#4a4a4a" strokeWidth="1.2" strokeDasharray="2 2" />
        <circle cx="40" cy="58" r="20" fill="#1a1a1a" />
        <path d="M 16 130 c 0 -28 10 -42 24 -42 c 14 0 24 14 24 42 z" fill="#1a1a1a" />
        <path d="M 40 38 a 20 20 0 0 1 0 40 z" fill="#000" opacity="0.45" />
        <text
          x="40"
          y="138"
          textAnchor="middle"
          fontSize="10"
          fontFamily={FONT}
          fontWeight="500"
          fill="#4a4a4a"
        >
          lateral ✗
        </text>
      </g>
    </svg>
  );
}

const diagrams: Record<BotoxAspect['id'], () => React.ReactElement> = {
  angle: AngleDiagram,
  distance: DistanceDiagram,
  light: LightDiagram,
};

export function BotoxDeepDive() {
  return (
    <details
      id={botoxDeepDive.id}
      className="scroll-mt-24 overflow-hidden rounded-card border border-line bg-bg-alt"
    >
      <summary className="flex cursor-pointer items-center justify-between gap-6 px-6 py-5 transition-colors hover:bg-line/40">
        <div className="min-w-0">
          <span className="eyebrow !text-accent mb-2 block">{botoxDeepDive.eyebrow}</span>
          <h4 className="serif text-[clamp(20px,2.5vw,28px)] font-normal tracking-tight">
            {botoxDeepDive.title}
          </h4>
        </div>
        <span
          aria-hidden="true"
          className="disclosure-icon serif shrink-0 text-[28px] leading-none text-accent"
        >
          +
        </span>
      </summary>
      <div className="border-t border-line px-6 py-8">
        <p className="mb-8 max-w-prose text-[16px] text-ink-soft">{botoxDeepDive.intro}</p>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {botoxDeepDive.aspects.map((aspect) => {
            const Diagram = diagrams[aspect.id];
            return (
              <article
                key={aspect.id}
                className="overflow-hidden rounded-card border border-line bg-bg"
              >
                <div className="border-b border-line p-5">
                  <Diagram />
                </div>
                <div className="p-5">
                  <h5 className="serif mb-2 text-[20px] tracking-tight">{aspect.title}</h5>
                  <p className="text-[14px] leading-[1.55] text-ink-soft">{aspect.hint}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </details>
  );
}
