# Changelog

This project uses [Git Tags](https://git-scm.com/book/en/v2/Git-Basics-Tagging) to track major version milestones.

---

## `v2.0` (2026-12-22) — Modernized Vite + React SPA

### Architecture & Tech Stack
- Migrated from a legacy multi-page static HTML website to a **React 18 + Vite 5 + React Router 6 (`HashRouter`)** single-page application (SPA).
- Upgraded styling to **Bootstrap 5.3 + Modern CSS3** (CSS custom properties, Grid/Flexbox, glassmorphic navbar, fluid `clamp()` typography) and completely removed **jQuery 3.2** and **Popper 1.12**.
- Added **Framer Motion** (with `<MotionConfig reducedMotion="user">`) for smooth page transitions, layout filtering animations, and accordion transitions, while ensuring immediate first paint without blank/fade-in stalls.
- Replaced the render-blocking Font Awesome JS kit (`all.js`) with a local **Font Awesome 6 Free CSS webfont bundle**.
- Configured `base: './'` in `vite.config.js` so the site works seamlessly at both GitHub Pages root and repository subpaths.
- **Data-UI Separation**: All page content is organized into clean modules under `src/data/` (`profile.js`, `projects.js`, `activities.js`, `tableTennis.js`, `academic.js`), so adding or editing entries requires no HTML editing.

### Added
- **Global Cross-Page Search (`Ctrl+K` / `Cmd+K`)**: Instant search across projects, activities, table tennis events/equipment, academic links, and profile details, with keyboard navigation and direct jump-to-highlight routing.
- **Projects Page (`#/projects`)**:
  - Domain category filter pills (`All`, `Robotics & Control`, `AI & Vision`, `Simulation & Thermal`, `Web & Software`, `Design & Bio-Mechatronics`) plus instant keyword filtering.
  - Sticky desktop stage sidebar (`IntersectionObserver` scrollspy) that transforms into a horizontally scrollable pill bar on mobile.
  - **Lazy-loaded GIF hover previews**: Large 6–13 MB preview GIFs download only on hover (or tapping `Preview` on mobile), complete with a loading indicator.
  - Click-to-expand fullscreen `LightboxModal` for project images and previews.
- **Activities Page (`#/activities`)**:
  - **On-demand media loading**: Activity photos and videos load only when their accordion section is expanded, significantly speeding up initial page load.
  - Dual gallery modes: **`Carousel`** (touch swipe + keyboard arrow support) and **`Grid`** thumbnail overview.
  - Clean responsive header badges displaying location, date range, and photo/video counts.
- **Table Tennis Page (`#/hobbies/table-tennis`)**:
  - **Career Stats Dashboard**: Automatically aggregates 16 tournaments, overall record (`33W–22L`), career win rate (`60%`), and best run (`9W1L`) directly from `src/data/tableTennis.js`.
  - Year filter pills, `With Video` filter, and mobile view switcher (`Combined` / `Events` / `Gear`).
  - Click-to-load **`LiteYouTube`** video preview cards replacing heavy upfront `<iframe>` embeds.
- **Hobbies Hub (`#/hobbies`)**: Preserved the signature 4-corner layout and center `Hobbies` badge with readable glass overlays and interactive `Coming Soon` notifications.
- **Academic Resources Page (`#/hobbies/academic`)**: Reorganized into 6 responsive category cards with category pills and instant search.
- **Contact Page (`#/contact`)**: Added one-click email copy, real-time form validation, safe `encodeURIComponent` `mailto:` generation, and toast feedback.
- **Automation & Tooling**:
  - `.github/workflows/deploy.yml`: Automated GitHub Actions workflow to verify assets, build, and deploy to GitHub Pages on push to `main`.
  - `tooling/verify-assets.mjs`: Case-sensitive verifier checking all 287 unique static asset paths referenced in `src/` and `src/data/` to prevent broken links on Linux / GitHub Pages.
  - `tooling/postbuild.mjs`: Automatically generates `dist/.nojekyll` and 7 legacy HTML redirect stubs (`about.html`, `projects.html`, `activities.html`, `hobbies.html`, `hobbies_TT.html`, `hobbies_Aca.html`, `contact.html`).

### Fixed
- Fixed `<meta name="viewport" content="width=devicewidth...">` typo (corrected to `device-width`) across all 8 main pages and the standalone Tic-Tac-Toe game.
- Fixed case-sensitive filename mismatch in the Table Tennis page that broke on Linux / GitHub Pages: `images/hobbies/TT/fu-jen.JPG` → `images/hobbies/TT/fu-jen.jpg`.
- Fixed duplicate `10.jpg` entries at index 20 in both the Osaka and Kyoto galleries, restoring `20.jpg`.
- Replaced the legacy `$(".search *").filter(...)` DOM-hiding search bug with structured React state filtering.
- Removed the nested `.spy { height: 90vh }` scroll trap on the Projects page.
- Rebuilt mobile and tablet responsive layouts across all pages (resolved overlapping Home elements, narrow Table Tennis columns, fixed `480×360` YouTube iframes, and overflowing Activity carousels).
- Added `min-width: 0` on CSS Grid children and verified clean rendering across desktop (`1280×800`) and mobile (`390×844`) viewports with zero horizontal overflow.

### Removed
- Removed legacy AWS Elastic Beanstalk and PHP deployment files: `.elasticbeanstalk/`, `index.php`, and `composer.json`.
- Removed unused draft page `about_resume.html`.
- Removed legacy multi-page HTML files and the `styles/` and `scripts/` directories (all media assets and the standalone `projects/tic-tac-toe/` game were preserved via `git mv` under `public/`).

---

## `v1.0` (`aa396b4`) — Legacy Static Website

- Original multi-page static website built with **HTML5 + CSS3 + Vanilla JavaScript + Bootstrap 4.0 + jQuery 3.2 + Animate.css**.
- Included 8 main pages (`index.html`, `about.html`, `projects.html`, `activities.html`, `hobbies.html`, `hobbies_TT.html`, `hobbies_Aca.html`, `contact.html`) and the standalone `projects/tic-tac-toe/` game.
- Previously configured for both GitHub Pages and AWS Elastic Beanstalk (PHP 8.1).
