# Cinematography Techniques for Small Business Social Media

**Scope doc + wireframe + content outline.** No code. Audience: solo small-business owners filming their own products on a phone, with maybe a tripod and a ring light.

**Language.** All user-facing copy is **Brazilian Portuguese (pt-BR)**. This document keeps developer-facing prose (rationale, structure, build phases) in English; the actual page copy in sections 4, 5, 6, and 10 is the pt-BR text that should ship.

---

## 1. Goals and non-goals

**Goal.** A single static webpage that teaches a small business owner enough cinematography to film usable, non-amateurish product clips for Instagram, TikTok, and Reels — in one sitting.

**Non-goals.**

- Not a film school. No three-act structure, no color theory beyond white balance, no lens physics.
- Not a course. No accounts, no progress tracking, no quizzes.
- Not a video editor. We point at apps (CapCut, InShot) but don't teach them.
- Not gear reviews. Gear is mentioned only when it materially changes the shot.

**Success looks like.** A reader who can't film their product today can film three usable clips by the end of the week. That's the bar.

---

## 2. Audience model

One persona. Stick to it.

- **Who.** Solo owner of a small business in Brazil — padaria, loja de velas, mecânico, salão, food truck. They make the product, they post the content, there is no marketing team.
- **Phone.** Modern iPhone or Android. Assume one camera that works.
- **Time budget.** 15–20 minutes on the page. Will not read a wall of text.
- **Skill ceiling.** Can press record. Knows what a "shot" is. Does not know what a "j-cut" is and shouldn't need to.
- **Failure mode we're solving.** Their current footage is shaky, badly lit, framed dead-center, and shot vertically when it should be horizontal (or vice versa). Every technique we pick should fix one of those.

---

## 3. Recommended scope: 8 techniques

I went back and forth on count. 5 is too thin to feel like a reference; 15 is a tutorial nobody finishes. **8 is the right number** — enough to cover the actual failure modes above, few enough that each gets real screen time.

### Section A — O básico bem feito (the floor)

These four fix 80% of bad small-business video.

1. **Imagem estável** — handheld bracing, tripod use, when a gimbal is and isn't worth it.
2. **Luz com o que você tem** — window light, diagonal light, avoiding overhead and mixed color temperatures.
3. **Enquadramento e regra dos terços** — why dead-center kills product shots, plus headroom and lead room.
4. **Vertical ou horizontal?** — pick per platform; don't shoot once and crop everywhere.

### Section B — Faça parecer intencional (the ceiling lift)

These four are the difference between "filmed on a phone" and "they hired someone."

5. **A aproximação (push-in)** — slow forward dolly to introduce a product. The single most-used technique in product reels.
6. **Loop de B-roll** — short, repeatable cutaway shots (hands, textures, steam) that make a 15-second clip feel produced.
7. **Cortes no movimento e cortes em J** — cutting on motion, and letting audio lead the next shot. Explained without jargon.
8. **O plano principal** — a single locked-off, well-lit "money frame" of the product. Where every reel should end.

### What I cut and why

- **Color grading.** Real value, but requires editing software. Out of scope for "phone-only owner."
- **Audio recording.** Important, but a different skill domain — deserves its own page.
- **Drone / aerial.** Wrong audience.
- **Storyboarding.** Useful for longer pieces; overkill for 15-second clips.
- **Lens choice / focal length.** Phones have one usable lens for this work. Mentioning it adds confusion without payoff.

---

## 4. Page structure (wireframe + pt-BR copy)

Single scrolling page. No router, no tabs. Anchor links in a sticky sidenav on desktop, collapsible drawer on mobile.

### Hero

- **H1:** *"Filme seu produto como se fosse profissional."*
- **Sub:** *"8 técnicas. Só com o celular. Cerca de 20 minutos."*
- Autoplaying muted video loop: split-screen antes/depois.
- **CTA:** *"Comece pelo básico ↓"*

### Sidenav labels (pt-BR)

```
O básico bem feito
  1. Imagem estável
  2. Luz com o que você tem
  3. Enquadramento e regra dos terços
  4. Vertical ou horizontal?

Faça parecer intencional
  5. A aproximação
  6. Loop de B-roll
  7. Cortes no movimento e em J
  8. O plano principal

Resumão
```

### Layout sketch

```
┌─────────────────────────────────────────────────────────────┐
│  HERO  — H1 + sub + video loop + CTA                        │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  STICKY SIDENAV (desktop)        │  MAIN CONTENT            │
│                                  │  ┌─ TECHNIQUE CARD ─┐    │
│                                  │  │ # & título        │    │
│                                  │  │ Promessa          │    │
│                                  │  │ [SVG animation]   │    │
│                                  │  │ [Video demo]      │    │
│                                  │  │ Como fazer        │    │
│                                  │  │ Erro comum        │    │
│                                  │  │ Equipamento (opt) │    │
│                                  │  └───────────────────┘    │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  RESUMÃO — 8 técnicas, 1 linha cada. [Baixar PDF]           │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│  RODAPÉ — créditos, contato, licença                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 5. The technique card — content template

Every one of the 8 techniques uses this structure. Predictability is the feature.

| Slot | Purpose | Length | pt-BR label |
|---|---|---|---|
| Number + title | Anchor and scan target | ≤6 words | — |
| One-line promise | What this fixes | ≤15 words | — |
| **SVG animation** | The concept, abstracted | Loops, ~3–6s | — |
| **Video demo** | The technique on a real product | 8–15s, muted, autoplay-on-scroll | — |
| Steps | 3–5 steps | ≤80 words | *"Como fazer"* |
| Common mistake | The thing they're doing now | 1–2 sentences | *"Erro comum"* |
| Gear note | Only when it matters | 1 sentence, optional | *"Equipamento"* |

### Card copy — pt-BR drafts

These are starting drafts. Refine with whoever shoots the videos so the wording matches what's on screen, and run a native-speaker pass before shipping.

---

**1. Imagem estável**
*Promessa:* "Tremidinha demais? Aqui vai como deixar a imagem firme sem comprar nada."
*Como fazer:*
- Encoste os cotovelos no corpo. O celular vira extensão do tronco, não do braço.
- Segure com as duas mãos. Polegar grava, indicador estabiliza.
- Se for andar, ande com os joelhos um pouco dobrados — eles viram amortecedor.
- Tem um tripé barato? Use. Resolve 90% dos casos.

*Erro comum:* Filmar com o braço esticado. Toda respiração vira tremor.
*Equipamento:* Tripé de mesa de R$ 30 a R$ 80 já entrega resultado profissional. Gimbal só vale a pena se você filma andando todo dia.

---

**2. Luz com o que você tem**
*Promessa:* "Boa luz é de graça. Você só precisa saber onde ficar."
*Como fazer:*
- Posicione o produto perto de uma janela, com a luz vindo de lado (uns 45°).
- Evite luz vindo de cima — endurece sombras e marca olheiras quando aparece gente.
- Não misture luz da janela com lâmpada amarela na mesma cena. As cores brigam.
- Se a luz está fraca, chegue mais perto da janela. Não tente compensar com mais luz artificial.

*Erro comum:* Filmar de costas para a janela. O produto fica preto, o fundo estourado.
*Equipamento:* Uma cartolina branca atrás do produto rebate luz e adoça as sombras. Anel de luz só ajuda em closes de rosto, não em produto.

---

**3. Enquadramento e regra dos terços**
*Promessa:* "Tire o produto do meio da tela. A imagem inteira melhora."
*Como fazer:*
- Ative a grade na câmera (Configurações → Câmera → Grade).
- Posicione o produto numa das duas linhas verticais, não no centro.
- Deixe um espaço respirável em cima — nada colado no topo do quadro.
- Se o produto "olha" para um lado, deixe espaço para o lado que ele olha.

*Erro comum:* Centralizar tudo. Funciona em foto de documento, não em produto.

---

**4. Vertical ou horizontal?**
*Promessa:* "Cada plataforma tem um formato. Filme pensando onde vai postar."
*Como fazer:*
- Reels, TikTok, Stories: vertical 9:16.
- YouTube, site, anúncio em TV: horizontal 16:9.
- Feed do Instagram: quadrado 1:1 ou 4:5.
- Não filme uma vez e tente cortar para tudo. Sempre fica algo errado.

*Erro comum:* Filmar horizontal achando que "fica mais bonito" e depois cortar para Reels. O produto sai do quadro.

---

**5. A aproximação (push-in)**
*Promessa:* "Movimento lento para frente. É a abertura mais usada em vídeo de produto."
*Como fazer:*
- Comece com o produto pequeno no quadro, a uns 50 cm de distância.
- Vá andando para frente, devagar, mantendo o produto centralizado verticalmente.
- Pare quando o produto preencher uns 70% da tela.
- Total: 2 a 4 segundos. Mais que isso, perde a graça.

*Erro comum:* Andar rápido demais ou tremer ao chegar perto. Use os dois pés, um passo de cada vez.
*Equipamento:* Gimbal deixa o movimento mais limpo. Sem gimbal, segure o celular junto ao peito e ande nos joelhos.

---

**6. Loop de B-roll**
*Promessa:* "Três planos curtos de detalhe. Eles fazem 15 segundos parecerem produção."
*Como fazer:*
- Filme três planos extras de 2 a 3 segundos cada: detalhe das mãos trabalhando, textura do produto, movimento (vapor, escorrendo, batendo).
- Cada um deve fazer sentido sozinho — sem precisar de contexto.
- Use entre o plano principal e o final. Eles "respiram" o vídeo.

*Erro comum:* Achar que o plano principal aguenta sozinho. Aguenta, mas fica chapado.

---

**7. Cortes no movimento e em J**
*Promessa:* "Cortar na hora certa esconde o corte. Áudio que entra antes puxa a próxima cena."
*Como fazer:*
- Corte no momento de movimento — mão fechando, produto saindo de quadro, tampa abrindo. O olho não percebe o corte.
- Para corte em J: deixe o áudio do próximo plano começar 0,5s antes da imagem trocar. Funciona muito em narração e voz.
- Não corte em momento parado. Fica seco.

*Erro comum:* Cortar no silêncio entre as falas. Trava o ritmo. Corte enquanto a fala ainda está rolando.

---

**8. O plano principal**
*Promessa:* "Toda peça precisa de um quadro perfeito do produto. Termine sempre nele."
*Como fazer:*
- Tripé fixo. Sem movimento de câmera.
- Luz lateral, fundo limpo, produto bem enquadrado.
- Segure o plano por 2 a 3 segundos. Tempo suficiente para gravar na cabeça.
- É esse plano que o cliente vai lembrar. Não economize tempo nele.

*Erro comum:* Pular o plano principal porque "já mostrou o produto antes". Mostrou correndo. Aqui é o de mostrar com calma.

---

## 6. SVG animations — what each one does

Keep them simple. Two-color, geometric, looping. Think diagrams, not illustrations. CSS animations or SMIL — no Lottie, no After Effects exports.

| # | Technique | Animation concept |
|---|---|---|
| 1 | Imagem estável | Camera icon wobbles, then steadies as bracing points (elbows, tripod) appear |
| 2 | Luz com o que você tem | Subject rotates relative to a light source; shadows update in real time |
| 3 | Enquadramento | 3×3 grid overlays a product; subject snaps from center to a third-line intersection |
| 4 | Vertical ou horizontal | 9:16 and 16:9 frames swap, with platform logos appearing in each |
| 5 | A aproximação | Camera icon dollies forward on a track; focal point grows |
| 6 | Loop de B-roll | Three small frames cycle in sequence, then loop |
| 7 | Cortes no movimento e em J | Two clips share a moving shape that crosses the cut line; audio waveform extends past the cut |
| 8 | O plano principal | A frame locks; key light, fill light, and product snap into place one at a time |

**Performance budget.** Each SVG ≤8KB inline. Animations pause when off-screen via `IntersectionObserver`. No animation runs above 30fps; these are diagrams, not games.

**SVG text.** When animations include any text labels (e.g., "Reels", "YouTube" in technique 4, axis labels in 5), use pt-BR. Anything visible to the user is pt-BR. Function names, CSS class names, and code comments inside the SVG components stay in English.

---

## 7. Video demos — production and delivery

### Production guidance

- 8–15 seconds each. No narration. **Optional on-screen text labels in pt-BR.**
- Filmed on a phone. Eat your own dog food — the page loses credibility otherwise.
- Same product across all 8 clips if possible. Continuity sells the "you can do this with one product" message.
- Where useful, split-screen the wrong way and the right way (label them *"errado"* and *"certo"*).

### Encoding spec

- **H.264, MP4, yuv420p.** Universal playback. No HEVC — Android Chrome support is still spotty.
- **Two renditions per clip:** 720p (~1.5 Mbps) and 480p (~700 Kbps).
- **No audio track.** Strip it. Saves bytes, avoids autoplay-blocked-by-browser issues.
- **Poster frame.** A JPEG poster per video so nothing pops in.
- Target: ≤2 MB per 720p clip, ≤900 KB per 480p clip. Total payload ~20 MB.

### Storage / CDN

**Cloudflare R2** with a custom domain, served as plain `<video>` tags. Vercel hosts the page; R2 hosts the videos. They never talk to each other — the page just references public HTTPS URLs.

Reasoning. The clips are short, muted, and looping. Adaptive bitrate (Cloudflare Stream, Bunny Stream) buys nothing — by the time a player negotiates a rendition, the clip is over. Pre-encode once with `ffmpeg`, drop the files in R2, point a custom domain at the bucket, done.

### Loading strategy

- `<video preload="metadata" muted playsinline loop>` — never `preload="auto"`, never `autoplay` until in viewport.
- Single shared `IntersectionObserver` plays/pauses on scroll. Only the visible video runs.
- Lazy-load videos below the fold via `loading="lazy"` on the poster image; swap in the `<video>` element on intersect.

---

## 8. Performance budget

| Metric | Target |
|---|---|
| HTML + CSS + JS (gzipped) | <50 KB |
| Inline SVGs (8 total, gzipped) | <40 KB |
| Hero video (poster + 1 clip) | <500 KB initial |
| LCP (4G mobile) | <2.0s |
| CLS | <0.05 |
| Total page weight before scrolling past hero | <1 MB |
| Total page weight after viewing all 8 videos | ~20 MB (acceptable; deferred) |

Implementation notes:

- Inline the 8 SVGs in HTML. Don't load them as `<img src>` — costs 8 round trips for ~3KB each.
- Tailwind only. No additional CSS framework.
- One small JS file: `IntersectionObserver` for video play/pause and animation gating. ~30 lines.
- Self-host fonts or use `system-ui`. No Google Fonts request.
- No analytics on v1.

---

## 9. Accessibility & language

- `<html lang="pt-BR">` on the root element. Affects screen readers, hyphenation, and search engines.
- Every video has a poster, a one-sentence pt-BR description below it, and a pt-BR `aria-label` on the `<video>`. Muted loops mean no captions are needed, but the description must convey the technique.
- SVG animations: `prefers-reduced-motion: reduce` freezes them on the most informative frame. Add `role="img"` and pt-BR `<title>`/`<desc>`.
- Color contrast ≥4.5:1 for body text.
- All anchor links keyboard-reachable; visible focus styles, no `outline: none` without a replacement.
- Heading hierarchy: one `<h1>`, `<h2>` per section, `<h3>` per technique. No skips.
- Number and currency formatting: pt-BR conventions (`R$ 30`, comma as decimal separator).

---

## 10. Build phases

**Phase 1 — Static skeleton (1 day).** HTML, CSS, sidenav, all 8 technique cards with placeholder SVGs and poster images. pt-BR copy from this doc loaded into `content/techniques.ts`. No videos yet. Page is fully readable and navigable.

**Phase 2 — SVG animations (1–2 days).** Build the 8 animations. Reduced-motion variants. Pause-when-offscreen. Any text labels in pt-BR.

**Phase 3 — Videos (depends on shooting).** Shoot, encode with `ffmpeg`, upload to R2, wire up the `<video>` tags with `IntersectionObserver`. On-screen text labels in pt-BR.

**Phase 4 — Resumão PDF (half day).** Generate from the same content source so it stays in sync. Single page, designed for printing, in pt-BR.

**Phase 5 — Polish.** Lighthouse pass, real-device testing on a mid-range Android, accessibility audit, native-speaker copy review.

---

## 11. Open questions

1. **8 techniques, not 5 or 15.** If page length is a concern, sections A and B can ship in different weeks.
2. **No editing content.** Adding even one section on CapCut basics would double the scope. Worth a follow-up page, not this one.
3. **No interactivity beyond video play/pause.** A "try it yourself" interactive (drag the light source around the product) would be great but is a separate build.
4. **One persona.** If "small social-media agency" is also a real audience, the tone shifts and we'd add a "client deliverables" angle. Currently excluded.
5. **pt-BR copy in this doc is a draft.** Get a native-speaker pass on it before shipping — especially the "promessa" lines, which are the most marketing-sensitive.
6. **No domain for English yet.** If English is added later, either run a parallel page at `/en` or restructure into i18n routes. Not free; budget for it.