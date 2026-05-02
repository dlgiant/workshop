import type { ReactNode } from 'react';
import { animationRegistry } from '@/lib/animations';
import type { GuideData } from '@/lib/guides';
import { VideoDemo } from './VideoDemo';
import { Slate } from './Slate';

type Props = {
  guide: GuideData;
  children?: ReactNode;
};

export function TechniqueCard({ guide, children }: Props) {
  const { id, number, title, promise, howTo, commonMistake, gearNote, animationKey } = guide;
  const AnimationComponent = animationRegistry[animationKey];

  return (
    <article
      id={id}
      className="scroll-mt-24 border-t border-line pt-16 pb-24 first:border-t-0 first:pt-0"
    >
      <header className="mb-10 grid grid-cols-1 gap-8 md:grid-cols-[88px_1fr] md:items-start">
        <Slate number={number} />
        <div className="md:pt-1">
          <h3 className="serif text-[clamp(28px,3.5vw,44px)] font-normal leading-[1.05] tracking-tighter">
            {title}
          </h3>
          <p className="mt-4 max-w-[60ch] text-[18px] text-ink-soft">{promise}</p>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <AnimationComponent />
        <VideoDemo
          youtubeId={guide.youtubeId}
          videoSlug={guide.videoSlug}
          title={guide.title}
          description={guide.videoDescription}
        />
      </div>

      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-[88px_1fr]">
        <div className="hidden md:block" aria-hidden="true" />
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <section>
            <h4 className="eyebrow !text-accent mb-4">Como fazer</h4>
            <ul className="space-y-3 text-[16px] leading-[1.65] text-ink">
              {howTo.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="serif mt-0.5 w-5 shrink-0 text-accent tabular-nums">
                    {i + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>
          <section className="space-y-6">
            <div>
              <h4 className="eyebrow !text-accent mb-3">Erro comum</h4>
              <p className="text-[15px] leading-[1.65] text-ink-soft">{commonMistake}</p>
            </div>
            {gearNote ? (
              <div className="rounded-card border border-line bg-bg-alt p-5">
                <h4 className="eyebrow !text-accent mb-3">Equipamento</h4>
                <p className="text-[14px] leading-[1.6] text-ink-soft">{gearNote}</p>
              </div>
            ) : null}
          </section>
        </div>
      </div>

      {children ? (
        <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-[88px_1fr]">
          <div className="hidden md:block" aria-hidden="true" />
          <div>{children}</div>
        </div>
      ) : null}
    </article>
  );
}
