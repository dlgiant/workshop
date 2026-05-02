export function Footer() {
  return (
    <footer className="border-t border-line py-16">
      <div className="container-page flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="slate-stripes h-4 w-12 rounded-sm border border-ink-deep"
          />
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-ink-soft">
            Fim da tomada
          </span>
        </div>
        <p className="max-w-prose text-[14px] text-ink-soft">
          Feito para quem faz o produto e posta o conteúdo. Sem login, sem curso, sem assinatura.
        </p>
        <p className="serif text-[16px] text-ink">
          Cinematografia para pequenos negócios <span className="text-accent">✦</span>
        </p>
      </div>
    </footer>
  );
}
