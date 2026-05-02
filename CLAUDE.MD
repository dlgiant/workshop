# CLAUDE.md

Engineering rules for this project. Read before writing code. These rules exist because the alternatives have specific, known failure modes — don't relax them without a written reason.

---

## What this project is

A single static marketing page. 8 cinematography techniques. Each card has an inline SVG animation and a self-hosted MP4. Audience: solo small business owners in Brazil filming on their phones.

Read [`SCOPE.md`](./SCOPE.md) for content scope. Read [`README.md`](./README.md) for setup. This file is for *how* to build, not *what* to build.

---

## Hard rules

These are non-negotiable. Surface a question before deviating.

### 1. Static export only

`next.config.mjs` must include `output: 'export'`. The build produces a directory of HTML/CSS/JS in `./out` and nothing else.

**No server runtime.** No `app/api/*`. No server actions. No `dynamic = 'force-dynamic'`. No middleware. No `revalidate`. No `headers()` / `cookies()` / `draftMode()`. No Vercel-specific runtime features.

For images, use plain `<img>` or configure `next/image` with `unoptimized: true` — the default loader doesn't work in static export and the optimizer would be a paid Vercel feature anyway. Posters are <50 KB JPEGs, optimization is not needed.

If a feature seems to require a server, it doesn't belong on this page. Ask before adding.

### 2. TypeScript strict, no escape hatches

`tsconfig.json` runs with `"strict": true`, plus:

```json
{
  "noUncheckedIndexedAccess": true,
  "noImplicitOverride": true,
  "noFallthroughCasesInSwitch": true,
  "exactOptionalPropertyTypes": true
}
```

**No `any`.** No `as unknown as X`. No `// @ts-ignore` or `// @ts-expect-error` without a one-line comment explaining why and a TODO with a date.

If a third-party type is wrong, write a `.d.ts` declaration and document it. Don't paper over it.

`pnpm typecheck` must pass with zero errors before any commit. CI will block on this.

### 3. Performance budget is enforced, not aspirational

From `SCOPE.md`:

- Total JS gzipped: **<50 KB**
- All 8 inline SVGs gzipped: **<40 KB**
- Above-the-fold weight: **<1 MB**
- LCP target: **<2.0s on 4G mobile**

Before merging anything that adds an import, dependency, or asset:

```bash
pnpm build
du -sh out/_next/static/chunks/*.js | sort -h
```

If any chunk grew, justify it in the PR description.

**No new runtime dependencies without discussion.** Tailwind, React, and Next are already in. Anything else (animation libraries, icon libraries, utility libraries) needs a written reason. `clsx` is the one exception that's pre-approved.

### 4. No client-side video logic beyond IntersectionObserver

The video element pattern is fixed:

```tsx
<video
  poster={posterUrl}
  preload="metadata"   // never "auto"
  muted
  playsInline
  loop
  aria-label={pt_BR_description}
>
  <source src={url720} type="video/mp4" media="(min-width: 768px)" />
  <source src={url480} type="video/mp4" />
</video>
```

A single shared `IntersectionObserver` plays the visible video and pauses the rest. **No video.js, no Plyr, no hls.js, no shaka-player.** These are 100KB+ libraries solving problems we don't have (DRM, adaptive streaming, ads, analytics).

The observer logic lives in `lib/intersection.ts` as a single hook. All `<video>` elements use it. Don't write per-component observers.

### 5. SVG animations are CSS-driven, not JS-driven

Each animation is a React component returning inline `<svg>`. Movement is CSS keyframes or SMIL `<animate>` elements. **No GSAP, no Framer Motion, no Lottie, no Anime.js.**

Two reasons: bundle weight, and these are diagrams — they don't need easing curves and timeline orchestration. CSS keyframes are sufficient.

Each SVG must:
- Pause when off-screen (use the same `IntersectionObserver` hook by toggling a CSS class)
- Respect `prefers-reduced-motion: reduce` (freeze on the most informative frame)
- Include `<title>` and `<desc>` in pt-BR for accessibility
- Use pt-BR for any visible text labels (platform names, axis labels, etc.)
- Render under 8 KB of inline markup

### 6. Content lives in `content/techniques.ts`

Components don't hardcode copy. Adding or editing a technique is a data change, not a component change. The `Technique` type in that file is the source of truth — don't fork it.

### 7. R2 video URLs go through one helper

`lib/video-config.ts` exports a single function that takes a slug and returns `{ url720, url480, poster }`. Every `<video>` element gets URLs from this helper. Don't construct R2 URLs anywhere else.

The base URL comes from `process.env.NEXT_PUBLIC_VIDEO_BASE_URL`. If it's unset at build time, fail the build — don't silently produce broken URLs.

### 8. User-facing content is pt-BR; code is English

This page ships in **Brazilian Portuguese**. Strict separation:

| Layer | Language |
|---|---|
| Rendered text (any string the user reads) | **pt-BR** |
| `<html lang>` | **`pt-BR`** (set in `app/layout.tsx`) |
| Page metadata: `<title>`, meta description, OG tags | **pt-BR** |
| `aria-label`, `aria-description`, SVG `<title>` and `<desc>` | **pt-BR** |
| On-screen text rendered into video files | **pt-BR** |
| Component file names, function names, type names, props | English |
| CSS class names, Tailwind utilities | English |
| Code comments | English |
| Variable identifiers, including `id` and `videoSlug` fields | English ASCII |
| Commit messages, PR descriptions, this file, README, SCOPE | English |
| Console logs and errors | English |

**Why the split.** Mixing languages in identifiers leads to inconsistent casing, accent-handling bugs, and broken tooling (eslint plugins, autocomplete, search). Mixing English into rendered copy makes the page feel un-localized. Keep the boundary clean.

**The `id` field for anchors.** Use English ASCII slugs (`stable-footage`, `lighting`, `framing-rule-of-thirds`). They appear in URLs (`/#stable-footage`) and pt-BR accents in URLs cause encoding noise. The visible text next to the anchor is pt-BR; the anchor itself is not visible.

**Number and currency formatting.** When rendering numbers in pt-BR copy, use pt-BR conventions: `R$ 30`, `R$ 1.500,00`, comma as decimal separator. Hardcode formatted strings in `content/techniques.ts` rather than reaching for `Intl.NumberFormat` — there are maybe three numbers on the entire page, and shipping the Intl polyfill cost would be wasted bytes.

**Native-speaker review.** The pt-BR copy in `SCOPE.md` is a draft. Before launch, the project owner runs it past a native speaker. Don't refactor copy yourself based on intuition — surface suggestions as comments in the PR.

---

## Soft rules / strong defaults

These can be overridden with a reason, but the default exists for a reason.

- **No CSS-in-JS.** Tailwind handles styling. Custom CSS goes in `globals.css` with a comment explaining why Tailwind wasn't enough.
- **No state management library.** Zero global state in this app. If something tries to require Zustand or Redux, the design is wrong.
- **No date library.** No `date-fns`, no `dayjs`, no Moment. There are no dates on this page.
- **No icon library.** Inline SVG icons in a single `Icons.tsx` file. Lucide and Heroicons are 50–200 KB; we use maybe 5 icons.
- **Self-host fonts via `next/font/local`** or use `system-ui`. No Google Fonts request at runtime. Whatever font is chosen must include the full Latin Extended-A range so pt-BR diacritics (ã, õ, ç, á, é, í, ó, ú, â, ê, ô) render correctly. Test with the word *"aproximação"* — it has three of the trickiest characters.
- **No analytics in v1.** If added later, use Vercel Web Analytics (zero-bundle) — never GA4 or Segment.

---

## Accessibility floor

Not optional. PRs that regress these get blocked.

- One `<h1>`, `<h2>` per section, `<h3>` per technique. No skipped levels.
- Every `<video>` has a poster, a pt-BR `aria-label`, and a visible one-sentence pt-BR description.
- Color contrast ≥4.5:1 for body text, ≥3:1 for large text and non-text UI.
- `prefers-reduced-motion: reduce` freezes all SVG animations.
- All anchor links keyboard-navigable with visible focus styles. Never `outline: none` without a replacement.
- The sticky sidenav must be reachable and dismissable on mobile via keyboard alone.
- `lang="pt-BR"` on `<html>`. Screen readers will pick the right voice. This is one line of code with a real accessibility impact.

---

## Tooling

```bash
pnpm dev          # next dev
pnpm build        # next build (with output: 'export') → ./out
pnpm lint         # eslint, must pass
pnpm typecheck    # tsc --noEmit, must pass
pnpm format       # prettier --write
```

Pre-commit hook (via `simple-git-hooks` or `husky`) runs `lint` and `typecheck`. Don't bypass with `--no-verify` without a reason in the commit message.

---

## When in doubt

- If a change might affect bundle size, run `pnpm build` and compare.
- If a change might affect LCP, deploy a preview and run Lighthouse against it.
- If you're about to install a dependency, stop and check whether 20 lines of code would do.
- If you're about to add a server feature, re-read rule 1.
- If you're about to translate a UI string yourself, stop. Surface it for the owner's review instead.

The goal is a fast, accessible, boring static page in pt-BR. Boring is the feature.