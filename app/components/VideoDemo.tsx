'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from '@/lib/intersection';
import { posterPath, youtubeEmbedUrl, YOUTUBE_EMBED_ORIGIN } from '@/lib/video-config';

type Props = {
  youtubeId: string;
  videoSlug: string;
  title: string;
  description: string;
};

function sendCommand(
  iframe: HTMLIFrameElement | null,
  func: 'playVideo' | 'pauseVideo',
): void {
  if (!iframe?.contentWindow) return;
  iframe.contentWindow.postMessage(
    JSON.stringify({ event: 'command', func, args: '' }),
    YOUTUBE_EMBED_ORIGIN,
  );
}

export function VideoDemo({ youtubeId, videoSlug, title, description }: Props) {
  const [containerRef, inView] = useInView<HTMLDivElement>({ threshold: 0.5 });
  const [loaded, setLoaded] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const poster = posterPath(videoSlug);
  const hasVideo = youtubeId.length > 0;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (hasVideo && inView && !loaded && !reducedMotion) {
      setLoaded(true);
    }
  }, [hasVideo, inView, loaded, reducedMotion]);

  useEffect(() => {
    if (!iframeReady) return;
    sendCommand(iframeRef.current, inView ? 'playVideo' : 'pauseVideo');
  }, [inView, iframeReady]);

  return (
    <figure className="space-y-3">
      <div
        ref={containerRef}
        className="relative aspect-video overflow-hidden rounded-card border border-line bg-bg-alt"
      >
        {!hasVideo ? (
          <>
            <img
              src={poster}
              alt=""
              className="h-full w-full object-cover opacity-70"
              loading="lazy"
            />
            <span className="absolute right-3 top-3 rounded-pill bg-ink/85 px-3 py-1 text-[11px] font-medium tracking-wide text-bg backdrop-blur-sm">
              vídeo em breve
            </span>
          </>
        ) : loaded ? (
          <iframe
            ref={iframeRef}
            className="absolute inset-0 h-full w-full"
            src={youtubeEmbedUrl(youtubeId)}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            onLoad={() => setIframeReady(true)}
          />
        ) : (
          <button
            type="button"
            onClick={() => setLoaded(true)}
            className="group relative block h-full w-full cursor-pointer"
            aria-label={`Reproduzir vídeo: ${description}`}
          >
            <img
              src={poster}
              alt=""
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              loading="lazy"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink/85 backdrop-blur-sm transition-all duration-200 group-hover:scale-110 group-hover:bg-accent">
                <svg width="22" height="24" viewBox="0 0 22 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 2 L21 12 L3 22 Z" fill="#f4f1ea" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="text-[14px] text-ink-soft">{description}</figcaption>
    </figure>
  );
}
