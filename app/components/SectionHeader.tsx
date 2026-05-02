type Props = {
  eyebrow: string;
  title: string;
  italic?: string;
};

export function SectionHeader({ eyebrow, title, italic }: Props) {
  return (
    <div className="mb-20 grid grid-cols-1 items-end gap-12 md:grid-cols-[1fr_2fr]">
      <span className="eyebrow !text-accent">{eyebrow}</span>
      <h2 className="serif text-[clamp(36px,5vw,64px)] font-normal leading-[1.05] tracking-tighter">
        {title}
        {italic ? (
          <>
            {' '}
            <em className="italic font-light text-ink-soft">{italic}</em>
          </>
        ) : null}
      </h2>
    </div>
  );
}
