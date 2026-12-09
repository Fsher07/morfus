# Morfus development backlog

[Game design](gdd/GDD-v1.0.md) · [Architecture](ARCHITECTURE.md) · [Roadmap](ROADMAP.md)

Each row can become a GitHub issue using its ID and title. Estimates are working hours for one developer. P0 blocks the milestone, P1 should ship in the planned milestone, and P2 is deferred. All rows begin in Backlog. Workflow is Backlog → Ready → In Progress → Testing → Done. A task can enter Ready when its dependencies are complete or schedulable in the same sprint. The implementation and its acceptance evidence move together.

## Combat Lab

| ID | Sprint | Priority | Hours | Depends on | Task and acceptance |
| --- | --- | --- | ---: | --- | --- |
| MOR-001 | S0 | P0 | 7 | — | **Done.** Initialize repo and React/Vite workspace. Clean install and dev launch work with the lockfile, shared TS configuration and base stylesheet. |
| MOR-002 | S0 | P0 | 10 | MOR-001 | **Done.** Configure Three.js/R3F/Drei and the first scene. Arena and readable side camera render in a standalone web build. |
| MOR-003 | S0 | P0 | 4 | MOR-001 | **Done.** Scaffold the headless combat package and link it to the workspace. It builds separately and has no browser, renderer or persistence import. |
| MOR-004 | S0 | P0 | 4 | MOR-001, MOR-003 | **Done.** Add lint, type check, Vitest, build, and CI. A clean checkout runs the checks and a deliberately failing fixture blocks CI during setup verification. |
| MOR-005 | S1 | P0 | 9 | MOR-001 | Shortlist assets and inspect a licensed humanoid rig and animation set in Blender. Record license, fit, dependencies and known limitations. |
| MOR-006 | S1 | P0 | 8 | MOR-002, MOR-005 | Normalize and export the rig, then load its GLB. Model faces correctly, matches arena scale and can be instantiated twice. |
| MOR-007 | S1 | P0 | 8 | MOR-006 | Wire mixer, idle, lights and camera. Both actors have independent playback and an idle silhouette readable on mobile. |
| MOR-008 | S2 | P0 | 8 | MOR-006 | Set up hand sockets and attach sword, shield and spear. Grips stay attached through representative frames and swap without stale objects. |
| MOR-009 | S2 | P0 | 6 | MOR-006 | Export and bind two modular armor sets. Both fit active animations and can be changed without corrupting the rig or stats. |
| MOR-010 | S2 | P0 | 8 | MOR-007, MOR-008 | Implement family stance/attacks with animation transitions. Test blend, interrupt, and return paths for sword and shield and spear. |
| MOR-011 | S2 | P0 | 3 | MOR-008, MOR-009, MOR-010 | Check clipping, foot slide, animation contact, and two-fighter performance on desktop and mobile. Record renderer decision and causes of any miss. |
| MOR-012 | S3 | P0 | 8 | MOR-003 | Define rules, state, command and entity types, and seven attribute/derived stat inputs. Test a meaningful equipment modifier and illegal command rejection. |
| MOR-013 | S3 | P0 | 8 | MOR-012 | Resolve Physical, hit chance, crit, armor, and seeded random draws. Known fixtures are repeatable and local weapon bonuses apply once. |
| MOR-014 | S3 | P0 | 9 | MOR-013, MOR-004 | Add ordered combat events with unit fixtures. Two identical runs produce the same state transitions and events. Include damage and mitigation edge cases. |
| MOR-015 | S4 | P0 | 8 | MOR-012 | Implement 2 AP, stamina, and three distance bands. Verify costs, movement, range at execution and recovery. |
| MOR-016 | S4 | P0 | 9 | MOR-014, MOR-015 | Implement phases, initiative ties, Bleed lifecycle, termination and explicit outcome. Tests cover application, first tick, stacks and expiry. |
| MOR-017 | S4 | P0 | 8 | MOR-016 | Build Balanced AI and simulations. Automated fights terminate within the rules, manual input uses the same validator, and golden seeded cases stay stable. |
| MOR-018 | S5 | P0 | 4 | MOR-016 | Add combat HUD and actions. HP, stamina and AP update from events and disabled actions explain why they are unavailable. |
| MOR-019 | S5 | P0 | 9 | MOR-010, MOR-014, MOR-018 | Build the Animation Director and clip markers. A resolved hit triggers the intended contact, reaction, recovery and victory/death. |
| MOR-020 | S5 | P1 | 12 | MOR-019 | Add weapon trails, impacts, sound and crit zoom. Effects follow event timing and the camera reliably returns to default framing. |
| MOR-021 | S6 | P0 | 15 | MOR-011, MOR-020 | Polish foot slide and clipping, touch HUD, frame time and memory use. Record desktop and mobile profiles with two actors and repeated swaps. |
| MOR-022 | S6 | P0 | 7 | MOR-017, MOR-018, MOR-019 | Add auto battle, replay and end-to-end checks. A tester can play both modes and replay or skip without changing the outcome. |
| MOR-023 | S6 | P0 | 3 | MOR-021, MOR-022 | Deploy and smoke-test the static Combat Lab from a clean desktop and mobile session. Capture the gate in the roadmap. |

**Combat Lab allocation** 25 hours per sprint, 175 hours total. Start with MOR-001 through MOR-004 and the licensed asset shortlist. Validate V-01, V-02 and V-08 against the [GDD register](gdd/GDD-v1.0.md#10-prototype-validation-register).

**MOR-001 acceptance · 9 December 2026.** On Windows x64, a fresh clone of `954017d` installed from an empty pnpm store with Node 24.24.0, pnpm 12.28.0, a frozen lockfile and strict peer checks. The lockfile checksum stayed identical. Both `pnpm typecheck` and `pnpm build` passed. Chrome 158 rendered the styled Lab at `/` under `pnpm dev` and `pnpm preview` at 1280×800 and 390×844, with no horizontal overflow or uncaught page errors. See the [development instructions](README.md#local-development).

**MOR-003 acceptance · 9 December 2026.** A fresh clone of `32d9558` installed the root tools and three domain packages with the frozen lockfile. The filtered Turbo build passed all six tasks with empty caches and left the web app uninstalled and unbuilt. Both public-entry tests passed on Node 24.24.0. A separate Node consumer also called the engine using only its manifest and compiled output. Boundary probes rejected UI, renderer, HTTP and persistence imports, and the engine compiler rejected browser and Node globals. The full workspace passed `pnpm typecheck` and `pnpm build`. See [headless build and test commands](README.md#headless-combat-package).

**MOR-002 acceptance · 9 December 2026.** Verified `e9b4078` on Windows x64, Node 24.24.0 and pnpm 12.28.0. Frozen install with strict peers, workspace typecheck, build and both headless engine tests passed. A plain static server served `apps/web/dist/`. Chrome 158 with software WebGL2 rendered both complete stand-ins at 1280×800, 390×844, 844×390 and 320×568. The scene submitted eight draw calls per observed redraw and zero more during each 220 ms idle sample. Standard and Low respected their pixel-ratio caps. Context restoration redrew the scene, and disabled WebGL2 displayed the DOM fallback. The lazy renderer bundle was 246 kB gzipped and triggered Vite's uncompressed chunk-size warning. R3F also emitted a Three.js clock deprecation warning. Physical-device profiling with representative assets remains at M1/M3 under V-08. See [ADR-001](docs/adr/001-combat-lab-renderer.md).

**MOR-004 acceptance · 9 December 2026.** A fresh Windows checkout of `2bbafa1` passed a frozen, strict-peer install and `pnpm check` with Node 24.24.0 and pnpm 12.28.0. Formatting, lint, type checks, two Vitest tests, two Node public-entry tests, the production build and four Playwright smoke tests passed. The workflow also passed actionlint and ran successfully on Ubuntu 24.04 in GitHub Actions. [Passing main run](https://github.com/Fsher07/morfus/actions/runs/48335702988)

On `mor-004-verification`, commit `69e293e` deliberately expected content version 99. Vitest reported the actual value 1 and the Foundation checks job exited 1 before browser smoke. Reverting that assertion in `a0ac175` restored the original tree and all eight tests passed. [Failed Actions run](https://github.com/Fsher07/morfus/actions/runs/48335703216) · [Corrected Actions run](https://github.com/Fsher07/morfus/actions/runs/48335979892)

## Gameplay Vertical Slice

| ID | Sprint | Priority | Hours | Depends on | Task and acceptance |
| --- | --- | --- | ---: | --- | --- |
| MOR-024 | S7 | P0 | 25 | MOR-023 | Inventory and item engine. Equip, compare, unequip and persist prototype items. Validate slot compatibility, equip requirements, valid tiers, and item roll reproducibility. |
| MOR-025 | S8 | P0 | 25 | MOR-024 | XP, attributes, training and loot. A fight advances level and produces configured rewards. Training spends gold, increases in cost, and honors level limits. Record first-upgrade time. |
| MOR-026 | S9 | P0 | 25 | MOR-024, MOR-025 | Forge. Implement four operations and upgrade ranks to +5. Prove failed upgrades consume costs while preserving gear and rank. Verify salvage removes ownership and returns materials once. |
| MOR-027 | S10 | P0 | 25 | MOR-025, MOR-026 | Build shared tree and gold respec. Enforce prerequisites, point accounting and safe refunds. Show two meaningfully distinct builds in seeded and manual tests. |
| MOR-028 | S11 | P0 | 25 | MOR-027 | Author two regions, fight roster, interactive boss, third weapon family, and target slice content totals. Test unlocks, defeat feedback, loot paths and the improvement-to-victory loop. |

**Slice allocation** 125 hours. Test assumptions V-03 through V-05 and include representative content from V-01 and V-02 in the balance review. M4 requires play evidence before adding persistent online systems.

## Online Foundation

| ID | Sprint | Priority | Hours | Depends on | Task and acceptance |
| --- | --- | --- | ---: | --- | --- |
| MOR-029 | S12 | P0 | 25 | MOR-028 | Bring up NestJS, Drizzle and PostgreSQL. Document environment setup, run migrations from an empty database, and pass an integration health check. |
| MOR-030 | S13 | P0 | 25 | MOR-029 | Implement invited authentication and character creation. Session access and ownership checks pass. Online characters start with server-generated inventory and progression. |
| MOR-031 | S14 | P0 | 25 | MOR-030, MOR-017 | Implement authoritative automatic and interactive encounters. Validate client intent and version, pass browser/server seeded parity, and verify reconnect and single loot settlement. |
| MOR-032 | S15 | P0 | 25 | MOR-031, MOR-026 | Persist inventory, crafting, training, XP, wallet and ledger. Prove reload, retry, fault rollback, and balance reconciliation through normal API routes. |

**Online Foundation allocation** 100 hours. All gold, loot, ownership and progression come from server settlements.

## Marketplace and asynchronous PvP

| ID | Sprint | Priority | Hours | Depends on | Task and acceptance |
| --- | --- | --- | ---: | --- | --- |
| MOR-033 | S16 | P0 | 25 | MOR-032 | Implement escrow listings, cancellation, expiry and atomic buyout. Exactly one buyer receives the item under concurrent purchase and retry. |
| MOR-034 | S17 | P0 | 25 | MOR-033 | Add listing and sales fees, search, supported item/affix filters and trade receipts. Test multiple modifier filters, fee rounding, repeated requests and ledger reconciliation. Validate V-06. |
| MOR-035 | S18 | P0 | 25 | MOR-031, MOR-032 | Add attack and defense presets and AI-versus-AI. An offline defender has a valid snapshot. Selling an equipped preset item cannot alter a prior match or contribute to the next match. |
| MOR-036 | S19 | P0 | 25 | MOR-035 | Add ranked matchmaking, rating, level brackets, league display and reward controls. Updating rating twice is prevented. A level-10 player can enter the working ranked bracket and see a useful empty-pool state. Validate V-07. |
| MOR-037 | S20 | P1 | 25 | MOR-034, MOR-036 | Add leaderboard, authorized combat report and replay review, plus economic monitoring. Show sources/sinks, trade activity and a reproducible historical fight. |

**Marketplace and Arena allocation** 125 hours. Bid placement and live PvP are outside the alpha milestone.

## Closed alpha

| ID | Sprint | Priority | Hours | Depends on | Task and acceptance |
| --- | --- | --- | ---: | --- | --- |
| MOR-038 | S21 | P0 | 25 | MOR-037 | Deploy and test the invite-only environment. Rehearse migrations, backups and restore, verify HTTPS, authorization, operational alerts and rollback. |
| MOR-039 | S22 | P0 | 25 | MOR-038 | Run the friends playtest and collect first-fight and first-upgrade time, boss and build observations, repeat fights, economy, return visits, and mobile performance. Log observed device and gameplay blockers. |
| MOR-040 | S23 | P0 | 25 | MOR-039 | Fix critical issues and review combat and economy. Re-run release gates and record accepted findings, remaining issues and actual time/cost against V-09. |

**Alpha preparation allocation** 75 hours. Planned through-alpha effort totals **600 hours**, before contingency.

## Deferred product backlog

| ID | Priority | Depends on | Task and acceptance |
| --- | --- | --- | --- |
| MOR-041 | P2 | MOR-034, MOR-040 | Add bids, reservation and outbid refund, hybrid bids/buyout, bulk material trading, and atomic online/offline delivery. Verify cancellation and expiry races and late-bid extensions. |
| MOR-042 | P2 | MOR-028, MOR-040 | Add fixed multi-encounter Dungeons, expanded regions and regional stories, broader level cap and target farming. Validate carrying resources, failure, unlocks and ordinary first-clear rewards. |
| MOR-043 | P2 | MOR-027, MOR-042 | Expand the shared 50–100-node tree, weapon families, combat channels, ailments, tactics presets and custom rules. Prove seeded consistency, relative build strengths and readable effects. |
| MOR-044 | P2 | MOR-041, MOR-043 | Add Divine Allegiance, Echoes of the Fallen and Living Relics. Test Favor and allegiance changes, RNG-only exclusive drops, Echo slots and stage transfer on sales. Validate V-10. |
| MOR-045 | P2 | MOR-042, MOR-043 | Add Shattered Realms maps, Atlas, modifiers, sustain, and Pinnacle encounters. Validate consumption, unlock gating, trade rules and tier reward curves. |
| MOR-046 | P2 | MOR-040 | Evaluate public profiles, replay sharing, friends, direct unranked challenges, and social messaging. Verify visibility and moderation rules before launch. |
| MOR-047 | P2 | MOR-040, MOR-043 | Add cosmetic entitlements, visual overrides and optional supporter packs. Verify persistence, non-tradability of paid entitlements and equivalent mechanical timing and readability. |
| MOR-048 | P2 | MOR-040 | Reassess worker/queue/cache needs and hosting from measured alpha traffic. Verify any added service remains compatible with one global logical world. |
