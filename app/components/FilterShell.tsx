'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Filter } from './Filter';
import type { FilterTag, Tag } from '@/lib/guides';

const VALID_FILTERS: readonly FilterTag[] = ['all', 'geral', 'estetico', 'edição', 'arte'];

function readTagFromUrl(): FilterTag {
  const value = new URLSearchParams(window.location.search).get('tag');
  return VALID_FILTERS.includes(value as FilterTag) ? (value as FilterTag) : 'all';
}

function writeTagToUrl(tag: FilterTag): void {
  const url = new URL(window.location.href);
  if (tag === 'all') url.searchParams.delete('tag');
  else url.searchParams.set('tag', tag);
  window.history.replaceState({}, '', url.toString());
}

type Props = {
  children: ReactNode;
  guideTagMap: Readonly<Record<string, readonly Tag[]>>;
  counts: Readonly<Record<FilterTag, number>>;
};

export function FilterShell({ children, guideTagMap, counts }: Props) {
  const [tag, setTagState] = useState<FilterTag>('all');
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const tagRef = useRef<FilterTag>('all');
  tagRef.current = tag;

  const setTag = (next: FilterTag) => {
    setTagState(next);
    writeTagToUrl(next);
  };

  useEffect(() => {
    const sync = () => setTagState(readTagFromUrl());
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  useEffect(() => {
    const handleHash = () => {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const guideTags = guideTagMap[id];
      const current = tagRef.current;
      if (
        guideTags &&
        guideTags.length > 0 &&
        current !== 'all' &&
        !guideTags.includes(current as Tag)
      ) {
        const targetTag = guideTags[0];
        if (targetTag) {
          setTagState(targetTag);
          writeTagToUrl(targetTag);
        }
      }
      setPendingScrollId(id);
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [guideTagMap]);

  useEffect(() => {
    if (!pendingScrollId) return;
    const el = document.getElementById(pendingScrollId);
    if (el) {
      if (el instanceof HTMLDetailsElement) el.open = true;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
    setPendingScrollId(null);
  }, [pendingScrollId, tag]);

  return (
    <div data-filter={tag}>
      <div className="container-page mb-12">
        <Filter current={tag} counts={counts} onChange={setTag} />
      </div>
      {children}
    </div>
  );
}
