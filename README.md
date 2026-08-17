# ARL Enterprises — Website

Marketing + product-catalogue website for **ARL Enterprises**, Pune-based wholesaler and turnkey
service provider of medical equipment (ventilators, CT & C-Arm, ECG, BiPAP, monitors, syringe pumps,
nebulisers and more) and hospital projects (ICU setup, OT projects, gas pipeline, electrical, HVAC),
founded 2022.

## Business snapshot

| | |
| --- | --- |
| Legal name | ARL Enterprises |
| Registered address | Shop No. 4, Ground Floor, Atharva Residency, Bhosale Village, Bhekrainagar, Fursungi, Pune – 412308 |
| Nature | Service Provider & Wholesaler (Proprietorship) |
| Area served | Pan-India |
| Founded | 2022 |
| Owner | Reshma Layappa Kokare |
| Director | Layappa Kokare |
| Engineer / enquiries contact | L Kokare |
| Team | 16+ (10 service, 4 sales, 2 accounts) + third-party support on demand |
| 3-year turnover | ₹20 Cr+ |
| Banker | Canara Bank, Hadapsar branch |
| GST | 27JAEPK1326N1ZE |
| PAN | JAEPK1326N |
| HSN codes | 38220090 · 90189029 |
| Brands promoted | GE, Siemens, Philips, Maquet, BPL, Hospedia, JMJ Smith, Niscomed, Vertex, Fujii, Care Steam, Mindray, Drager |

## Product catalogue

Managed as static data in [`src/lib/data/products.ts`](src/lib/data/products.ts):

- Invasive ICU Ventilator (adult + paediatric)
- 16 Slice CT Machine (certified refurbished)
- Bionet FC700 Fetal Monitor
- Sternmed Infusion Syringe Pump
- CBMTC Humidifier Bottle
- BPC Oxygen Flowmeter
- Philips Nebulizer Machine
- ResMed Lumis 150 BiPAP
- C-Arm Machine
- Manual Folding Wheelchair
- BPL ECG Machine
- Ward Vacuum Unit
- Multipara Patient Monitor

## Tech stack

- **Next.js 15 (App Router)** · React 19 · TypeScript
- **Tailwind CSS** with a custom color palette (`ink`, `electric`) and display-scale typography
- **Framer Motion** for scroll-driven storytelling and micro-interactions
- **Three.js + @react-three/fiber + drei** for the 3D hero scanner
- **Zod** for server-side form validation

## Featured pieces

- Cinematic 3D hero (CT scanner) that "explodes" into components as you scroll
- Scroll-driven story scenes: heartbeat intro → anatomy of a scanner → animated stats
- Interactive hospital map — click a room, see the equipment
- Product cards with hover rotation and glass-morphism
- Full product pages (overview / technology / applications / specs / FAQ)
- AI product finder (four-question flow → shortlist)
- Equipment comparison tool
- Command-palette search — press <kbd>/</kbd> or <kbd>⌘K</kbd>
- Custom cursor with hover labels (auto-disabled on touch devices)
- Sticky "Book a call" consultation bar
- Animated footer world map
- Loading screen with heartbeat line

## Security

- Nonce-based CSP emitted per-request by [middleware](src/middleware.ts) — no `'unsafe-eval'` in prod, `'strict-dynamic'` script-src
- HSTS (2 yr, preload) + `X-Frame-Options: DENY` + `Permissions-Policy` + `COOP` + `CORP` + `Origin-Agent-Cluster` (see [next.config.ts](next.config.ts))
- Force-HTTPS redirect (308) in production, respects `X-Forwarded-Proto`
- Contact API: Zod validation, honeypot, same-origin (CSRF-lite) check, 16 KB body cap, per-IP token-bucket rate limiter with `X-RateLimit-*` headers and `Retry-After`
- No `dangerouslySetInnerHTML` on user input, no `eval`, `poweredByHeader: false`
- `/robots.ts` disallows `/api/`, JSON responses carry `X-Robots-Tag: noindex, nofollow`
- Responsible disclosure at [`/.well-known/security.txt`](src/app/.well-known/security.txt/route.ts)

## Reliability & scale

- Route-level [`error.tsx`](src/app/error.tsx), [`global-error.tsx`](src/app/global-error.tsx), [`loading.tsx`](src/app/loading.tsx) — every failure has a UX
- Product + department pages: ISR (`revalidate = 3600`, `dynamicParams = false`) — cached statically at the edge, refreshed hourly on demand
- Static assets served with `Cache-Control: public, max-age=31536000, immutable`
- Three.js hero: WebGL feature detection, DPR auto-downshift on low-end devices, RAF paused when the tab is hidden, graceful WebGL-context-loss handling

## Observability

- Structured JSON logger ([`src/lib/logger.ts`](src/lib/logger.ts)) with `LOG_LEVEL` env
- Request ID injected by middleware, propagated via `x-request-id` header on every response

## SEO

- Per-page canonical URLs, OG/Twitter cards
- JSON-LD: `Organization`, `WebSite` + `SearchAction` (root), `Product` + `BreadcrumbList` (product pages)
- `sitemap.ts`, `robots.ts`, `manifest.ts`

## Accessibility

- Semantic landmarks, skip-to-content link, focus rings
- Respects `prefers-reduced-motion` (kills long animations)
- Custom cursor only mounts on hover-capable devices
- Contact form: `aria-invalid`, `aria-describedby`, per-field server error surfacing

## Getting started

```bash
cp .env.example .env.local
nvm use            # picks up .nvmrc (Node 22)
npm install
npm run dev
```

Open <http://localhost:3000>.

### Scripts

| script       | what it does                     |
| ------------ | -------------------------------- |
| `dev`        | `next dev --turbo`               |
| `build`      | production build                 |
| `start`      | serve production build           |
| `typecheck`  | `tsc --noEmit`                   |
| `lint`       | `next lint`                      |

## Structure

```
src/
  app/                  # App Router pages (home, products, departments, etc.)
  components/
    hero/               # 3D scanner + cinematic hero
    story/              # Scroll-driven scenes
    products/           # Product cards
    departments/        # Interactive hospital map
    finder/             # AI product finder
    compare/            # Equipment comparison tool
    trust/              # Case study grid
    search/             # Command palette (/ or ⌘K)
    downloads/          # Downloads grid
    contact/            # Contact form
    nav/                # Navbar, Footer, sticky consult bar
    ui/                 # Cursor, LoadingScreen, GlassCard, MagneticButton
  lib/
    data/               # Products, departments, timeline
    utils.ts            # cn(), r() float rounding, sanitizeText()
```

## Extending

- Swap the inline product data in `src/lib/data/` for your Sanity / Payload / Strapi CMS.
- Replace the primitive-based scanner in [`src/components/hero/HeroScanner.tsx`](src/components/hero/HeroScanner.tsx) with a Spline / Blender export loaded via `useGLTF` from drei.
- Add licensed Neue Montreal / Satoshi `.woff2` files under `public/fonts` and wire them to `--font-display` in [`src/app/layout.tsx`](src/app/layout.tsx).
