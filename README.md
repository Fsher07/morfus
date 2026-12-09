# Morfus

Morfus is a browser-first gladiator RPG set in mythological Rome. The Combat Lab at `/` currently shows a static 3D training arena with two procedural fighter stand-ins.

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
| `pnpm typecheck` | Check the web app, its Vite configuration, and the domain packages with strict TypeScript. Domain checks also enforce import boundaries. |
| `pnpm build` | Build the domain packages and the static site in `apps/web/dist/`. |
| `pnpm preview` | Serve the current production build locally, usually at `http://localhost:4173/`. |

The web app lives in `apps/web`. pnpm manages the workspace and Turborepo runs its tasks. The shared TypeScript configuration starts with ECMAScript libraries. The web app adds browser types, and its Vite configuration adds Node types.

The arena needs WebGL2. Its fixed orthographic side camera fits both fighters as the canvas resizes. Standard quality caps the device pixel ratio at 1.5 and Low renders at 1. The page renders the scene on demand. All scenery and stand-ins are built from local geometry. See the [renderer decision](docs/adr/001-combat-lab-renderer.md) for the M1 checkpoint.

## Headless combat package

From the workspace root after installation, build the engine and its workspace dependencies, then run its public-entry smoke tests in Node.

```sh
pnpm exec turbo run build --filter=@morfus/combat-engine...
pnpm --filter @morfus/combat-engine test:node
```

`@morfus/shared-types` defines the encounter reference. `@morfus/game-data` supplies a versioned training-guard fixture. `@morfus/combat-engine` accepts a reference and returns its encounter ID, content version, and rules version. Only the smoke tests depend on the authored fixture. Domain packages publish local ESM and TypeScript declaration entry points under their respective `dist/` directories.

## Project documents

[Game design](gdd/GDD-v1.0.md) · [Architecture](ARCHITECTURE.md) · [Roadmap](ROADMAP.md) · [Backlog](BACKLOG.md)
