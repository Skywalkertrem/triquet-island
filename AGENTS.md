# Triquet Island — Agent Guide

## Project overview

`triquet-island` is a client-only, public-facing educational website built with TypeScript and Vite+. It has no UI framework, router, backend, API layer, persistent data, or production runtime dependencies. The site presents the supplied Triquet Island report with a reverse-chronological interactive timeline and emphasizes Haíɫzaqv oral histories, living cultural connections, and archaeological evidence.

The browser entry point is `index.html`, which contains the semantic page structure, the bundled aerial hero photograph, and original inline SVG timeline artwork and loads `/src/main.ts` as an ES module. `src/main.ts` only initializes the interactive features. `src/discoveries.ts` renders discovery cards, while `src/timeline.ts` manages timeline controls, keyboard behavior, accessible states, and phase rendering. `src/content.ts` contains their typed report-based content, and `src/style.css` contains the responsive visual system.

Vite+ is the unified development toolchain. It wraps Vite/Rolldown for development and builds, Vitest for tests, Oxlint for linting, Oxfmt for formatting, and Vite Task for tasks and Git hooks. Its global CLI is `vp`; Vite+ is distinct from Vite itself. Local toolchain documentation is available under `node_modules/vite-plus/docs`, and online documentation is at https://viteplus.dev/guide/.

## Technology and configuration

- Language/runtime: TypeScript targeting ES2023 and browser DOM APIs; native ES modules with bundler-style resolution.
- Package manager: pnpm `12.26.0`, declared in `package.json` under `devEngines` with automatic download enabled.
- TypeScript: `~7.0.2`; the build runs `tsc` with `noEmit` before bundling.
- Vite+: `1.9.0`, mapped through `pnpm-workspace.yaml` to `@voidzero-dev/vite-plus-core` `8.4.0`. That core supplies Vite `8.4.0` and Rolldown.
- Tests: Vitest `5.1.2` is supplied by Vite+, but the repository contains no tests.
- Formatting/linting: Oxfmt and Oxlint through Vite+. Oxlint is configured for type-aware linting and type checking.

Key configuration files:

- `package.json`: package scripts and development dependencies. The package is private and uses `"type": "module"`.
- `pnpm-workspace.yaml`: Vite+ version catalog and Vite override. This is a single-package repository, not a multi-package workspace.
- `pnpm-lock.yaml`: pnpm lockfile; keep it in sync with manifest changes.
- `tsconfig.json`: includes only `src`; enables DOM and `vite/client` types, `noEmit`, `verbatimModuleSyntax`, `allowImportingTsExtensions`, `erasableSyntaxOnly`, unused-code checks, and switch fallthrough checks. It does not explicitly enable TypeScript's `strict` option.
- `vite.config.ts`: Vite+ formatting, linting, and staged-file checks. There are no custom build options, aliases, plugins beyond the Vite+ Oxlint plugin, development-server settings, or application tasks.
- `.vscode/settings.json` and `.vscode/extensions.json`: Oxc formatting/fixes on save and the recommended Vite+ extension pack.
- `.gitignore`: excludes dependencies, build output, logs, local files, editor metadata, and environment files.

## Repository layout

- `index.html` — semantic page markup, original inline SVG artwork, metadata, and module entry point. Keep page structure here rather than rebuilding it through a large JavaScript template.
- `src/main.ts` — minimal browser entry point that initializes discovery cards and the timeline.
- `src/discoveries.ts` — exported `setupDiscoveries` renderer and bundled artifact images.
- `src/content.ts` — typed phase and discovery content adapted from the report. Keep dates, names, diacritics, qualifications, and citations faithful to that source.
- `src/timeline.ts` — exported `setupTimeline` controller, native button interactions, arrow-key navigation, accessible selected states, and dynamic phase rendering.
- `src/style.css` — global styling, custom properties, editorial coastal visual system, responsive rules, focus states, and reduced-motion support.
- `public/` — static files served and copied at the root of the site. It is currently unused; bundled assets live under `src/assets`.
- `.vite-hooks/` — Vite+-managed Git hook integration. The pre-commit wrapper runs `vp staged`; the hooks path is `.vite-hooks/_`.
- `dist/` — generated production output, ignored by Git and not normally present in a clean checkout.

The source subsystems are discovery-card rendering, timeline behavior, typed content, and global styles. Keep new modules within this structure as the application grows rather than assuming framework conventions that are not present.

## Setup and common commands

Run commands from the `triquet-island/` package root, not its parent directory.

```sh
vp install       # Install dependencies using the Vite+ managed toolchain.
pnpm dev         # Start the Vite development server with HMR.
pnpm build       # Run tsc, then create the production bundle in dist/.
pnpm preview     # Serve the built production site locally.
vp check         # Check formatting, lint, and types without editing files.
vp check --fix   # Apply safe formatting and lint fixes, then check.
vp test          # Run Vitest; currently fails because no test files exist.
vp staged        # Run the configured checks for staged files.
```

The `prepare` package script runs `vp config` to maintain Vite+ integration. After pulling dependency changes, run `vp install` before development. Use `vp toolchain` to inspect actual tool versions and `vp env doctor` when diagnosing setup, runtime, or package-manager problems.

Vite+ distinguishes built-in commands from package scripts. `vp <name>` invokes a built-in command, while `vp run <name>` invokes a `package.json` script or a `vite.config.ts` task. Scripts cannot replace built-ins, so similarly named invocations are not necessarily equivalent. In particular, use `pnpm build` (or `vp run build`) for the full project build: plain `vp build` bundles the app but does not run the package script's preceding `tsc` command. Check both `package.json` and `vite.config.ts` before adding or invoking a task.

For future standalone TypeScript or JavaScript scripts, use `vpx <file>`; Vite+ handles TypeScript syntax, JSX, and tsconfig paths. Use `vpx --watch <file>` for watch mode and `vp node <file>` for plain Node.js. Do not add `tsx` or `ts-node` solely for this purpose.

## Development conventions

- Match the existing two-space indentation, double-quoted TypeScript strings, semicolons, named function exports, and small DOM-focused modules. Oxfmt is the formatting authority; do not introduce a separate formatter.
- Preserve ESM and bundler idioms. Existing local TypeScript imports use explicit `.ts` extensions. With `verbatimModuleSyntax`, use type-only imports when importing only types.
- `erasableSyntaxOnly` excludes TypeScript constructs that require runtime transformation, such as enums and parameter properties. Use plain JavaScript-compatible TypeScript constructs instead.
- The UI uses semantic HTML, direct DOM queries, safe DOM text APIs for dynamic content, and event listeners rather than components or a state library. Keep static page content in `index.html`; use small TypeScript modules for data-driven or interactive elements. Timeline and discovery lookups fail explicitly when their required elements are missing.
- Keep imported assets under `src/assets` when they should participate in bundling and cache hashing. Use `public` for assets that must retain stable root-relative URLs; reference those as `/filename`, not as imports from `public`.
- Global visual themes belong in the custom properties at the top of `src/style.css`. The site uses a fixed light editorial palette with dark coastal sections, responsive desktop/mobile layouts, and `prefers-reduced-motion` support; preserve keyboard and focus states when changing interactions.
- Timeline order is present to past: living present, Dṇ́y̓ás, C̓íc̓xvp̓át, then Gálgḷ̓a. Do not present the living-present stop as an additional archaeological phase or imply community endorsement of the independent educational site.
- Import Vite+ configuration APIs from `vite-plus`. The lint rule `vite-plus/prefer-vite-plus-imports` enforces this preference.
- VS Code is configured to format the whole file on save and apply explicit Oxc fixes. Nested Oxc configuration discovery is disabled, so keep the project configuration in `vite.config.ts` unless deliberately changing that setup.
- Do not hand-edit generated build output, `node_modules`, or files under `.vite-hooks/_`.

## Validation and testing

Before handing off a code change, run:

```sh
vp check
pnpm build
```

Both commands have been verified against the initial scaffold. `pnpm build` emits a static `dist/` directory containing the HTML entry, hashed JavaScript/CSS, and bundled assets.

There is currently no test suite, test-specific configuration, browser automation, or CI workflow. `vp test` uses Vitest's default discovery pattern:

```text
**/*.{test,spec}.?(c|m)[jt]s?(x)
```

With the repository in its current state, that command reports `No test files found` and exits with code 1; this is not a passing validation run. When tests are added, place them where this pattern discovers them and make `vp test` part of the required validation. No existing test-location or mocking convention needs to be preserved.

The pre-commit hook runs `vp staged`. `vite.config.ts` maps every staged file to `vp check --fix`, so inspect the resulting changes before completing a commit. This hook supplements rather than replaces a full build and, once tests exist, a test run.

## Deployment

The production artifact is the static `dist/` directory generated by `pnpm build`; it can be served by a static web server. `pnpm preview` is for local verification of that artifact, not a deployment service.

GitHub Pages deployment is configured in `.github/workflows/deploy.yml`. Pushes to the `github-pages` branch and manual workflow dispatches install dependencies with pnpm, run `pnpm build`, upload `dist/`, and deploy it using the official Pages actions. The repository’s Pages source must be set to **GitHub Actions**, not a source branch.

The Vite `base` is `/triquet-island/` so built asset URLs work at `https://skywalkertrem.github.io/triquet-island/`. Update it if the repository name, custom domain, or hosting path changes. `pnpm preview` verifies the production artifact locally; it is not a deployment service.

## Security and environment notes

- The current application has no authentication, server endpoints, storage, secrets, telemetry, or user-supplied HTML. Its runtime assets are local; external URLs are user-facing documentation and social links.
- Environment files are ignored except for `.env.example`. Do not commit credentials or other secrets.
- This is a browser bundle: any future values exposed through Vite's client environment mechanism, including `VITE_*` variables, are public. Keep private keys and credentials out of client code and client-exposed configuration.
- Current `innerHTML` assignments use fixed source markup and bundled asset URLs. If dynamic or untrusted content is introduced, do not interpolate it into these templates without appropriate escaping or sanitization; prefer safe DOM text APIs where practical.
