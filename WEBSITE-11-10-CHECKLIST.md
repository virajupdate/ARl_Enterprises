# The 11/10 Website Checklist — Reusable Template

A generic, stack-agnostic quality plan for shipping excellent websites. Copy
this file into any project and work top to bottom. It assumes nothing about
the framework (React/Next/Vue/Svelte/Astro/plain HTML) — adapt the file paths.

Legend: `[ ]` todo · `[~]` in progress · `[x]` done · ⭐ = highest impact · N/A = not applicable

> **How to use:** Start with §0 (blockers), then do one ⭐ item per category.
> Re-run the audits in §11 before every release. Keep the Definition of Done honest.

---

## 0. Launch blockers (nothing ships until these are clear)

- [ ] ⭐ All placeholder content replaced: emails, phone numbers, addresses, names, copy.
- [ ] ⭐ Real production **domain / base URL** configured (canonical, sitemap, robots, OG all depend on it).
- [ ] ⭐ Secrets in a secrets manager / env — never committed. `.env.example` documents every key.
- [ ] Legal pages present and accurate: Privacy, Terms, Cookie notice (if applicable).
- [ ] Contact / lead path actually delivers (email transport, CRM, or webhook verified end-to-end).
- [ ] Analytics + error monitoring wired and receiving events in production.
- [ ] Favicon, app icons, and web manifest use the real brand mark at all sizes.

---

## 1. Architecture & Structure

- [ ] Clear separation of concerns: data layer, UI components, routing, config.
- [ ] Single source of truth for shared data (contact info, nav, feature flags) — no duplicated literals.
- [ ] Consistent component primitives (Section, Container, Button, Card) instead of copy-pasted class strings.
- [ ] Every async/route boundary has loading + error states.
- [ ] Rendering strategy is intentional per route (static / ISR / SSR / client) and documented.
- [ ] No dead code, unused deps, or commented-out blocks left behind.
- [ ] Environment config validated at startup (fail fast on missing/invalid env).

## 2. Security

- [ ] ⭐ Strict **Content-Security-Policy** (nonce or hash based; no `unsafe-inline`/`unsafe-eval` in prod).
- [ ] ⭐ Security headers: HSTS, `X-Frame-Options`/`frame-ancestors`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP/CORP.
- [ ] Force HTTPS (redirect HTTP → HTTPS), respect `X-Forwarded-Proto` behind proxies.
- [ ] All user input validated server-side (schema validation) and output-encoded; no raw HTML injection.
- [ ] Forms protected: CSRF/same-origin check, honeypot or CAPTCHA, body-size cap, rate limiting.
- [ ] Dependencies audited (`npm audit` / Dependabot / Snyk); no known-exploitable advisories.
- [ ] No secrets in client bundle; auth tokens `HttpOnly` + `Secure` + `SameSite`.
- [ ] `/.well-known/security.txt` + a `SECURITY.md` disclosure policy.
- [ ] OWASP Top 10 review done (injection, broken access control, SSRF, etc.).

## 3. Performance

- [ ] ⭐ Core Web Vitals green on **mobile**: LCP < 2.5s, CLS < 0.1, INP < 200ms.
- [ ] ⭐ Ship minimal JS: code-split below-the-fold, tree-shake, avoid heavy deps.
- [ ] Images optimized: modern formats (AVIF/WebP), responsive `srcset`/`sizes`, explicit dimensions (no CLS).
- [ ] Fonts optimized: `font-display: swap`, preload the LCP font, subset if possible.
- [ ] Preload/prefetch the LCP resource; `fetchpriority="high"` on the hero image.
- [ ] Caching: long-lived immutable hashed assets, sensible HTML/API cache headers.
- [ ] Defer/lazy-load offscreen media and third-party scripts.
- [ ] A performance budget exists and is checked in CI (bundle size, LCP).

## 4. Code Quality

- [ ] ⭐ Type safety (TS strict or equivalent); no `any`/implicit-any escapes.
- [ ] ⭐ Linter + formatter enforced in CI and via pre-commit hook.
- [ ] Unit tests for core logic (data helpers, validation, utilities).
- [ ] At least one end-to-end smoke test of the primary user journey.
- [ ] Consistent naming, file structure, and import conventions.
- [ ] Meaningful comments/JSDoc only where intent isn't obvious — no noise.
- [ ] CI pipeline: install → typecheck → lint → test → build, all green.

## 5. Content & Consistency

- [ ] Real, proofread copy (spelling, grammar, tone) — zero lorem ipsum.
- [ ] Consistent CTA language and button labels site-wide.
- [ ] Standardized formatting for dates, numbers, and currency (locale-aware).
- [ ] Consistent voice/terminology (one word per concept).
- [ ] Every page has a clear purpose and a primary call to action.
- [ ] Empty/zero/error states have thoughtful copy, not blank screens.

## 6. Accessibility (WCAG 2.2 AA)

- [ ] ⭐ Zero **axe** violations on every route.
- [ ] ⭐ Full **keyboard** operability; visible focus indicators everywhere.
- [ ] Semantic HTML: landmarks, one `<h1>` per page, logical heading order.
- [ ] Color contrast ≥ 4.5:1 (body) / 3:1 (large text & UI).
- [ ] All images have meaningful `alt`; decorative images marked empty.
- [ ] Forms: labels, error messaging, and `aria-live` for dynamic updates.
- [ ] Respect `prefers-reduced-motion`; no motion-only information.
- [ ] Skip-to-content link; focus management on route change / modal open.
- [ ] Screen-reader pass (NVDA / VoiceOver) on key flows.

## 7. SEO & Discoverability

- [ ] ⭐ Per-page title + meta description; canonical URLs.
- [ ] ⭐ Open Graph + Twitter card metadata with a real preview image per page type.
- [ ] Structured data (JSON-LD) appropriate to content (Organization, Product, Article, Breadcrumb, FAQ).
- [ ] `sitemap.xml` + `robots.txt` correct and submitted to Search Console.
- [ ] Clean, human-readable URLs; proper 301s for any moved pages.
- [ ] `hreflang` set if multi-language; language declared on `<html lang>`.
- [ ] All structured data validated in the Rich Results test.

## 8. Imagery & Media

- [ ] ⭐ Real, licensed/owned imagery (no unlicensed stock or scraped assets).
- [ ] Correct aspect ratios and 2× assets for retina.
- [ ] Descriptive, specific `alt` text (not filenames).
- [ ] Compressed and format-optimized; per-asset size budget respected.
- [ ] Graceful fallback/placeholder while media loads or if it fails.
- [ ] Video/media: captions, poster frames, no autoplay-with-sound.

## 9. Responsive & Cross-Platform

- [ ] Verified at mobile / tablet / desktop / ultrawide breakpoints.
- [ ] Touch targets ≥ 44×44px; no hover-only affordances on touch.
- [ ] Tested on latest Chrome, Firefox, Safari (incl. iOS Safari) and Edge.
- [ ] Handles slow networks and offline gracefully (skeletons, retries).
- [ ] Print stylesheet where users are likely to print (invoices, specs, tickets).
- [ ] Dark mode works (if supported) with no FOUC and correct contrast — or is intentionally omitted.

## 10. Reliability & Operations

- [ ] Custom 404 and 500 pages that help the user recover (search, top links).
- [ ] Health-check endpoint for uptime monitoring.
- [ ] Structured logging with correlation IDs; no PII/secrets in logs.
- [ ] Graceful degradation when third-party services fail.
- [ ] Backups / rollback plan for content and data.
- [ ] Automated deploy pipeline; reproducible builds; documented rollback.

## 11. Pre-release audits (run every release)

- [ ] Lighthouse ≥ 95 in all four categories on mobile.
- [ ] axe / accessibility scan: zero violations.
- [ ] Security header + CSP scan (e.g. securityheaders.com / observatory).
- [ ] Broken-link crawl across the whole site.
- [ ] Cross-browser + responsive smoke test.
- [ ] Load/perf spot check on the heaviest page.

---

## Definition of Done (11/10)

- [ ] All §0 launch blockers cleared.
- [ ] Lighthouse ≥ 95 across Performance / Accessibility / Best Practices / SEO on mobile.
- [ ] Zero accessibility (axe) violations on every route.
- [ ] Real content and imagery everywhere — zero placeholders.
- [ ] CI green: typecheck + lint + unit + e2e smoke.
- [ ] Security headers verified by an automated scan; no open advisories.
- [ ] Monitoring, error tracking, and analytics live in production.
- [ ] The primary user journey is fast, obvious, and delightful on a mid-range phone.

---

### The "+1" — what turns a 10 into an 11

- [ ] One signature micro-interaction that feels premium (and respects reduced-motion).
- [ ] Genuine social proof: named testimonials, real metrics, case studies.
- [ ] Zero-jank scroll and instant-feeling navigation (prefetch on intent).
- [ ] Thoughtful empty/error/loading states that never feel broken.
- [ ] A memorable, on-brand detail most competitors skip.
