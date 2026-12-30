# Joseph Chen

[Personal portfolio](https://josepho0918.github.io/) built with Astro, TypeScript, Tailwind CSS and Motion.

## Development

Use Node.js 26 and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Astro. Run `pnpm check` for diagnostics, `pnpm build` to generate the static site and `pnpm preview` to inspect the result.

## Editing

- Edit links and project examples in `src/data/profile.ts`.
- Update page copy in `src/pages/` and navigation in `src/layouts/Site.astro`.
- The homepage chip uses CSS 3D and SVG in `src/components/Processor.astro`. Its blocks are a skills map.
- The simulated terminal in `src/pages/about.astro` only accepts predefined commands.
- Edit the scope in `src/components/Scope.astro` and the digital traces, scheduler and PWM example in `src/pages/lab.astro`.
- The byte inspector and UART calculator run locally in `src/pages/tools.astro`.
- Set the color palette and typography in `src/styles/global.css`.

## Deployment

Pull requests run checks and a production build. GitHub Actions publishes `dist/` from the main branch to GitHub Pages. Select GitHub Actions as the Pages source in repository settings.
