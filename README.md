# Wuu's World — Personal Website (`TigerWuu`)

Personal portfolio & hobby website showcasing robotics projects, college activities, table tennis journey, and curated academic resources.

Modernized from a static multi-page HTML/Bootstrap 4/jQuery site into a **Vite + React** single-page application (SPA), fully compatible with **GitHub Pages** via automated GitHub Actions deployment.

## Tech Stack

- **Framework**: React 18 + Vite 5
- **Routing**: React Router 6 (`HashRouter` for seamless GitHub Pages compatibility + legacy `.html` redirect stubs)
- **Styling**: Bootstrap 5.3 + Modern CSS3 (Custom Properties, Grid, Flexbox, Glassmorphism, `clamp()`)
- **Animation**: Framer Motion (page transitions, layout animations, accordion transitions, hover interactions)
- **Icons & Fonts**: Font Awesome 6 Free (local CSS webfont bundle) + Google Fonts (`Bebas Neue`, `Kdam Thmor Pro`, `Smooch`, `Inter`)
- **Deployment**: GitHub Actions (`.github/workflows/deploy.yml`) -> GitHub Pages

## Key Upgrades

- **Global Cross-Page Search (`Ctrl+K` / `Cmd+K`)**: Instant search across projects, activities, table tennis tournaments/equipment, academic links, and profile info.
- **Data-Driven Architecture (`src/data/`)**: Content is separated from UI components so adding a project or tournament only requires editing a clean JS module.
- **On-Demand Media Loading**: Activity galleries and project hover GIF previews only download when expanded/hovered; YouTube videos use lightweight click-to-load `LiteYouTube` cards.
- **Full Responsive Design**: Fixed legacy `devicewidth` viewport bug; rebuilt layouts for Home, Projects (sticky sidebar on desktop / scrollable pill bar on mobile), Activities, and Table Tennis timeline.
- **Case-Sensitive Asset Verification**: Automated `npm run verify` prevents broken links on Linux/GitHub Pages (fixed `fu-jen.JPG` -> `fu-jen.jpg` and duplicate `10.jpg` entries in Osaka/Kyoto galleries).
- **Removed AWS Elastic Beanstalk**: Cleaned up legacy `.elasticbeanstalk/`, `index.php`, and `composer.json`.
- **Standalone Tic-Tac-Toe Preserved**: Still accessible at `projects/tic-tac-toe/dst/index.html`.

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages auto-deploy workflow
├── public/                        # Static media & legacy standalone apps
│   ├── images/
│   ├── videos/
│   ├── profiles/                  # CV & Resume PDFs
│   └── projects/                  # Project PDFs & Tic-Tac-Toe game
├── src/
│   ├── components/                # Shared UI (Navbar, Masthead, Footer, Search, Lightbox, etc.)
│   ├── data/                      # Structured content modules (easy to update!)
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── activities.js
│   │   ├── tableTennis.js
│   │   └── academic.js
│   ├── pages/                     # All 8 SPA pages
│   ├── styles/global.css          # Theme tokens & responsive styles
│   ├── App.jsx
│   └── main.jsx
├── tooling/
│   ├── verify-assets.mjs          # Case-sensitive static asset checker
│   └── postbuild.mjs              # Writes dist/.nojekyll + legacy HTML redirects
├── index.html
├── vite.config.js
└── package.json
```

## Local Development

```bash
# Install dependencies (on Windows PowerShell, use npm.cmd if scripts are restricted)
npm install

# Start dev server with hot reload
npm run dev

# Verify every referenced asset exists with exact case-sensitivity
npm run verify

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

## How to Add Content

- **Add a new Project**: Edit `src/data/projects.js` and append an entry to the relevant stage's `projects` array.
- **Add a Table Tennis Tournament or Setup**: Edit `src/data/tableTennis.js` — win/loss totals, win rate, and best run update automatically!
- **Add an Activity Album**: Drop photos/videos into `public/images/activities/<folder>/` and add an entry in `src/data/activities.js`.
- **Update CV / Resume PDF**: Drop the new PDF into `public/profiles/` and update `documents` in `src/data/profile.js`.
- **Add an Academic Resource**: Edit `src/data/academic.js`.

## GitHub Pages Deployment Setup

When merging `feat/modernize-website` into `main`:

1. Open your GitHub repository **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Pushing to `main` will automatically run `npm ci`, `npm run verify`, `npm run build`, and publish `./dist` to GitHub Pages.

Legacy bookmarks like `/about.html`, `/projects.html`, `/activities.html`, `/hobbies.html`, `/hobbies_TT.html`, `/hobbies_Aca.html`, and `/contact.html` automatically redirect to the corresponding SPA route.
