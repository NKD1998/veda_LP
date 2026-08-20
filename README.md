# Veda — Stable Evershine

Marketing site for **Veda**, a residential development by Stable Evershine Builders Pvt. Ltd.
Single-page architectural editorial: nine chapters, eighteen project renders, scroll-driven motion.

---

## Run it

No build step. Serve the folder over HTTP (ES modules and `fetch` need an origin — opening
`index.html` from the filesystem will block `data/veda.js`).

```bash
npx serve .          # or: python3 -m http.server 8080
```

Then open http://localhost:3000 (or :8080).

External runtime dependencies, both from CDN: React 18 (loaded by `support.js`) and
Google Fonts (Cormorant Garamond + Jost). Everything else is local.

---

## Project facts live in ONE file

`data/veda.js` is the single source of truth. Every `[TBC]` on the page is driven from it.
Replace a `null` with the approved value, reload, done — no markup changes.

```js
location: null,          // → '[TBC]' on the page
location: 'Andheri West, Mumbai',   // → renders everywhere it appears
```

**Still awaiting approved values:** location, locationShort, addressFull, rera,
configurations, storeys, landArea, possession, salesPhone, salesPhoneHref, whatsapp,
brochureUrl, the six `distances` entries, and per-plan `config` / `carpet`.

Plans work the same way. `plans[n].image: null` renders the editorial
`[PLAN ASSET REQUIRED]` frame instead of a fabricated plan — drop in a path and it
replaces the placeholder with no layout change.

**Still awaiting assets:** monochrome logo (nav + footer), plan renders 02–03,
masterplan, lobby render, bathroom render. Tracked in `pendingAssets` in the same file.

---

## Structure

```
index.html                 the whole page (markup + logic, no bundler)
support.js                 rendering runtime — do not edit
data/veda.js               ← all project facts
img/                       optimized renders: <name>.jpg (native) + <name>-900.jpg (mobile)
assets/                    brand marks
src/Veda.dc.html           design source this page was authored from
```

### Images

Source renders were supplied as ~2.4 MB PNGs (42 MB total). `img/` holds JPEG derivatives at
**identical pixel dimensions** — no crops, no re-composition — plus 900px-wide variants:
7.4 MB total, ~1.5 MB on mobile. Every `<img>` carries `srcset`, `sizes` and intrinsic
`width`/`height` (zero CLS).

To add a render: export at native size to `img/<name>.jpg` (q≈0.84) and `img/<name>-900.jpg` (q≈0.80).

Each of the 18 renders is used exactly once, by design.

---

## The nine chapters

| # | id | Ground | Lead image |
|---|----|--------|-----------|
| 01 Arrive | `#top` | near-black | hero exterior, golden hour |
| 02 Discover | `#chapter-02` | cream → dark | day ⇄ evening exteriors |
| 03 Architecture | `#chapter-03` | charcoal | façade detail |
| 04 Residences | `#chapter-04` | cream | living, bedroom, kitchen, dining, plan |
| 05 Life | `#chapter-05` | cream | balcony, lawn, shaded walk |
| 06 Amenities | `#chapter-06` | near-black | pool + lounge, play garden, fitness |
| 07 Location | `#chapter-07` | cream | aerial connectivity |
| 08 The Developer | `#chapter-08` | charcoal | arrival gate |
| 09 Visit Veda | `#chapter-09` | near-black | — |

---

## Design tokens

**Colour** — cream `#EDE7DE`, panel cream `#F5F0E8`, ink `#1A1712`, body `#4A4238`,
metadata `#8A7C6A`, bronze `#6B5843`, charcoal `#12100D`, near-black `#0B0B0C`,
light-on-dark `#F4EFE8`, accent `--veda-accent: #E07B29` (Stable Evershine orange —
chapter numerals, `[TBC]` values, focus rings only; never a surface).

**Type** — display: Cormorant Garamond 300. UI/body: Jost 300/400.
- Hero wordmark `clamp(78px, 20vw, 392px)`, tracking `.05em`
- Chapter statement `clamp(38px, 7vw, 132px)`
- Section title `clamp(32px, 4.2vw, 80px)`
- Body `clamp(16px, 1.1vw, 18px)` / 1.85
- Metadata + CTA 11px, uppercase, tracking `.22em`

**Layout** — 12-column grids, `gap: clamp(16px, 2vw, 32px)`, page inset
`clamp(18px, 7vw, 140px)`. Breakpoint at 860px (JS-driven). No absolute positioning for
composition and no negative margins in content grids: text and imagery never share a cell.

**Motion** — one easing family, `cubic-bezier(.22, 1, .36, 1)`. Reveals 1.1s
(0.72× on mobile). Eight scroll transitions: curved masks, day→evening dissolve, image
contraction, slit expansion, circular reveal, panel drift, aerial expansion, quiet close.
All `transform`/`opacity`/`clip-path`, rAF-throttled. `prefers-reduced-motion` resolves
every transition to its end state and detaches the scroll listener.

---

## Conversion

Primary **Book a site visit** (nav, hero, form, mobile bar) · secondary **Download brochure**
(wire to `brochureUrl`) · **WhatsApp** (built from `whatsapp`). The form is presentational —
POST it to your CRM/endpoint in the `submit` handler in `index.html`.

---

## Legal

Renders are artist's impressions. Bracketed values are placeholders pending approved
project information — do not publish while any `[TBC]` remains visible.
