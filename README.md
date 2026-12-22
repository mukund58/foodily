# Foodily — Home One (React + JavaScript)

A React + JavaScript implementation of the **Foodily Home One** landing page, built by studying the DOM and CSS structure of `foodily.vercel.app/index.html` and migrating its authentic visual assets into `src/assets/`.

All navigation buttons and dropdown menus (`Home`, `About`, `Menu`, `Gallery`, `Blog`, `Contact`) are preserved in the header and footer using non-redirecting `#` links, keeping the UI minimal on Home One without cart state or popup modals.

---

## 1. Resource Migration into `src/assets/`

All authentic Foodily images, fonts, patterns, and UI sprite assets were consolidated inside `src/assets/` (and served in both dev and production builds via Vite's `copy-unbundled-src-assets` plugin in `vite.config.ts`):

- **`src/assets/images/`** (Foodily assets from `assets/images/`):
  - `logo.png`, `logo-small.png`, `logo-2.png` — Light, compact sticky, and dark mobile brand logos.
  - `main-slider/` — 3-slide hero imagery (`content-image-1.png`..`3.png`), directional botanical props (`icon-1.png`, `icon-2.png`, `icon-3.png`, `icon-6.png`, `icon-7.png`), fruit strip (`icons.png`), and bottom brush edge (`pattern-1.png`).
  - `background/` — Section wave & botanical patterns (`1.png`, `2.jpg`, `pattern-1.png`, `pattern-2.png`, `pattern-4.png`, `pattern-5.png`, `pattern-6.png`).
  - `icons/` — Detox & testimonial floating botanicals (`icon-1.png`..`icon-4.png`) and concentric ring guide (`circles.png`).
  - `resource/` — Juice bottles (`juice.png`, `juice-glass.png`), 8 beverage cards (`beverage-1.jpg`..`8.jpg`), deal glass sketch (`deal.png`), detox recipe icons & bottle (`recipe-1.png`..`4.png`, `recipe.png`), upcoming seasonal pour (`image-1.jpg`), testimonial avatar (`author-1.jpg`), blog thumbnails (`news-1.jpg`..`3.jpg`), and footer botanicals (`footer-pattern-1.png`, `footer-pattern-2.png`).
  - `gallery/` — 5-column gallery strip photography (`1.jpg`..`5.jpg`).
- **`src/assets/fonts/`** (2 font files):
  - `LillyBelle.woff` & `LillyBelle.ttf` — Exact brush display typeface used in the hero `<h1>` and giant `"yummy"` section watermarks.
- **`src/assets/media/`** (7 UI sprite/texture PNGs):
  - `btn-icon.png` & `btn-icon-1.png` — Circular leaf/arrow sprite icons inside `.foodily-btn-one` and `.foodily-btn-two`.
  - `separate.png` & `menu-separater.png` — Botanical section & menu dividers.
  - `pattern-3.png` — Vertical torn-paper edge used between the 50/50 columns in `UpcomingBeverageSection`.
  - `waves-shape.png` & `cross-out.png` — Decorative wave texture and custom close cursor for the info sidebar backdrop.

---

## 2. Project Structure & Component Architecture

Derived directly from the 9-section DOM structure inside `foodily.vercel.app/index.html`:

```text
src/
├── assets/                            # Single consolidated asset folder (images/, fonts/, media/)
├── data/
│   └── foodilyData.js                 # Home One content: hero slide, 8 beverages, detox recipe, testimonials, blog, gallery
├── utils/
│   ├── catalog.js                     # Email validation and index-wrap helpers
│   └── catalog.test.js                # Node test suite for catalog utilities
├── components/
│   ├── common/
│   │   ├── LoadingScreen.jsx          # Sage/blush themed preloader overlay with progress bar
│   │   ├── PillButton.jsx             # Foodily pill CTA buttons with circular sprite icons
│   │   └── SectionTitle.jsx           # Script subtitle + bold heading + botanical `.sec-separate` divider
│   ├── layout/
│   │   ├── Header.jsx                 # Transparent top header, scroll sticky header, `#` dropdowns & mobile drawer
│   │   └── Footer.jsx                 # Dark `#050505` footer with torn top edge, `#` links & newsletter form
│   └── home/                          # 9-section Home One composition
│       ├── HeroSlider.jsx             # 3-slide `.banner-section` carousel
│       ├── JuiceShowcaseSection.jsx   # `.juice-section` with "yummy" watermark & cold-pressed trio
│       ├── BeverageGridSection.jsx    # `.beverage-section` 4×2 category grid
│       ├── DealBannerSection.jsx      # `.deal-section` parallax promo disc & deal signup
│       ├── DetoxRecipeSection.jsx     # `.recipe-section` 4-ingredient detox layout
│       ├── UpcomingBeverageSection.jsx# `.fluid-section-one` 50/50 split with vertical torn divider
│       ├── TestimonialSection.jsx     # `.testimonial-section` customer quote carousel
│       ├── BlogSection.jsx            # `.news-section` 3-column blog & recipe cards
│       └── GalleryStripSection.jsx    # `.gallery-section` single-row photo strip
├── pages/
│   └── HomePage.jsx                   # Home One page composing the 9 sections
├── App.jsx                            # Minimal Home One shell (Header, HomePage, Footer)
├── main.jsx                           # React 19 entry point
└── index.css                          # Tailwind v4 `@theme` tokens, custom CSS utilities & keyframes
```

### Navigation & Button Behavior
- All top-level and dropdown links in `Header.tsx` (`Home`, `About`, `Menu`, `Gallery`, `Blog`, `Contact`) and `Footer.tsx` retain their full menu structure with `href="#"` and `e.preventDefault()`.
- Action buttons (`Buy Now`, `View All Products`, `All Product`, Search, Menu, Share) are kept as static UI buttons without opening popup windows or cart drawers.

---

## 3. Design System & Visual Structure

The visual design reproduces `foodily.vercel.app`'s warm botanical palette, organic torn-paper transitions, and layered typography:

- **Color Tokens** (defined via Tailwind CSS v4 `@theme` in `src/index.css`):
  - **Sage Olive (`--color-sage`)**: `#beb996` — Hero Slide 1 & 2 background, deal circle base, beverage card hover backdrop, footer heading underlines.
  - **Deep Sage (`--color-sage-deep`)**: `#9ca473` — Accent icon fill inside deal subscription button.
  - **Lavender Plum (`--color-lavender`)**: `#a79bac` — Hero Slide 3 (`style-two`) alternate backdrop.
  - **Blush Rose (`--color-blush`)**: `#de9190` — Primary pill CTA (`foodily-btn-one`), outline button borders, heading highlights, active state badges.
  - **Leaf Green (`--color-leaf` / `--color-leaf-bright`)**: `#91ad41` / `#96bc5b` — Primary button hover state and blog category tags.
  - **Warm Cream (`--color-cream`)**: `#f7eee2` — Split `UpcomingBeverageSection` background.
  - **Charcoal Ink (`--color-ink` / `--color-charcoal`)**: `#27272f` (headings/body) & `#050505` (footer background).
  - **Muted Copy (`--color-muted`)**: `#5e5e5e` — Paragraphs and secondary captions.

- **Organic Edges & Layering**:
  - **Hero Bottom Edge**: `main-slider/pattern-1.png` dry-brush white transition overlaps the bottom of the sage/lavender banner.
  - **Deal Section Top/Bottom**: `background/pattern-1.png` and `background/pattern-2.png` frame the parallax `background/2.jpg` photo.
  - **Upcoming Beverage Split**: `fluid-torn-divider` repeats `assets/media/pattern-3.png` vertically at `left: 100%` of the cream column to bridge into the outdoor beverage photo.
  - **Footer Top Edge**: `background/pattern-6.png` creates a ragged dark cutout into the `#050505` footer.

---

## 4. Typography & Fonts

Loaded via local `@font-face` (`LillyBelle`) and Google Fonts (`Poppins`, `Niconne`, `Tangerine`) in `index.html` and `src/index.css`:

| Role | Font Family | Implementation | Usage |
| :--- | :--- | :--- | :--- |
| **Body & Headings** | `Poppins` | `"Poppins", sans-serif` (weights 300–800) | Navigation, section headings (`h2`–`h6`), body copy, buttons |
| **Script Subtitles** | `Niconne` | `"Niconne", Georgia, cursive` (`.font-script`) | Section eyebrows (*Drink for Health*, *Best for You*, *Testimonial*, *News & Recipe*) |
| **Display Brush** | `LillyBelle` | `@font-face` `./assets/fonts/LillyBelle.woff` + `.ttf` (`.font-brush`) | Hero `<h1>` (*Healthy Smoothie*, `112px` on desktop) and giant `#fafafa` *"yummy"* section watermarks |
| **Menu / Script Accents** | `Tangerine` | `"Tangerine", Georgia, cursive` (`.font-tangerine`) | Decorative script accents |

---

## 5. Libraries & Technical Approach

| Package / Capability | Role in Project |
| :--- | :--- |
| **React 19 (`react`, `react-dom`)** | Component UI and local state (mobile menu, newsletter/deal validation, testimonial switcher) |
| **JavaScript (ES Modules + JSX)** | Clean `.js` / `.jsx` components and data modules |
| **Vite 8 (`vite`, `@vitejs/plugin-react`)** | Fast dev server, production bundling, and copying `src/assets/` into `dist/src/assets/` |
| **Tailwind CSS v4 (`@tailwindcss/vite`, `tailwindcss`)** | Utility-first layout, responsive grids, and `@theme` design tokens |
| **Lucide React (`lucide-react`)** | Crisp UI icons (search, chevrons, close, mail, phone) |
| **Node Built-in Test Runner** | Runs unit tests in `src/utils/catalog.test.js` |

Instead of bringing in heavy legacy dependencies from the original template (`Bootstrap`, `Swiper.js`, `WOW.js`, `Fancybox`), every interactive pattern (3-slide hero carousel, testimonial carousel, lightbox modal, sticky scroll header, slide-over info sidebar, and top-down search curtain) is implemented cleanly in React + pure CSS keyframes.

---

## 6. Logic of the Animations

All animations are defined in `src/index.css` and orchestrated through React state/CSS triggers:

1. **Hero Slide Choreographed Entrance (`HeroSlider.jsx`)**:
   - **Re-trigger mechanism**: The active slide container uses `key={slide.id}`. Whenever `activeIndex` changes (via autoplay every `6.5s`, `01/02/03` indicators, or Prev/Next buttons), React remounts the keyed slide wrapper so every CSS entrance animation plays cleanly from frame 0.
   - **Staggered sequence**:
     - `heroSlideFromRight` (`0.9s`, `0ms` delay): Slides the top-right blurred leaf (`icon-layer-one`) from `translateX(180px)` to `0` while fading in.
     - `heroSlideFromLeft` (`0.9s`, `350ms` delay): Slides the bottom-left fruit prop (`icon-layer-two`, visible at `2xl+`) from `translateX(-180px)` to `0`.
     - `heroUnfoldY` (`scaleY(0)` → `scaleY(1)` with `transform-origin: top`): Unfolds the headline (`300ms` delay), description (`550ms` delay), `Buy Now` button (`800ms` delay), and fruit icon strip (`1050ms` delay) sequentially top-to-bottom.
     - `heroFadeScale` (`250ms` delay): Settles the hero smoothie mason jars cleanly above the dry-brush bottom transition (`main-slider/pattern-1.png`).
   - Autoplay pauses on pointer hover (`onMouseEnter` / `onMouseLeave`).

2. **Continuous Ambient Botanical Motion**:
   - `leafSway` (`4.8s ease-in-out infinite`, anchored at `transform-origin: 96% -4%`): Gently pivots and drifts the top-right hero leaf.
   - `floatUpDown` (`5.2s ease-in-out infinite`): Vertical `22px` drift on the right-edge `juice-glass.png` in `JuiceShowcaseSection`.
   - `mintFloat` (`4.6s ease-in-out infinite`): Combines vertical `-10px` float with subtle `+5deg` rotation around `--mint-rot` on floating citrus/leaf props in `DetoxRecipeSection` and `TestimonialSection`.

3. **Card & Overlay Hover Micro-Interactions**:
   - **Beverage Cards (`.beverage-card-img`)**: Image sits over `#beb996` background; hovering scales (`1.06`), rotates (`2deg`), and fades opacity to `0.72` over `0.5s ease`.
   - **Blog Curtain Reveal (`.news-overlay-curtain`)**: Uses `transform: scaleX(0)` with `transform-origin: left center`; hovering transitions to `scaleX(1)` with `transform-origin: right center` (`0.4s ease`), creating a sweeping curtain wipe across the photo.
   - **Pill Buttons (`.foodily-btn-one` / `.foodily-btn-two`)**: Smoothly swap background (`#de9190` → `#91ad41` or outline → solid) while the circular sprite icon rotates `12deg` and scales `1.04`.

4. **Header & Sticky Bar**:
   - **Sticky Header**: `window.scrollY > 90` mounts the fixed header with `fadeInDown` (`animate-sticky-in`, `0.45s cubic-bezier(0.16, 1, 0.3, 1)`).

5. **Loading Screen & Progress Bar (`LoadingScreen.jsx`)**:
   - **Why a loading bar shows**:
     - Prevents **FOUT** (Flash of Unstyled Text) and layout shifts while custom fonts (`LillyBelle`, `Poppins`, `Niconne`) and large hero/background imagery load.
     - Gives clear visual progress feedback (`12%` → `100%`) using Foodily's palette (`#beb996` sage backdrop, white logo, `#de9190` blush-to-`#91ad41` leaf pill bar) while `HomePage` mounts and preloads behind it.
   - **Lifecycle**: Advances incrementally on an interval, waits for `window` `load`, `document.fonts.ready`, and a `650ms` minimum display (capped at `1800ms` so it never hangs), hits `100%`, invokes `onFinish` (`ready = true` in `App.jsx` so `HeroSlider` starts its entrance animations and slide timer right as the curtain lifts), fades out over `500ms`, and unmounts.

6. **Accessibility (`prefers-reduced-motion`)**:
   - `@media (prefers-reduced-motion: reduce)` disables all looping ambient and entrance animations (`animation: none !important`), and `HeroSlider` disables automatic slide rotation when reduced motion is preferred.

---

## 7. Running, Building & Testing

**Prerequisites:** Node.js (v18+)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server (port `3000`):
   ```bash
   npm run dev
   ```
3. Build for production (`dist/`):
   ```bash
   npm run build
   ```
4. Run catalog unit tests:
   ```bash
   npm test
   ```
