# Morfus architecture

[Game design](gdd/GDD-v1.0.md) · [Roadmap](ROADMAP.md) · [Backlog](BACKLOG.md)

**Status** Working engineering baseline from v0.7, sequenced by v0.8. The Lab validates the renderer, asset pipeline, and shared combat engine. Online systems begin after the progression slice clears its gate.

## Stack and activation

| Layer | Baseline | Activate |
| --- | --- | --- |
| Application | React, TypeScript, Vite SPA, TanStack Router, Tailwind CSS and theme variables | M0 |
| 3D | Three.js, React Three Fiber (R3F), Drei, WebGL2 and pinned compatible releases | M0–M1 |
| Game logic | Deterministic TypeScript packages for combat first, followed by itemization, loot, and progression as those domains grow | M0–M4 |
| State | Zustand for client UI and playback, with TanStack Query for server data once the API exists | M0 / M5 |
| Server | NestJS modular monolith, JSON over HTTP, and server-owned gameplay | M5 |
| Database | PostgreSQL, Drizzle ORM with explicit SQL where needed, migrations and seed scripts | M5 |
| Workflow | pnpm workspaces, Turborepo, GitHub Actions, ESLint, Prettier, Zod, Vitest, fast-check, and Playwright smoke tests | M0–M3 |
| Operations | Static Web hosting, HTTPS API and managed PostgreSQL for online alpha, immutable asset hosting/CDN as needed | M3 / M5–M7 |
| Optional scale-out | Redis and BullMQ, separately scaled simulation workers, dedicated admin app, WebSocket notifications, WebGPU | Defer until a measured need |

### Rendering decision

Rendering owns the scene, skeletal animation, modular equipment, camera and effects. It consumes combat events and presentation data through a boundary that permits a renderer replacement.

| Criterion | Three.js + R3F | Babylon.js | PlayCanvas |
| --- | --- | --- | --- |
| Solo integration | Natural fit for a React-first dashboard and code-based scene | A separate scene lifecycle alongside React requires integration | React integration is possible. Editor-first production adds another project workflow. |
| Animation and VFX | Mixer and blending primitives, with a project-specific animation director, transitions and effects | Rich animation groups, inspector and particle tooling lower custom scene tooling cost | Animation state graphs and visual scene authoring favor editor-led production |
| Modular armor and weapons | Shared rig, skinning and custom attachments | Shared rig and project-specific equipment integration | Shared rig and project-specific equipment integration |
| Performance | Control quality tiers, asset budgets and frame loop directly | Profile equivalent assets and effects using engine tools | Profile equivalent assets and effects using engine tools |
| Cost and maintenance | Git-native workflow and less stack context switching. Highest ownership of bespoke animation and VFX logic. | Git-native code possible. Useful fallback if hand-built animation integration dominates the solo schedule. | Evaluate hosted editor and private workflow costs separately from engine licensing if revisited. |

At M1, test the same licensed rig, armor swap, family-specific attack, contact effect, and two-character scene on desktop and a representative mobile device. Debug skin weights, attachment positions, export settings, animation timing, and device cost before attributing an issue to the renderer. If the agreed motion or device gate still fails because of renderer integration, run the same benchmark in Babylon.js before changing the baseline. The v0.7 comparison was an engineering judgement. This gate collects project-specific data.

## Repository and dependency boundaries

Use the following paths for the starting repository.

```text
apps/
  web/
    public/
    src/{app,components,features,rendering,stores}/
    src/features/combat-lab/
    src/rendering/{characters,equipment,animation,environments,camera,vfx}/
packages/
  combat-engine/{src,tests}/
  game-data/
  shared-types/
assets/
  source/
  exported/
  licenses/
docs/
  ARCHITECTURE.md
  ROADMAP.md
  BACKLOG.md
  gdd/GDD-v1.0.md
  adr/
.github/workflows/ci.yml
pnpm-workspace.yaml
pnpm-lock.yaml
turbo.json
tsconfig.base.json
eslint.config.js
package.json
README.md
```

Add `apps/api`, `packages/database`, and validated API contracts at M5. Keep shared domain types in `shared-types` until the boundary needs a dedicated contracts package. Split item, loot, progression or UI packages when there is a real reuse boundary. Add `tools` for simulation and asset/content validation as needed. Add workers, an admin app and deployment configurations when supporting a live milestone. Version control authored data and published schema migrations.

| Boundary | Responsibilities |
| --- | --- |
| `apps/web` | Routes, feature UI, forms, local Lab/slice support, requests, rendering and playback |
| `apps/api` | Identity, sessions, character, progression, inventory, training, crafting, loot, combat, world, economy, marketplace and Arena services as they activate |
| Domain packages | Pure rules and state transitions. Depend on domain data/contracts and small shared utilities only. |
| `game-data` | Versioned IDs and definitions for items, skills, encounters, passive nodes and regions, validated before use |
| `database` | Persistence models, migrations, repositories and transaction primitives |

Use lint restrictions on package dependencies. Combat, loot, and progression logic have no UI, scene, network, database or wall-clock dependencies. Delivery side effects belong in application services and rendering adapters. Expose only presentation-safe definitions to the browser. Keep live drop weights, unrevealed seeds, and privileged operational data in server-only modules.

Keep `main` in a playable state and merge small branches after the relevant checks pass. Target initial scripts for install, dev, build, lint, typecheck, test and test:e2e. Add `db:migrate`, `db:seed`, simulation and asset validation commands when those domains reach the roadmap. Record important changes as ADRs.

## Frontend state and presentation

- **React state** holds local component state. **Zustand** holds UI selections, filter drafts, graphics/audio settings, camera mode and playback control.
- **TanStack Query** owns API snapshots, request lifecycle and invalidation for character stats, wallet, inventory, reports, listings, rating, and progression. Update economic views from committed server responses.
- **Scene objects and refs** own per-frame transforms, animation mixers, camera interpolation, and particles. Send semantic changes such as an equipment swap or playback keyframe into React at appropriate boundaries.
- **Local prototype persistence** can use versioned local storage. Treat old or invalid prototype data as resettable. Start all online characters with server-created data and fresh inventories.

Keep dashboard features modular (character, inventory, Expeditions, combat, crafting, training, passive tree, world map, Arena and marketplace). Provide a touch-friendly DOM UI and consume the same event stream in the 3D scene, combat report and replay. On a supported fallback or a restored graphics context, rebuild playback from a known event cursor.

## Deterministic combat and online authority

### Rules contract

A command declares actor, action and relevant target or selection. The resolver validates the command against encounter state, round, equipment, legality, action points, resources, cooldowns and range at the correct phase. A pure function conceptually performs the following transition.

```ts
resolveRound(state, actions, rngState, rules)
  -> { nextState, nextRngState, events, outcome }
```

Define stable ordering for phases, initiative ties, statuses, and procs. Inject the seed explicitly and isolate loot draws so presentation changes cannot move the outcome stream. Document numeric precision and rounding. Identical snapshots, rules/content versions, seed, and commands must produce identical outcomes and event order in browser and server. Human commands and AI tactics use the same legality checks. Opposing AI chooses without access to the other side's unresolved choices.

Model modifiers with a trigger, condition, operation, target, effect, duration, stacking rule, and trigger limit where each applies. Use explicit proc ordering and depth or per-event bounds. Extend the model when a real item or skill needs it.

Events such as `ROUND_STARTED`, `SKILL_USED`, `HIT_RESOLVED`, `STATUS_APPLIED`, `STATUS_TICKED`, and `ENCOUNTER_ENDED` contain ordered, presentation-safe data. The director maps these events to animation markers, audio and effects. The resolver owns damage and results. Replay playback can pause, skip, or run at another speed independently of resolution.

### Online gameplay flow

1. Authenticate a request to start a specifically selected encounter. The server validates ownership, eligibility, and live loadout and creates a versioned encounter snapshot.
2. For automatic combat, resolve a bounded set of rounds server-side. For interactive combat, accept the expected round and commands over HTTP and return authoritative events. On reconnect resume from the authoritative encounter and event cursor.
3. For PvP, matchmaking selects by bracket and rating for ranked play. Validate attack and defense presets against each player's inventory, then snapshot both sides with tactics and rules versions. The defender can be offline. Later inventory changes apply to future matches.
4. Commit outcome, rewards, XP, inventory, gold and applicable rating in a single transaction with an idempotent settlement identifier. Keep retries from duplicating rewards or applying rating twice.
5. Return a report or an authorized replay reference. Store versioned snapshots and ordered events. Define a bounded retention policy and preserve the ability to display old reports after balance changes.

Suggested REST routes include `POST /v1/expeditions/start`, `POST /v1/combat/:id/actions`, `GET /v1/combat/:id/state`, `GET /v1/combat/:id/replay`, `POST /v1/marketplace/:id/buyout`, and `POST /v1/arena/matchmaking`. Idempotency and expected version checks apply to mutations with durable outcomes. Access control applies to item ownership, replay visibility, and admin functions. The browser submits intent, views results, and runs the Lab locally. Optional WebSocket notifications through Socket.IO can cover market or auction updates, match results, chat and presence. Round resolution uses HTTP.

## Persistence and economic invariants

| Domain | Main records |
| --- | --- |
| Accounts | users, sessions, characters |
| Progression and world | character attributes, passive allocations, region progress, future dungeon runs and realm progress |
| Items | item definitions, item instances, item modifiers, item and equipment slots, material balances |
| Combat and PvP | encounters, immutable snapshots, ordered combat events, attack and defense presets, arena matches, ratings |
| Economy and market | wallets, ledger entries, listing state, trade history, future auction bids and reserved gold |
| Operations | idempotency records, audit events, optional outbox, future cosmetic entitlements |

Definitions describe shared bases, requirements, sockets, and asset IDs. Instances carry unique IDs, ownership, modifier rolls, item level, upgrade rank and any durable gear evolution. An item is in one location at a time, including escrow. Persist gold as integer units (PostgreSQL `BIGINT` where required) with an explicit exact transport representation. Specify fee rounding once for UI previews and server settlement.

For a buyout, lock or otherwise serialize the open listing, item and affected balances within one database transaction. Validate buyer eligibility and funds, transfer ownership once, debit buyer, credit seller net of tax, record the fee and ledger entries, and close the listing. Use a consistent ordering of locks and unique ownership and settlement constraints. Expiry and cancellation return the escrowed item once. Test concurrent purchase, insufficient funds, retried requests, disconnects, and rollback against PostgreSQL.

Later auction settlement adds reserved leading bids, displaced bid refunds, expiry and late-bid rules. Store deadlines and listing state in PostgreSQL. A delayed BullMQ job can wake a worker to settle, and a catch-up query can find overdue open listings after downtime. A transactional outbox is a candidate when adding queued notifications. Settlement and item ownership must stay correct even if receipt delivery fails or repeats.

## 3D asset and animation pipeline

1. Record the source, author, version, license, attribution, permitted modification and browser redistribution for each asset and animation. Prefer existing assets whose terms fit shipping a browser game.
2. Import the asset in Blender. Establish a common versioned humanoid skeleton, bind pose, consistent forward and up axes, one unit per meter, pivots, right and left hand sockets, and blade-base and tip markers. Retrofit ready-made armor to the canonical rig and check weight transfer and straps/clipping in combat poses.
3. Retarget the animation library and normalize clip names. Export rig and clip sets, the shared body, static weapons, skinned armor, and environment assets to glTF/GLB. Bind names and compatible visual slots are part of an asset manifest. Hidden body segments and collision-free joint poses reduce visible clipping.
4. At runtime, attach rigid pieces to named sockets, bind skinned equipment to the compatible skeleton, and switch idle, movement and attacks with the weapon family. Crossfade on a state change and synchronize contact with markers for trail, impact, hit pause, reaction, audio and optional critical zoom.
5. Validate imports and the manifest in CI. Keep licensed source files and redistribution-constrained material in appropriate storage. Publish optimized, fingerprinted assets. Evaluate mesh compression (Meshopt or Draco), texture compression (KTX2/Basis), shared textures, and LODs against download, decode, GPU memory and visual impact.

### Performance and asset budgets

Record browser, device, quality tier, initial versus repeat load, resolution, and scene conditions. Gate the Lab on a responsive 3D duel on desktop and at least one representative mobile browser. Start from the v0.6–v0.7 prototype targets of 60 FPS on desktop, 30–60 FPS on mobile, up to 5 MB compressed for initial dashboard 3D assets, and up to 15 MB compressed for arena assets. The hero asset estimate with visible gear is 20–35K triangles and texture sizes start around 1K–2K. Validate against named devices. Track p95 frame time, cold and warm time to playable, draw calls, texture/GPU memory estimates, repeated swaps, and memory behavior across 30 repeated battles.

Tune device pixel ratio, shadows, particle limits, pooling, postprocessing, lazy loading, quality tiers, code splitting and idle rendering. Keep enemy warnings readable at every quality level. Check iOS Safari, Android Chrome, and background/resume behavior as available. For a renderer comparison use the same GLB, arena, textures, and comparable lighting.

## Build, deployment and operations

| Environment | Working deployment |
| --- | --- |
| Lab and slice | Static Vite build with a shareable preview link and bundled or CDN-hosted GLBs. Optional local prototype saves and no required database. |
| Local online development | Node/NestJS with PostgreSQL in Docker Compose or a documented equivalent, seeded synthetic data, and environment-specific configuration. |
| Preview / closed alpha | Static frontend over HTTPS, deployable API service, separate staged and alpha PostgreSQL data, and asset hosting with immutable cache keys. Keep a small operating footprint. |
| Growth path | Scale shared stateless API instances where needed. Add queues, workers, cache, or separated services based on observed simulation or operational load. Preserve one logical world and economy. |

The v0.7 deployment shortlist was Cloudflare Pages for the SPA, Railway or Render or a Docker VPS for the API, managed PostgreSQL, Cloudflare R2 and CDN for hosted assets, and Sentry with structured logs and a health check. A European backend region is a starting proposal. Keep providers and paid services as choices to verify against measured usage and current terms at the deployment milestone.

CI runs lint, type checks, deterministic game tests and builds on pull requests. Deploy to staging, run Playwright smoke coverage, then promote to alpha with controlled, compatible migrations. Extend with fast-check for domain invariants, Vitest/Testcontainers for API and database integration, React Testing Library for UI, and k6 for measured load as needed. The internal TypeScript simulator should compare opponent/build grids, damage per round, effective HP, time to win, status uptime, build investment, and farming yield.

Capture errors, request/encounter IDs, result latency, economic reconciliation signals, and budget usage. Use TLS, invite gating, secure sessions, server input validation, rate limits, backups, and a tested restore. The v0.7 identity proposal specifies HttpOnly and Secure session cookies with CSRF protection, Argon2id if the API stores passwords, and role-based admin permissions and audit logs. Check managed daily backups and point-in-time recovery support before relying on them. Track unusual transfers, repeated reward patterns, price anomalies and anomalous matchmaking activity. Keep environment secrets out of the frontend and repository.

## Decision records to add when implementing

| ID | Subject |
| --- | --- |
| ADR-001 | R3F renderer baseline and Babylon.js fallback gate |
| ADR-002 | Deterministic TypeScript combat resolver |
| ADR-003 | Server-authoritative gameplay and versioned replay |
| ADR-004 | NestJS modular monolith with deferred workers |
| ADR-005 | PostgreSQL, Drizzle and economy transaction invariants |
| ADR-006 | Shared humanoid rig, glTF/GLB and asset license manifest |
