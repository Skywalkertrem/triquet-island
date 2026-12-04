# Triquet Island

A public-facing educational website exploring 14,000 years of history at Triquet Island (EkTb-9), in Haíɫzaqv Nation territory on British Columbia’s central coast.

The site centers Haíɫzaqv oral histories, living cultural connections, changing landscapes, and archaeological evidence. Its main feature is an interactive timeline that travels backward from the present through the Dṇ́y̓ás, C̓íc̓xvp̓át, and Gálgḷ̓a phases.

This is an independent educational interpretation, not an official Haíɫzaqv Nation website. Community review or endorsement is not implied.

## Features

- Reverse-chronological, keyboard-accessible timeline
- Haíɫzaqv phase names, translations, and oral histories
- Illustrated landscapes for each chronological period
- Aerial photograph with an adjustable EkTb-9 location marker
- Discovery cards featuring artifact and sediment imagery
- Expandable source and acknowledgement entries
- Responsive layouts and reduced-motion support
- Semantic HTML with no UI framework or runtime dependencies

## Technology

- TypeScript
- Vite+
- Semantic HTML and CSS
- Native browser DOM APIs
- pnpm

## Getting started

Run commands from the `triquet-island/` directory.

Install dependencies:

```sh
vp install
```

Start the development server:

```sh
pnpm dev
```

Vite prints the local development URL in the terminal.

## Validation

Check formatting, linting, and TypeScript types:

```sh
vp check
```

Automatically apply safe formatting and lint fixes:

```sh
vp check --fix
```

The repository does not currently contain an automated test suite.

## Production build

Create the production site:

```sh
pnpm build
```

The generated static site is written to `dist/`. Preview it locally with:

```sh
pnpm preview
```

No backend, database, environment variables, or server-side rendering are required. The Vite `base` is set to `/triquet-island/` for the project’s GitHub Pages URL.

## GitHub Pages deployment

The workflow in `.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages after every push to the `github-pages` branch. It can also be started manually from the repository’s Actions tab.

In the repository’s **Settings → Pages**, set **Source** to **GitHub Actions**. After the workflow succeeds, the site will be available at:

```text
https://skywalkertrem.github.io/triquet-island/
```

Do not configure Pages to publish the source branch directly: the source site requires the Vite build step to compile TypeScript, import CSS, and generate correctly prefixed asset URLs. For deployment at a custom domain or a different repository name, update `base` in `vite.config.ts`.

## Project structure

```text
triquet-island/
├── index.html              # Page metadata, semantic content, and SVG landscapes
├── src/
│   ├── main.ts             # Initializes interactive features
│   ├── content.ts          # Timeline phases and discovery text
│   ├── timeline.ts         # Timeline rendering and keyboard interactions
│   ├── discoveries.ts      # Discovery cards and artifact image mapping
│   ├── style.css           # Visual system, responsive layouts, and accessibility states
│   └── assets/             # Photographs, artifact images, and illustrations
├── public/                 # Optional static files served from the root path
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Editing content

### Timeline and discoveries

Edit `src/content.ts` to change phase descriptions, date ranges, findings, discovery text, and source labels.

Timeline order is intentional:

1. Living present
2. Dṇ́y̓ás
3. C̓íc̓xvp̓át
4. Gálgḷ̓a

The living-present stop provides cultural context and is not an additional archaeological phase. Preserve Haíɫzaqv names and diacritics, and keep uncertain interpretations qualified.

“BP” means “years before present.” In archaeological dating, “present” is conventionally set at 1950.

### Static page sections

Edit `index.html` for the hero, island introduction, oral-history quotation, sources, and acknowledgements. Keep static content in HTML rather than placing it in a large JavaScript template.

### Discovery images

Artifact images are stored in `src/assets/` and mapped to discovery cards in `src/discoveries.ts`. Each image should include meaningful alt text and its intrinsic dimensions.

### EkTb-9 location marker

Adjust the marker’s position over the aerial photograph using these custom properties in `src/style.css`:

```css
--site-marker-x: 50%; /* Horizontal position */
--site-marker-y: 50%; /* Vertical position */
```

The bottom point of the pin marks the specified coordinates.

## Accessibility and interaction

The timeline uses native buttons and supports pointer input, arrow keys, Home, and End. Visible focus states, descriptive image alternatives, semantic headings, a skip link, and reduced-motion preferences are included in the experience.

When adding content or interactions, preserve these behaviors and test both narrow and wide layouts.

## Sources and imagery

The website is adapted from the supplied report, _Triquet Island: 14,000 Years of History_ by Luke Tremble. The temporal phases were developed by researchers working with members of the Haíɫzaqv Nation.

The aerial photograph is credited to Grant Callegari. Source and research links, including the official Haíɫzaqv Nation website, are available in the site’s sources section.
