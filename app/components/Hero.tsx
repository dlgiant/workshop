import { Slate } from './Slate';

export function Hero() {
  return (
    <header className="hero pt-[180px] pb-[100px]">
      <div className="container-page">
        <div className="mb-10 flex items-end gap-6">
          <Slate number="01" label="ROL" />
          <div className="flex flex-col gap-1 pb-1">
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink-soft">
              Cinematografia · pt-BR
            </span>
            <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-ink-soft">
              Pequenos negócios
            </span>
          </div>
        </div>
        <h1 className="serif text-[clamp(54px,9vw,132px)] font-normal leading-[0.95] tracking-tightest mb-10">
          Filme seu produto <em className="not-italic font-light text-accent">como se fosse</em>{' '}
          <em className="italic font-light text-accent">profissional.</em>
        </h1>
        <div className="grid grid-cols-1 gap-10 border-t border-line pt-10 md:grid-cols-2">
          <p className="max-w-[480px] text-[17px] text-ink-soft">
            8 técnicas. Só com o celular. Cerca de 20 minutos. Para padaria, salão, mecânico, food
            truck — qualquer um que faz o produto e posta o conteúdo.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <a href="#imagem-estavel" className="btn btn-primary">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em]">
                Ação
              </span>
              <span className="arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <a href="#resumao-negocios" className="btn btn-ghost">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em]">
                Resumão
              </span>
              <span className="arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
