# Foodily — Home One

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=20232A" alt="React 19" />
  <img src="https://img.shields.io/badge/JavaScript-ES_Modules-F7DF1E?style=for-the-badge&logo=javascript&logoColor=000000" alt="JavaScript ES Modules" />
  <img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=ffffff" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=ffffff" alt="Tailwind CSS v4" />
</p>
<p align="center">
  <img src="https://img.shields.io/badge/Icons-Lucide-F67373?style=flat-square&logo=lucide&logoColor=ffffff" alt="Lucide icons" />
  <img src="https://img.shields.io/badge/Project-Landing_Page-9CA473?style=flat-square" alt="Landing page project" />
</p>


A React 19 and JavaScript implementation of the **Foodily Home One** landing page. 

---

## 1. Asset Organization

Foodily images, fonts, patterns, and UI sprite assets are stored under `src/assets/`.

### `src/assets/images/`

- **Root images:** `logo.png`, `logo-small.png`, and `logo-2.png` — brand logo variations.
- **`main-slider/`:** Hero slide images, decorative botanical illustrations, fruit strip, and the hero section's bottom brush-edge image.
- **`background/`:** Background photographs and decorative section patterns.
- **`icons/`:** Decorative botanical illustrations and the concentric-ring graphic.
- **`resource/`:** Juice imagery, beverage-card images, recipe illustrations, seasonal beverage image, testimonial avatar, blog thumbnails, and footer decorations.
- **`gallery/`:** Five images used in the gallery strip.

### `src/assets/fonts/`

- `LillyBelle.woff`
- `LillyBelle.ttf`

These files provide the brush-style display typeface used for the hero heading and decorative section text.

### `src/assets/media/`

- `btn-icon.png` and `btn-icon-1.png` — button sprite icons.
- `separate.png` and `menu-separater.png` — decorative section and menu dividers.
- `pattern-3.png` — torn-paper divider used in the upcoming beverage section.
- `waves-shape.png` and `cross-out.png` — decorative textures used by the interface.

The project uses the Vite asset-copying configuration in `vite.config.ts` to make the required source assets available in the production output.

---

## 2. Project Structure

The application is divided into common UI components, layout components, page sections, and data/utilities.

```text
src/
├── assets/
│   ├── fonts/
│   ├── images/
│   └── media/
├── data/
│   └── foodilyData.js
├── utils/
│   ├── catalog.js
│   └── catalog.test.js
├── components/
│   ├── common/
│   │   ├── LoadingScreen.jsx
│   │   ├── PillButton.jsx
│   │   └── SectionTitle.jsx
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   └── home/
│       ├── HeroSlider.jsx
│       ├── JuiceShowcaseSection.jsx
│       ├── BeverageGridSection.jsx
│       ├── DealBannerSection.jsx
│       ├── DetoxRecipeSection.jsx
│       ├── UpcomingBeverageSection.jsx
│       ├── TestimonialSection.jsx
│       ├── BlogSection.jsx
│       └── GalleryStripSection.jsx
├── pages/
│   └── HomePage.jsx
├── App.jsx
├── main.jsx
└── index.css
```

### Component responsibilities

| Component | Responsibility |
|---|---|
| `LoadingScreen.jsx` | Displays the themed loading screen and progress bar. |
| `PillButton.jsx` | Reusable Foodily-style CTA button with a circular sprite icon. |
| `SectionTitle.jsx` | Renders section subtitles, headings, and decorative dividers. |
| `Header.jsx` | Renders the main navigation, sticky header, dropdowns, and mobile navigation. |
| `Footer.jsx` | Renders the footer, navigation links, and newsletter form. |
| `HeroSlider.jsx` | Displays the three-slide hero carousel. |
| `JuiceShowcaseSection.jsx` | Presents the juice showcase and cold-pressed beverage content. |
| `BeverageGridSection.jsx` | Displays the beverage category grid. |
| `DealBannerSection.jsx` | Displays the promotional banner and deal signup area. |
| `DetoxRecipeSection.jsx` | Presents the detox recipe and its ingredients. |
| `UpcomingBeverageSection.jsx` | Displays the upcoming beverage section in a split layout. |
| `TestimonialSection.jsx` | Displays customer testimonials. |
| `BlogSection.jsx` | Displays blog and recipe cards. |
| `GalleryStripSection.jsx` | Displays the gallery image strip. |
| `HomePage.jsx` | Composes the nine home-page sections. |
| `foodilyData.js` | Stores content used by the home-page sections. |
| `catalog.js` | Contains catalog-related helper functions, including email validation and index wrapping. |
| `catalog.test.js` | Tests the catalog utility functions. |

### Navigation and button behavior

- Header and footer navigation items retain the original menu structure.
- Navigation links currently use `href="#"` and prevent the browser's default navigation behavior.
- CTA and other action buttons should be treated as presentation-only unless a corresponding action is implemented in the component.

---

## 3. Design System

### Color palette badges

The badges below provide a quick visual reference for the project's theme colors.

<p align="left">
  <img src="https://img.shields.io/badge/Sage%20Olive-%23beb996?style=for-the-badge&labelColor=333333" alt="Sage Olive #beb996" />
  <img src="https://img.shields.io/badge/Deep%20Sage-%239ca473?style=for-the-badge&labelColor=333333" alt="Deep Sage #9ca473" />
  <img src="https://img.shields.io/badge/Lavender%20Plum-%23a79bac?style=for-the-badge&labelColor=333333" alt="Lavender Plum #a79bac" />
  <img src="https://img.shields.io/badge/Blush%20Rose-%23de9190?style=for-the-badge&labelColor=333333" alt="Blush Rose #de9190" />
  <img src="https://img.shields.io/badge/Leaf%20Green-%2391ad41?style=for-the-badge&labelColor=333333" alt="Leaf Green #91ad41" />
  <img src="https://img.shields.io/badge/Bright%20Leaf-%2396bc5b?style=for-the-badge&labelColor=333333" alt="Bright Leaf #96bc5b" />
  <img src="https://img.shields.io/badge/Warm%20Cream-%23f7eee2?style=for-the-badge&labelColor=333333" alt="Warm Cream #f7eee2" />
  <img src="https://img.shields.io/badge/Charcoal%20Ink-%2327272f?style=for-the-badge&labelColor=333333" alt="Charcoal Ink #27272f" />
  <img src="https://img.shields.io/badge/Muted%20Copy-%235e5e5e?style=for-the-badge&labelColor=333333" alt="Muted Copy #5e5e5e" />
</p>

The interface uses a warm botanical color palette, organic section transitions, and layered typography.

### Color palette

| Token | Hex value | Usage |
|---|---|---|
| `--color-sage` | `#beb996` | Hero backgrounds, deal section, and beverage-card hover background. |
| `--color-sage-deep` | `#9ca473` | Accent details in the deal section. |
| `--color-lavender` | `#a79bac` | Alternate hero-slide background. |
| `--color-blush` | `#de9190` | Primary CTA buttons, borders, and heading accents. |
| `--color-leaf` | `#91ad41` | Button hover state and blog category accents. |
| `--color-leaf-bright` | `#96bc5b` | Brighter green accent. |
| `--color-cream` | `#f7eee2` | Upcoming beverage section background. |
| `--color-ink` | `#27272f` | Headings and body text. |
| `--color-charcoal` | `#050505` | Footer background. |
| `--color-muted` | `#5e5e5e` | Paragraphs and secondary text. |

These tokens are defined in `src/index.css` using Tailwind CSS v4's `@theme` configuration.

### Organic edges and decorative layers

- **Hero section:** `main-slider/pattern-1.png` creates the brush-style transition at the bottom of the hero.
- **Deal section:** Background patterns frame the promotional background image.
- **Upcoming beverage section:** `media/pattern-3.png` creates the torn-paper divider between the two columns.
- **Footer:** `background/pattern-6.png` creates the decorative top edge of the footer.

---

## 4. Typography

The project combines local font files with Google Fonts.

| Role | Font | Usage |
|---|---|---|
| Body and headings | Poppins | Navigation, headings, body text, and buttons. |
| Script subtitles | Niconne | Decorative section subtitles. |
| Brush display | LillyBelle | Hero heading and large decorative text. |
| Script accents | Tangerine | Additional decorative typography. |

`LillyBelle` is loaded locally through `@font-face`. Poppins, Niconne, and Tangerine are loaded through the font configuration in the application.

---

## 5. Libraries and Technical Approach

| Technology | Purpose |
|---|---|
| React 19 | Component-based UI and local component state. |
| JavaScript (ES modules and JSX) | Application logic and component implementation. |
| Vite 8 | Development server and production build tooling. |
| Tailwind CSS v4 | Utility-first styling and theme tokens. |
| Lucide React | Interface icons. |
| Node.js test runner | Runs the unit tests for catalog utilities. |

The project avoids relying on the original template's larger legacy dependencies, such as Bootstrap, Swiper.js, WOW.js, and Fancybox. UI behavior and animations are implemented with React and CSS where required.

---

## 6. Animations and UI Behavior

Animations are primarily defined in `src/index.css` and triggered by component state or CSS.

### 6.1 Hero slider

The hero section contains three slides.

- The active slide is rendered using a keyed wrapper (`key={slide.id}`), allowing its entrance animation to run again when the active slide changes.
- The active slide can change through the carousel controls and, when enabled, automatic rotation.
- The slide entrance uses staggered animations for decorative images, the heading, description, CTA, and fruit illustration.
- Automatic rotation pauses while the pointer is over the slider.

### 6.2 Ambient decorative motion

CSS keyframes add subtle movement to selected decorative images:

- `leafSway` gently rotates the hero leaf.
- `floatUpDown` moves the juice-glass illustration vertically.
- `mintFloat` adds a small floating and rotating effect to selected botanical decorations.

### 6.3 Hover interactions

- **Beverage cards:** The image scales and rotates slightly on hover.
- **Blog cards:** A curtain-style overlay animates across the image.
- **Pill buttons:** Background colors transition on hover, while the circular sprite icon rotates and scales slightly.

### 6.4 Sticky header

The sticky header is shown after the page is scrolled beyond the configured scroll threshold. It uses a downward fade-in animation.

### 6.5 Loading screen

The loading screen displays a themed progress bar while the application prepares its main content.

The loading lifecycle coordinates the progress indicator with page loading and font readiness, applies a minimum display duration, and then fades out before being removed.

### 6.6 Reduced-motion support

The stylesheet includes a `prefers-reduced-motion: reduce` media query to disable decorative and entrance animations for users who prefer reduced motion. Automatic hero rotation is also disabled when reduced motion is requested.

---

## 7. Installation and Usage

### Prerequisites

- Node.js 18 or later
- npm

### 1. Clone the repository

```bash
git clone <repository-url>
cd <project-directory>
```

Replace the placeholders with your repository URL and project directory.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The development server is configured to use port `3000` if that is the port specified in the Vite configuration.

### 4. Create a production build

```bash
npm run build
```

The production output is generated in the `dist/` directory.

### 5. Run unit tests

```bash
npm test
```

This runs the catalog utility tests using Node.js's built-in test runner.

---

## 8. Project Notes

- The project focuses on recreating the Foodily Home One landing-page experience.
- Page content is separated from presentation components where practical.
- Images, fonts, and decorative assets are stored locally in `src/assets/`.
- Navigation links are placeholders and do not currently lead to separate pages.
- Confirm that the package scripts, Vite configuration, asset paths, and described interactions match the current source code before publishing this README.
