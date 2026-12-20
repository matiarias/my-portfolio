# Matias Arias · Software Engineer

[![CI](https://github.com/matiarias/my-portfolio/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/matiarias/my-portfolio/actions/workflows/ci.yml)

**[Visit the portfolio in English](https://matiasarias.vercel.app/en) · [Ver en español](https://matiasarias.vercel.app/) · [View projects](https://matiasarias.vercel.app/en#projects) · [Get in touch](https://matiasarias.vercel.app/en#contact)**

I build accessible interfaces with React, TypeScript and Next.js, and services with Node.js and NestJS. This repository contains my bilingual portfolio, set against an illustration of Punta Negra in San Juan, Argentina.

![English desktop homepage with Matias Arias’s introduction beside the Andes and the lake at dusk](docs/screenshots/desktop-en.jpg)

## Explore the portfolio

- **[About](https://matiasarias.vercel.app/en#about)** covers my approach to frontend architecture, accessibility and testing, and introduces the AI coding agents I use with the steps I follow to verify their work.
- **[Experience](https://matiasarias.vercel.app/en#experience)** is a timeline grouped by employer and role, with technology chips. Every achievement is present in the initial HTML, even with JavaScript disabled.
- **[Projects](https://matiasarias.vercel.app/en#projects)** opens with an Interactive Portfolio feature, followed by six demos and their source code. Switch between the image grid and a compact list view. [Radio Atlas](https://radio-atlas-mu.vercel.app/en) lets you explore cities across the Americas while listening to a local FM station; [browse its source](https://github.com/matiarias/radio-atlas).
- **[Contact](https://matiasarias.vercel.app/en#contact)** is a single postcard with the email as the main action, separate write and copy buttons with feedback for screen readers, and rows for LinkedIn and GitHub.

![Radio Atlas featured above Interactive Portfolio and Videoclub App on desktop](docs/screenshots/desktop-projects-en.jpg)

### On a phone

| Home                                                                                                   | Navigation                                                                          | Projects                                                                                     |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| ![English introduction with the mountain landscape and audio controls](docs/screenshots/mobile-en.jpg) | ![Spanish navigation drawer with Inicio selected](docs/screenshots/mobile-menu.jpg) | ![Radio Atlas in the single-column English gallery](docs/screenshots/mobile-projects-en.jpg) |

The navigation bar combines the ridge mark and wordmark, a compact music control and a matching language pill with a small ridge marker under the active locale. The thin ridge under the bar fills from left to right as you scroll and reaches the full width at the end of the page. Switching languages sweeps a brief highlight across the new active option as its crest widens, while keeping the current section and the music state. The hero player repeats the ridge as a track progress line. The mobile drawer highlights your current section, includes the player and language switch, and scrolls independently. Close it with Escape, the close button, the backdrop or a section link.

<details>
<summary>More screenshots in English and Spanish</summary>

| Section    | Desktop                                                                                                                                                                                                                   | Mobile                                                                                                      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Inicio     | [Español](docs/screenshots/desktop.jpg) · [English](docs/screenshots/desktop-en.jpg)                                                                                                                                      | [Español](docs/screenshots/mobile.jpg) · [English](docs/screenshots/mobile-en.jpg)                          |
| About      | [Español](docs/screenshots/desktop-about.jpg) · [English](docs/screenshots/desktop-about-en.jpg)                                                                                                                          | —                                                                                                           |
| Experience | [English](docs/screenshots/desktop-experience-en.jpg) · [Español](docs/screenshots/desktop-experience.jpg)                                                                                                                | [English](docs/screenshots/experience-mobile-en.jpg) · [Español](docs/screenshots/experience-mobile-es.jpg) |
| Proyectos  | [Grid ES](docs/screenshots/desktop-projects.jpg) · [Grid EN](docs/screenshots/desktop-projects-en.jpg) · [List ES](docs/screenshots/desktop-projects-list.jpg) · [List EN](docs/screenshots/desktop-projects-list-en.jpg) | [Grid ES](docs/screenshots/mobile-projects.jpg) · [Grid EN](docs/screenshots/mobile-projects-en.jpg)        |
| Contact    | [Postcard ES](docs/screenshots/desktop-contact.jpg) · [Postcard EN](docs/screenshots/desktop-contact-en.jpg)                                                                                                              | [Postcard ES](docs/screenshots/mobile-contact.jpg) · [Postcard EN](docs/screenshots/mobile-contact-en.jpg)  |
| States     | [Playing](docs/screenshots/state-playing.jpg) · [Paused](docs/screenshots/state-paused.jpg) · [Email copied](docs/screenshots/state-copied.jpg) · [Copy error](docs/screenshots/state-copy-error.jpg)                     | [Menu ES](docs/screenshots/mobile-menu.jpg) · [Menu EN](docs/screenshots/mobile-menu-en.jpg)                |

</details>

## How it works

**Rendering and languages.** Next.js 16 Pages Router statically generates the React 19 page in Spanish at `/` and English at `/en`. Automatic locale detection is off. Legacy `/es` links remain usable with `/` as their canonical URL. The page sets the document language, alternate links, Open Graph and X cards, and structured data for the profile and projects.

**Landscape and sound.** The hero player names the track, “Retro Evenings”, and stays in sync with the compact control in the navigation bar and the mobile drawer. A single audio element lives above the page in `AudioProvider`, so playback survives a language change. Try the play button and watch the cabin window: its light breathes and follows the actual audio level through an RMS analyser, with a CSS-only fallback when an analyser is unavailable. Pausing fades the reflection. Audio starts only after a gesture. The navbar shows a ridge-shaped scroll progress bar that fills from the left and completes at the bottom of the page, and the hero deck draws a second ridge that follows playback progress. Framer Motion adds depth as you scroll; reduced motion disables parallax, breathing, the language-switch sweep and animated transitions.

**Interaction.** Tailwind CSS 3 defines the palette and spacing. Sora and Lato are served locally. Links use underlines and visible keyboard focus while project images stay still. The page does not block pinch zoom; `touch-action: manipulation` is limited to interactive controls to remove double-tap delay. Local time in San Juan (UTC−3) is rendered only after mount to avoid hydration mismatches. There are no particles: depth comes from the landscape, scroll parallax and cabin light.

## Run locally

Use Node.js 24 or later and npm. The repository pins the development version in [.nvmrc](.nvmrc).

```sh
git clone https://github.com/matiarias/my-portfolio.git
cd my-portfolio
npm ci
npm run dev
```

Open [Spanish](http://localhost:3000/) or [English](http://localhost:3000/en). To preview the production build, run `npm run build` followed by `npm start`.

## Verify a change

Run these commands from the repository root. Install the Playwright browsers once and repeat after Playwright upgrades.

```sh
npx playwright install chromium firefox webkit
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm audit --package-lock-only --include=dev --audit-level=high
```

| Task                   | What to expect                                                                                                                                                                                                                               |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit tests             | Vitest covers bilingual content, experience, clipboard feedback and branch rules. Use `npm run test:watch` while editing.                                                                                                                    |
| Browser tests          | Playwright starts the production server on port 3100. Set `PLAYWRIGHT_PORT` for a different port or `PLAYWRIGHT_BASE_URL` for an existing preview.                                                                                           |
| Accessibility          | Chromium runs axe-core in both languages at desktop and mobile widths. Check focus, keyboard navigation, touch gestures, audio and reduced motion manually too.                                                                              |
| Continuous integration | [GitHub Actions](.github/workflows/ci.yml) runs on pushes and pull requests. Its separate audit includes development dependencies and fails on high or critical findings. Keep the browser image aligned with the locked Playwright version. |

## Maintain the site

| Change                 | Files and conventions                                                                                                                                                                                                                                                                                                                                                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Copy and translation   | Edit both locales in [portfolioContent.ts](data/portfolioContent.ts). [usePortfolioContent](hooks/usePortfolioContent.ts) reads the router locale.                                                                                                                                                                                                                          |
| Projects               | Add a stable ID, assets, technologies and links in [projectsData.ts](data/projectsData.ts). Match the ID in both translations. Keep existing anchors intact and flag demos that accept a locale suffix.                                                                                                                                                                     |
| Experience and contact | Update [role data](data/experienceData.ts) and [contact links](data/contactLinks.ts). Keep translated dates and achievements in the content file.                                                                                                                                                                                                                           |
| Visual design          | Start with [DESIGN.md](DESIGN.md), [Tailwind tokens](tailwind.config.ts) and [global styles](styles/globals.css). Preserve the landscape’s 2:1 framing and light coordinates in [Landscape](components/Landscape.tsx). Audio state lives in [AudioProvider](components/AudioProvider.tsx) and reaches the hero deck and navbar chips through [useAudio](hooks/useAudio.ts). |
| Screenshots            | Refresh [docs/screenshots](docs/screenshots/) after any visual or copy change. Capture both languages, resize the viewport to fit full sections, and wait for fonts and lazy images to decode before taking a shot.                                                                                                                                                         |
| Search and sharing     | Keep [page metadata](pages/index.tsx), [document language](pages/_document.tsx), [robots.txt](public/robots.txt) and [sitemap.xml](public/sitemap.xml) consistent.                                                                                                                                                                                                          |

After changing the illustration or social copy, run `npm run cards` with Chromium installed. Inspect both 1200 × 630 images in [Spanish](public/assets/andes-social-es.jpg) and [English](public/assets/andes-social.jpg). Refresh [screenshots](docs/screenshots/) affected by the change.

### Git workflow

`npm ci` installs Husky through [the prepare script](scripts/prepare-hooks.mjs). Branch names are checked at creation, commit and push. Use `main` or a descriptive name beginning with `feat/`, `fix/`, `refactor/`, `chore/`, `docs/`, `test/`, `ci/` or `codex/`. On Windows, install Git for Windows with its bundled shell.

Staged files are formatted on commit. The push hook checks formatting across the repository. Run `npm run format` to apply Prettier. Review this README and [AGENTS.md](AGENTS.md) before committing and pushing. Use the [pull request template](.github/pull_request_template.md) with current CI results, screenshots, limitations and rollback steps.

### Optional Codex setup

After `npm ci`, run `npm run skills:install` once per clone and whenever [skills-lock.json](skills-lock.json) changes. The CLI verifies five pinned guides, including UI Taste by Uizze, and restores them to the ignored `.agents/skills/` directory. Keep project-specific instructions in [AGENTS.md](AGENTS.md). The site builds independently of these guides.

## Contact

[LinkedIn](https://www.linkedin.com/in/matiasarias27) · [GitHub](https://github.com/matiarias) · [maticarlosarias@gmail.com](mailto:maticarlosarias@gmail.com)
