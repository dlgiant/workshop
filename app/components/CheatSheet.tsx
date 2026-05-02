type CheatSheetItem = {
  id: string;
  number: number;
  title: string;
  promise: string;
  tags?: readonly string[];
};

type Props = {
  id: string;
  eyebrow: string;
  title: string;
  italic?: string;
  items: readonly CheatSheetItem[];
};

export function CheatSheet({ id, eyebrow, title, italic, items }: Props) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="border-t border-line bg-bg-alt py-[120px]"
    >
      <div className="container-page">
        <div className="mb-16 grid grid-cols-1 items-end gap-12 md:grid-cols-[1fr_2fr]">
          <span className="eyebrow !text-accent">{eyebrow}</span>
          <h2
            id={titleId}
            className="serif text-[clamp(36px,5vw,64px)] font-normal leading-[1.05] tracking-tighter"
          >
            {title}
            {italic ? (
              <>
                {' '}
                <em className="italic font-light text-ink-soft">{italic}</em>
              </>
            ) : null}
          </h2>
        </div>
        <ol className="border-t border-line">
          {items.map((item) => (
            <li
              key={item.id}
              data-tag={item.tags?.join(' ') || undefined}
              className="grid grid-cols-[60px_1fr] items-baseline gap-6 border-b border-line py-6 md:grid-cols-[80px_1fr_2fr]"
            >
              <span className="serif text-[28px] text-accent tabular-nums">
                {String(item.number).padStart(2, '0')}
              </span>
              <h3 className="serif text-[20px] tracking-tight md:text-[24px]">{item.title}</h3>
              <p className="col-span-2 text-[15px] text-ink-soft md:col-span-1">{item.promise}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
