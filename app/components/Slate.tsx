type Props = {
  number: number | string;
  label?: string;
  className?: string;
};

export function Slate({ number, label = 'TAKE', className = '' }: Props) {
  const display = typeof number === 'number' ? String(number).padStart(2, '0') : number;
  return (
    <div
      aria-hidden="true"
      className={`inline-flex w-[88px] flex-col overflow-hidden rounded-card border border-ink-deep ${className}`}
    >
      <div className="slate-stripes h-3 w-full" />
      <div className="flex flex-col items-start gap-1 bg-ink-deep px-3 py-2.5 text-bg">
        <span className="font-mono text-[10px] font-medium tracking-[0.18em] opacity-70">
          {label}
        </span>
        <span className="serif text-[34px] leading-none">{display}</span>
      </div>
    </div>
  );
}
