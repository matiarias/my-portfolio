# Matias Arias · Software Engineer

[Ver en español](https://matiasarias.vercel.app/) · [Explore in English](https://matiasarias.vercel.app/en) · [Projects](https://matiasarias.vercel.app/en#projects) · [Contact](https://matiasarias.vercel.app/en#contact)

I build accessible interfaces with React, TypeScript and Next.js, and services with Node.js and NestJS. This bilingual portfolio opens on an illustrated evening at Punta Negra, San Juan, Argentina.

![Spanish desktop homepage with the mountains at dusk, music playing and a lit cabin reflected in the lake](docs/screenshots/desktop.jpg)

**Try the music control.** The cabin window lights up when playback starts. Pause the track and the reflection fades. Audio is optional and starts only after a user gesture.

## On mobile

| Home                                                               | Navigation                                                                                                                  | Projects                                                                                                   |
| ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| ![Spanish homepage with music paused](docs/screenshots/mobile.jpg) | ![Mobile menu with Inicio highlighted in peach above the other sections and social links](docs/screenshots/mobile-menu.jpg) | ![Single-column project gallery starting with Portfolio interactivo](docs/screenshots/mobile-projects.jpg) |

Switch between English and Spanish without losing the section link. The mobile menu highlights the current section in peach, locks background scrolling and supports touch, keyboard navigation and Escape. Framer Motion adds depth to the mountain scene as you scroll. Reduced motion disables parallax and animated transitions. The main content is available without JavaScript.

## Explore the work

- [About](https://matiasarias.vercel.app/en#about) covers frontend architecture, accessibility, testing and how I work with AI agents.
- [Experience](https://matiasarias.vercel.app/en#experience) groups roles by company. Expand each period to see more achievements.
- [Projects](https://matiasarias.vercel.app/en#projects) includes six demos with source links, starting with [Interactive Portfolio](https://github.com/matiarias/portfolio-experimental).
- [Contact](https://matiasarias.vercel.app/en#contact) offers direct email, a copy button with accessible feedback, LinkedIn and GitHub.

<details>
<summary>More screenshots · About, experience, projects and contact</summary>

![Architecture, accessibility and working with AI agents](docs/screenshots/desktop-about.jpg)
![Expandable roles grouped by employer](docs/screenshots/desktop-experience.jpg)
![Desktop project gallery with links to demos and code](docs/screenshots/desktop-projects.jpg)
![Desktop contact cards](docs/screenshots/desktop-contact.jpg)

[View the mobile contact cards](docs/screenshots/mobile-contact.jpg)

</details>

## Run locally

Use Node.js 24 and npm. From the repository root, run

```bash
npm ci
npm run dev
```

Open [Spanish](http://localhost:3000/) by default or [English](http://localhost:3000/en). Existing `/es` links still work, with `/` as the canonical Spanish URL. The site uses Next.js 16 Pages Router, React 19, TypeScript, Tailwind CSS 3, Framer Motion and locally hosted Sora and Lato fonts.

## Find your way around

| Change                                       | Where to look                                                                      |
| -------------------------------------------- | ---------------------------------------------------------------------------------- |
| English and Spanish copy, navigation and SEO | [Portfolio content](data/portfolioContent.ts) and [page metadata](pages/index.tsx) |
| Projects, jobs and contact links             | [Shared data](data/)                                                               |
| Sections and the cabin lighting              | [Components](components/) and [landscape SVG](components/Landscape.tsx)            |
| Punta Negra colors, motion and layout        | [Tailwind tokens](tailwind.config.ts) and [global styles](styles/globals.css)      |
| Keyboard, audio and responsive behavior      | [Component tests](test/) and [browser tests](e2e/)                                 |

The [mountain favicon](public/favicon.svg) pairs the peaks of an M with the setting sun. Its [180 × 180 PNG](public/favicon.png) also serves as the Apple touch icon.

The two WebP sizes use the same 2:1 framing so the SVG lights line up with the cabin. Refresh the English and Spanish social cards and the [repository screenshots](docs/screenshots/) when the design changes.

## Verify changes

```bash
npm run format:check
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium firefox webkit
npm run test:e2e
```

Playwright runs against the production build on port 3100. Set `PLAYWRIGHT_BASE_URL` to test a preview. Use `npm run test:watch` during development and `npm run format` to apply Prettier.

Husky formats staged files on commit and checks project formatting before push. [GitHub Actions](.github/workflows/ci.yml) runs the checks on pushes and pull requests. A separate lockfile audit includes development dependencies and blocks high or critical findings.

Review [README.md](README.md) and [AGENTS.md](AGENTS.md) before every commit and push. Update them as needed. Complete the [pull request template](.github/pull_request_template.md) with evidence, documentation and desktop and mobile screenshots for visual changes.

[LinkedIn](https://www.linkedin.com/in/matiasarias27) · [GitHub](https://github.com/matiarias) · [Email](mailto:maticarlosarias@gmail.com)

## Project skills

After `npm ci`, run this once per clone if you use Codex, and again whenever [skills-lock.json](skills-lock.json) changes.

```sh
npm run skills:install
```

This restores the four external guides to `.agents/skills/` from pinned commits and verifies their hashes. Git ignores the installed files. Keep project conventions in [AGENTS.md](AGENTS.md), since restoring skills can replace local edits. The site builds and runs without downloading the guides.
