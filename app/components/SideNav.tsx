type SideNavItem = {
  id: string;
  number: number;
  title: string;
  tags?: readonly string[];
};

type SideNavGroup = {
  label: string;
  items: readonly SideNavItem[];
};

type Props = {
  ariaLabel: string;
  groups: readonly SideNavGroup[];
  resumaoHref?: string;
};

export function SideNav({ ariaLabel, groups, resumaoHref }: Props) {
  return (
    <nav aria-label={ariaLabel} className="sticky top-24 hidden self-start lg:block">
      <ol className="space-y-8 text-[14px]">
        {groups.map((group) => {
          const groupTags = Array.from(
            new Set(group.items.flatMap((item) => item.tags ?? [])),
          );
          return (
            <li key={group.label} data-tag={groupTags.join(' ') || undefined}>
              <p className="eyebrow !text-accent mb-4">{group.label}</p>
              <ul className="space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.id} data-tag={item.tags?.join(' ') || undefined}>
                    <a
                      href={`#${item.id}`}
                      className="group flex items-baseline gap-3 text-ink-soft transition-colors hover:text-ink"
                    >
                      <span className="serif text-accent w-4 tabular-nums">{item.number}</span>
                      <span className="border-b border-transparent group-hover:border-ink">
                        {item.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
        {resumaoHref ? (
          <li>
            <a
              href={resumaoHref}
              className="serif text-[18px] text-ink underline-offset-4 hover:underline"
            >
              Resumão ↓
            </a>
          </li>
        ) : null}
      </ol>
    </nav>
  );
}
