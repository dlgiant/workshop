'use client';

import type { FilterTag } from '@/lib/guides';

const FILTERS: readonly { tag: FilterTag; label: string }[] = [
  { tag: 'all', label: 'Todos' },
  { tag: 'geral', label: 'Geral' },
  { tag: 'estetico', label: 'Estético' },
  { tag: 'edição', label: 'Edição' },
  { tag: 'arte', label: 'Arte' },
];

type Props = {
  current: FilterTag;
  counts: Readonly<Record<FilterTag, number>>;
  onChange: (tag: FilterTag) => void;
};

export function Filter({ current, counts, onChange }: Props) {
  return (
    <div
      role="group"
      aria-label="Filtrar guias por tipo"
      className="inline-flex items-center gap-1 rounded-pill border border-line bg-bg-alt p-1"
    >
      {FILTERS.map((f) => {
        const active = current === f.tag;
        return (
          <button
            key={f.tag}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(f.tag)}
            className={
              active
                ? 'flex items-center gap-2 rounded-pill bg-ink-deep px-4 py-2 text-bg transition-colors'
                : 'flex cursor-pointer items-center gap-2 rounded-pill px-4 py-2 text-ink-soft transition-colors hover:text-ink'
            }
          >
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.16em]">
              {f.label}
            </span>
            <span
              className={
                active
                  ? 'font-mono text-[10px] tabular-nums opacity-70'
                  : 'font-mono text-[10px] tabular-nums opacity-50'
              }
            >
              {String(counts[f.tag]).padStart(2, '0')}
            </span>
          </button>
        );
      })}
    </div>
  );
}
