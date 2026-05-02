'use client';

import type { ReactNode } from 'react';
import { useId } from 'react';
import { useInView } from '@/lib/intersection';

type Props = {
  title: string;
  desc: string;
  className?: string;
  children: ReactNode;
};

export function AnimationFrame({ title, desc, className, children }: Props) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.2 });
  const titleId = useId();
  const descId = useId();

  return (
    <div
      ref={ref}
      data-paused={!inView}
      className="relative aspect-video w-full overflow-hidden rounded-card border border-line bg-bg-alt"
    >
      <svg
        viewBox="0 0 320 180"
        className={`absolute inset-0 h-full w-full ${className ?? ''}`}
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id={titleId}>{title}</title>
        <desc id={descId}>{desc}</desc>
        {children}
      </svg>
    </div>
  );
}
