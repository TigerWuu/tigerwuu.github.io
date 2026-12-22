# Wuu's World — Personal Website (`TigerWuu`)

Personal portfolio and hobby website showcasing robotics and control projects, college activities, table tennis events and equipment history, and curated academic resources.

> See [CHANGELOG.md](./CHANGELOG.md) for version history (current version: **`v2.0`**; legacy static website tag: **`v1.0`**).

---

## Tech Stack

- **Framework**: React 18 + Vite 5
- **Routing**: React Router 6 (`HashRouter`, GitHub Pages compatible with automatic legacy `.html` redirects)
- **Styling**: Bootstrap 5.3 + Modern CSS3 (CSS custom properties, Grid/Flexbox, glassmorphism, fluid `clamp()` typography)
- **Animation**: Framer Motion
- **Icons & Fonts**: Font Awesome 6 Free (local CSS webfont bundle) + Google Fonts (`Bebas Neue`, `Kdam Thmor Pro`, `Smooch`, `Inter`)
- **Deployment**: GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages

---

## Project Structure (3-Layer Separation)

```text
├── .github/workflows/deploy.yml   # GitHub Pages automated build & deploy workflow
├── public/                        # Static assets copied verbatim into dist/
│   ├── images/                    # Photos and GIFs
│   ├── videos/                    # Video files
│   ├── profiles/                  # CV and Resume PDFs
│   └── projects/                  # Project PDFs and standalone tic-tac-toe/ game
├── src/
│   ├── data/                      # Layer 1: Content (text, image paths, links)
│   │   ├── profile.js             # Bio, education, skill badges, social links
│   │   ├── projects.js            # 8 stages, 22 projects
│   │   ├── activities.js          # 7 activity albums and video lists
│   │   ├── tableTennis.js         # Equipment eras, tournament records, videos
│   │   └── academic.js            # Curated academic/learning resources
│   ├── pages/                     # Layer 2: Layout templates & page interactions
│   │   ├── HomePage.jsx
│   │   ├── AboutPage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── ActivitiesPage.jsx
│   │   ├── HobbiesPage.jsx
│   │   ├── HobbiesTTPage.jsx
│   │   ├── HobbiesAcaPage.jsx
│   │   └── ContactPage.jsx
│   ├── components/                # Shared UI components (Navbar, Masthead, Footer, Search, Lightbox, etc.)
│   ├── styles/global.css          # Layer 3: Theme tokens, colors, column ratios, responsive breakpoints
│   ├── App.jsx                    # Router and global shell
│   └── main.jsx                   # React entry point
├── tooling/
│   ├── verify-assets.mjs          # Case-sensitive static asset checker
│   └── postbuild.mjs              # Generates dist/.nojekyll and legacy HTML redirect pages
├── CHANGELOG.md                   # Version release notes
├── index.html                     # Vite SPA entry
├── vite.config.js                 # Vite config (base: './')
└── package.json
```

---

## Local Development

> **Note**: Because the project now uses React + Vite, browsers cannot directly execute `.jsx` files from the project root. Please use **`npm run dev`** instead of VS Code's Go Live extension — it provides the same live-reload preview whenever you save changes.
> On Windows PowerShell, if `.ps1` script execution is restricted, use **`npm.cmd`** instead of `npm`.

```powershell
# 1. Install dependencies (first time or after pulling dependency updates)
npm.cmd install

# 2. Start local dev server with hot reload (React equivalent of Go Live)
npm.cmd run dev

# 3. Verify all referenced images, videos, and PDFs exist with exact case-sensitivity
npm.cmd run verify

# 4. Build production static bundle into dist/
npm.cmd run build

# 5. Preview the production dist/ bundle locally
npm.cmd run preview
```

---

## How to Add or Update Content

All content lives under `src/data/` — no need to copy/paste large HTML `<div>` blocks:

- **Add a Table Tennis tournament or equipment setup**: Edit `src/data/tableTennis.js` (place images in `public/images/hobbies/TT/`). Total tournaments, W–L record, career win rate %, and year filter buttons update automatically.
- **Add a Project**: Edit `src/data/projects.js` and append an entry to the corresponding stage's `projects` array.
- **Add an Activity album**: Place media files in `public/images/activities/<folder>/` and add an entry in `src/data/activities.js`.
- **Update CV / Resume PDF**: Place the new PDF in `public/profiles/` and update `documents` in `src/data/profile.js`.
- **Add an Academic resource**: Edit `src/data/academic.js`.

> **To adjust layout or check where a field renders**: Search for the field name (e.g., `ev.title`) inside the corresponding `src/pages/*.jsx` file, or right-click an element in the browser → **Inspect** to find its CSS class in `src/styles/global.css`.

---

## Merging to `main` & GitHub Pages Deployment

GitHub Pages only serves static HTML/CSS/JS and cannot compile React `.jsx` files natively. **GitHub Actions** handles this automatically in the cloud whenever you push to `main`: it installs dependencies, verifies asset paths, builds `dist/`, and publishes the result to GitHub Pages.

### 1. Merge and push (including version tags)

```powershell
git checkout main
git merge feat/modernize-website
git push origin main
git push origin --tags
```

### 2. Enable GitHub Actions in repository settings (one-time setup)

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, change `Deploy from a branch` to **`GitHub Actions`**.
3. Every future push to `main` (or manual run under the **Actions** tab) will automatically verify, build, and deploy the site.

Legacy bookmarks (`/about.html`, `/projects.html`, `/activities.html`, `/hobbies.html`, `/hobbies_TT.html`, `/hobbies_Aca.html`, `/contact.html`) automatically redirect to their matching SPA routes. The standalone Tic-Tac-Toe game remains accessible at `projects/tic-tac-toe/dst/index.html`.

---

## Version Tags

Git tags preserve permanent snapshots of major releases:

- **`v1.0`**: Legacy HTML + Bootstrap 4 static website (`aa396b4`)
- **`v2.0`**: Modernized Vite + React SPA website

```powershell
# List all tags
git tag -n

# Temporarily inspect the legacy v1.0 site
git checkout v1.0

# Switch back to main
git checkout main

# Create a new branch starting from v1.0
git checkout -b legacy-v1 v1.0
```
