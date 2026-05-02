// Temporary: videos are embedded from YouTube while R2 hosting is on hold.
// When R2 returns, restore the env-var-driven helper that produced {url720, url480, poster}.

export function posterPath(slug: string): string {
  return `/posters/${slug}.jpg`;
}

export const YOUTUBE_EMBED_ORIGIN = 'https://www.youtube-nocookie.com';

export function youtubeEmbedUrl(id: string): string {
  const params = new URLSearchParams({
    autoplay: '1',
    // Required for autoplay — browsers block unmuted autoplay.
    mute: '1',
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
    loop: '1',
    playlist: id,
    // Lets us send play/pause commands to the iframe via postMessage.
    enablejsapi: '1',
  });
  return `${YOUTUBE_EMBED_ORIGIN}/embed/${id}?${params.toString()}`;
}
