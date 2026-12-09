# Morfus

Morfus is a browser-first gladiator RPG set in mythological Rome. Sprint 0 establishes the local Combat Lab workspace. Its root route currently displays the Lab shell.

## Local development

Install Node.js `24.24.0` (also recorded in `.node-version`) and pnpm `12.28.0`. With the specified Node version active, you can install the package manager with `npm install --global pnpm@12.28.0`.

Install the locked dependencies and start the development server from the repository root.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`. Stop the server with Ctrl+C.

| Command | Purpose |
| --- | --- |
| `pnpm typecheck` | Check the web application and its Vite configuration with strict TypeScript. |
| `pnpm build` | Type-check and build the static site in `apps/web/dist/`. |
| `pnpm preview` | Serve the current production build locally, usually at `http://localhost:4173/`. |

The web app lives in `apps/web`. pnpm manages the workspace and Turborepo runs its tasks. The shared TypeScript configuration starts with ECMAScript libraries. The web app adds browser types, and its Vite configuration adds Node types.

## Project documents

[Game design](gdd/GDD-v1.0.md) · [Architecture](ARCHITECTURE.md) · [Roadmap](ROADMAP.md) · [Backlog](BACKLOG.md)
