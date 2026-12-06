# PoppyUI Angular Dashboard

Demo admin template built with **Angular** + **[@poppyui/core](https://www.npmjs.com/package/@poppyui/core)** + **[@poppyui/icons](https://www.npmjs.com/package/@poppyui/icons)**.

Atomic layout:

```text
src/app/
  atoms/        # icon, avatar, progress, search
  components/   # sidenav, topbar, stat/chart cards, tables, timeline
  pages/        # dashboard page (shell + content)
```

## Develop

```bash
pnpm install
pnpm start
```

Open http://localhost:4200/

## Build

```bash
pnpm build          # production, base href /
pnpm build:gh       # GitHub Pages, base href /angular-dashboard/
```

## GitHub Pages

1. Create a GitHub repo named **`angular-dashboard`** (or change `baseHref` in `angular.json` → `github-pages` to match your repo name).
2. Push this project to `main` (or `master`).
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow `.github/workflows/deploy-github-pages.yml` builds with `pnpm build:gh` and deploys.

Site URL will be:

`https://<user>.github.io/angular-dashboard/`

If the repo name differs, update `projects.angular-dashboard.architect.build.configurations.github-pages.baseHref` in `angular.json`.

## Stack

- Angular 22 (standalone, signals, lazy page route)
- PoppyUI CSS classes (`menu`, `card`, `table`, `progress`, `avatar`, `breadcrumbs`, `timeline`, `btn`, `input`, …)
- Pure SVG charts (no chart library)
