# Cinematography for Small Business

A single-page guide teaching solo small business owners how to film usable product video for social media — phone only, ~20 minutes to read.

8 techniques, each shown with a short SVG animation (the concept) and a self-hosted MP4 (the result).

**Content language: Brazilian Portuguese (pt-BR).** All user-facing copy, video text overlays, and SVG labels are in pt-BR. Developer-facing files (this README, CLAUDE.md, code comments, commit messages, variable names) are in English.

See [`SCOPE.md`](./SCOPE.md) for the full content outline, wireframe, and pt-BR copy drafts. See [`CLAUDE.md`](./CLAUDE.md) for engineering rules.

---

## Stack

- **Next.js 15** with App Router, **static export** (`output: 'export'`)
- **TypeScript**, strict mode
- **Tailwind CSS** for styling
- **Vercel** for hosting (the Next.js app)
- **Cloudflare R2** for video storage, served via Cloudflare CDN on a custom domain

The page is fully static. Videos load from R2 via plain `<video>` tags — no SDK, no credentials, no API routes. Vercel serves HTML/CSS/JS; R2 serves MP4s. The two never talk to each other.

---

## Project structure

```
.
├── app/
│   ├── layout.tsx              # Root layout — sets <html lang="pt-BR">
│   ├── page.tsx                # The single page
│   ├── globals.css             # Tailwind + tokens
│   └── components/
│       ├── Hero.tsx
│       ├── SideNav.tsx
│       ├── TechniqueCard.tsx   # Card template, renders Technique objects
│       ├── CheatSheet.tsx
│       └── animations/         # 8 inline SVG components
│           ├── StableFootage.tsx
│           ├── Lighting.tsx
│           ├── Framing.tsx
│           ├── Orientation.tsx
│           ├── Reveal.tsx
│           ├── BRoll.tsx
│           ├── MatchCut.tsx
│           └── HeroShot.tsx
├── content/
│   └── techniques.ts           # All pt-BR copy in one typed file
├── lib/
│   ├── intersection.ts         # Shared IntersectionObserver hook
│   └── video-config.ts         # R2 base URL, rendition selection
├── public/
│   └── posters/                # JPEG poster frames per video
├── scripts/
│   └── encode-videos.sh        # ffmpeg pipeline
├── CLAUDE.md
├── README.md
├── SCOPE.md
├── next.config.mjs
├── tsconfig.json
├── tailwind.config.ts
└── package.json
```

Component names, file names, and code identifiers are English. The strings inside `content/techniques.ts` and any rendered text are pt-BR.

---

## Getting started

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # static export to ./out
pnpm lint
pnpm typecheck
```

Node 20+ required.

### Environment

Only one env var, and it's public:

```
NEXT_PUBLIC_VIDEO_BASE_URL=https://videos.yourdomain.com
```

Set it in `.env.local` for dev and in the Vercel project settings for production. No secrets — the bucket is public.

---

## Content

All copy lives in `content/techniques.ts` as a typed array. The 8 cards render from this array. Editing copy does not require touching components.

```ts
type Technique = {
  id: string;              // anchor: 'imagem-estavel'
  number: number;          // 1–8
  section: 'basics' | 'intentional';
  title: string;           // pt-BR
  promise: string;         // pt-BR, ≤15 words
  howTo: string[];         // pt-BR, 3–5 steps
  commonMistake: string;   // pt-BR
  gearNote?: string;       // pt-BR
  videoSlug: string;       // English ASCII slug, matches R2: {slug}-720.mp4
  videoDescription: string; // pt-BR, used for aria-label
  AnimationComponent: React.ComponentType;
};
```

`videoSlug` stays in English ASCII (e.g., `stable-footage`, `lighting`, `framing`). This avoids URL-encoding issues with R2 object keys and keeps the ffmpeg script simple. The slug never appears in the UI — it's purely an asset reference.

All other string fields are pt-BR. See `SCOPE.md` section 5 for full copy drafts.

---

## Videos

Videos are **not** committed to the repo. They live in Cloudflare R2 and are referenced by the URL pattern defined in `lib/video-config.ts`.

### One-time R2 setup

1. Create an R2 bucket in the Cloudflare dashboard (e.g., `cinematography-videos`).
2. Attach a custom domain to it (e.g., `videos.yourdomain.com`). This gets you proper Cache-Control headers and a clean URL. The `r2.dev` development URL is rate-limited and unsuitable for production.
3. Set the bucket's CORS policy to allow `GET` from your production domain.
4. Install `wrangler` locally for uploads: `pnpm add -g wrangler && wrangler login`.

### Encoding

Source clips go through `scripts/encode-videos.sh`, which produces:

- `{slug}-720.mp4` — 1280×720, ~1.5 Mbps, H.264, yuv420p, no audio
- `{slug}-480.mp4` — 854×480, ~700 Kbps, H.264, yuv420p, no audio
- `{slug}.jpg` — poster frame extracted at t=1s

Targets: ≤2 MB at 720p, ≤900 KB at 480p.

Any on-screen text rendered into the videos (e.g., split-screen labels "errado" / "certo") must be in pt-BR. Do this in the editing app before encoding — don't try to overlay text via CSS at runtime.

### Upload

```bash
wrangler r2 object put cinematography-videos/{slug}-720.mp4 --file=out/{slug}-720.mp4
wrangler r2 object put cinematography-videos/{slug}-480.mp4 --file=out/{slug}-480.mp4
```

The poster JPEGs go in `public/posters/` and ship with the Vercel build.

---

## Deployment

### First time

```
Push to GitHub, then in the Vercel dashboard:
  - Import the repo
  - Framework preset: Next.js (auto-detected)
  - Build command: pnpm build (default)
  - Output directory: out  (set this — Vercel defaults to .next, which is wrong for static export)
  - Add NEXT_PUBLIC_VIDEO_BASE_URL env var
```

### Subsequent deploys

Push to `main`. Vercel builds and deploys. Preview deploys on every PR.

If you prefer CLI:

```bash
pnpm dlx vercel --prod
```

---

## Performance budget

Enforced in CLAUDE.md and verified before release:

| Metric | Target |
|---|---|
| HTML + CSS + JS (gzipped) | <50 KB |
| Inline SVGs (8 total, gzipped) | <40 KB |
| Initial page weight (above fold) | <1 MB |
| LCP on 4G mobile | <2.0s |
| CLS | <0.05 |

Run a Lighthouse pass on a Vercel preview URL before merging anything that touches assets.

---

## License & content

Code: MIT. Video and SVG content: TBD per project owner.