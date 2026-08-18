## Vaitheeswaran K — Cinematic Portfolio

A single-page, scroll-driven experience on the dark violet/cyan palette. Hybrid depth: real WebGL for the hero nebula and the contact globe, GPU-cheap CSS/Motion for everything else so phones stay smooth.

### Design system
- Tokens in `src/styles.css`: background `#08080B`, surface `#111827`, primary `#7C3AED`, secondary `#00E5FF`, accent `#A855F7`, text `#FFFFFF` — all converted to oklch, plus aurora gradient, glass-surface, and neon-glow shadow tokens.
- Typography: a wide geometric display face for headlines (tight tracking, huge scale) paired with a clean grotesque for body — loaded via `<link>` in `__root.tsx`.
- Recurring motifs: hairline glass borders, 1px light sweeps on hover, grain overlay, section-number labels.

### Sections
1. **Loader** — counter 0→100 with a light-bar wipe, then curtain reveal into the hero.
2. **Hero** — fullscreen R3F scene: drifting nebula shader, particle field, slow-rotating holographic rings and wireframe cubes, light rays. Foreground: an AI-generated cinematic portrait stand-in, masked and blended into the aurora with a rim-light glow, mouse-parallaxed on its own depth layer. Copy: "HELLO, I'M" / VAITHEESWARAN K / typing cycle through the three roles. Three magnetic buttons: Explore Projects, Download Resume, Hire Me.
3. **About** — oversized glass card, storytelling copy on AI, full-stack, UI/UX, problem solving, continuous learning, premium craft; side rail with location, degree, and objective.
4. **Skills** — no grid. A pulsing AI Core at center with skill chips on multiple orbit rings (Frontend / Backend / Data / Tools), each floating, glowing, and scaling on hover with a connector line to the core. CSS transforms + Motion; degrades to a stacked radial list on mobile.
5. **Projects** — two large cinematic cards, 3D tilt on pointer, glass sheen sweep, animated preview panel, tech badges, GitHub + Live Demo buttons linking to the two live URLs.
6. **Experience & Education** — animated vertical timeline with a scroll-driven glowing progress line: B.Tech IT, PSN Engineering College, 2023–2027, plus the four certifications as timeline nodes.
7. **Contact** — R3F wireframe/point globe with an arc pinned to Tirunelveli, beside glass contact rows for email, phone, LinkedIn, GitHub and a Hire Me CTA.
8. **Footer** — minimal, drifting particles, back-to-top.

### Motion & interaction
Lenis smooth scroll, Framer Motion for section reveals and scroll-linked transforms, custom cursor glow with magnetic buttons, subtle bloom on the WebGL scenes, everything gated behind `prefers-reduced-motion` and a mobile quality tier (lower particle counts, capped DPR).

### Technical notes
- Stack: TanStack Start + React 19 + Tailwind v4. Add `@react-three/fiber`, `@react-three/drei`, `three`, `framer-motion`, `lenis`.
- WebGL scenes are client-only: lazy-loaded behind a `<ClientOnly>` boundary so SSR never imports `three`. Each has a static gradient fallback for first paint and for reduced-motion users.
- Everything ships in `src/routes/index.tsx` composed of components under `src/components/portfolio/`, with route-level `head()` metadata (title, description, og/twitter) tuned for the name and role.
- Hero portrait generated as an image asset into `src/assets/` — swappable later for the real photo by replacing one file.
- Resume button downloads a placeholder PDF from `public/` until you supply the real one.
- No backend needed; contact section is direct links (mailto/tel), not a form.
