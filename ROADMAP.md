# Morfus development roadmap

[Game design](gdd/GDD-v1.0.md) · [Architecture](ARCHITECTURE.md) · [Backlog](BACKLOG.md)

## Planning basis

The confirmed production constraints are a solo developer at 20–30 hours per week, minimum spend, licensed ready-made assets customized in Blender, Combat Lab as the first playable build, and friends as the first release audience. Weekly sprints, time estimates and gates below are working plans. Weeks are relative to the development start date.

Plan at 25 focused hours per week. The unbuffered baseline is 175 hours for Combat Lab and 600 hours through closed online alpha. Apply a 20–30% uncertainty allowance for animation/rig learning, device testing, and persistence work. At 25 hours per week that is about 8.4–9.1 weeks for Combat Lab and 29–31 weeks for the online alpha. The v0.8 planning window of roughly 7–9 calendar months allows for part-time availability and feedback. No release date is committed.

| Weekly capacity | Combat Lab, base / buffered weeks | Online alpha, base / buffered weeks |
| --- | --- | --- |
| 20 h | 8.8 / 10.5–11.4 | 30 / 36–39 |
| 25 h | 7 / 8.4–9.1 | 24 / 28.8–31.2 |
| 30 h | 5.8 / 7.0–7.6 | 20 / 24–26 |

Use one-week sprints with a playable or verifiable deliverable. Keep the active queue at one primary task and at most one secondary task. Track planned versus actual hours and reforecast at each gate. Unfinished dependency work takes precedence over adding features.

## Milestones and exit gates

| Milestone | Baseline weeks | Hours | Exit evidence |
| --- | --- | --- | --- |
| M0 · Project Foundation | 1 | 25 | Clean checkout installs, runs one 3D arena scene, builds, and passes checks. The combat package runs independently. |
| M1 · 3D Character Lab | 2–3 | 50 | One rig renders both fighters. Two armor sets and the sword, shield and spear swap with stable attachments, family stance and attack clips. Record the renderer checkpoint. |
| M2 · Combat Engine | 4–5 | 50 | Headless tests cover both modes, turn limits, invalid actions, seeded outcomes, Bleed, and distance or resource constraints. |
| M3 · Combat Integration | 6–7 | 50 | A shareable Combat Lab presents a playable manual and automatic duel with matching reports and playback. Desktop and mobile checks pass. |
| M4 · Gameplay Vertical Slice | 8–12 | 125 | A tester can improve a build and defeat a previously unbeatable enemy. The small world, economy loop, Forge and interactive boss work end to end with local progression. |
| M5 · Online Foundation | 13–16 | 100 | An invited test account starts a fresh character, completes valid automatic and interactive encounters, and resumes with consistent XP, loot, items, training and gold. |
| M6 · Marketplace and asynchronous PvP | 17–21 | 125 | Buyout trading settles exactly once. An attack resolves against a valid offline defense snapshot, updates the expected rating once and produces an authorized report. |
| M7 · Closed Alpha Preparation | 22–24 | 75 | Staging and alpha environment, restore rehearsal, small friends playtest, and critical fixes. Record alpha outcomes and follow-up decisions. |
| **Total** | **24** | **600** | Relative, unbuffered effort baseline. |

## Weekly sprint sequence

**Sprint 0 complete · 9 December 2026.** All four P0 tasks met the M0 exit gate. A clean checkout installs from the lockfile, builds the standalone arena and passes the quality checks. The camera frames both stand-ins at desktop and phone viewport sizes, and the combat engine runs independently in Node. GitHub Actions failed on a deliberately incorrect test and passed after its correction. M1 starts with licensed rig and clip selection under MOR-005. Physical-device profiling remains part of the M1/M3 gates. [Sprint 0 acceptance records](BACKLOG.md#combat-lab)

| Sprint | Week | Milestone | Work and demo |
| --- | --- | --- | --- |
| S0 | 1 | M0 | Bootstrap pnpm, React/Vite and R3F, independent engine package, CI and arena camera. Demo a clean launch from the repo. Use remaining scene time for a quick Blender-to-GLB rig import and weapon attachment check if a suitable asset is ready. |
| S1 | 2 | M1 | Select licensed base rig and clips, normalize in Blender, export GLB and load it with idle, camera and light. |
| S2 | 3 | M1 | Build sockets, modular armor, family clips and blending. Test weapon and armor swaps and diagnose any renderer or asset issue on both device classes. |
| S3 | 4 | M2 | Define state and types, attributes and modifiers, physical damage, mitigation, crit and accuracy. Add seeded RNG and events with unit fixtures. |
| S4 | 5 | M2 | Implement AP, stamina, Close/Reach/Far, turn resolution, Bleed, Balanced AI and batch simulation. Demo policy-driven and scripted fights headlessly. |
| S5 | 6 | M3 | Wire the combat HUD to the rules engine. Play events through animation markers, contact trails, impacts, audio and critical camera. |
| S6 | 7 | M3 | Fix clipping and foot slide, refine mobile controls, profile the scene, add auto/replay, run browser tests and publish a static demo. |
| S7 | 8 | M4 | Add inventory, equip and compare, item bases and bounded modifier rolls. |
| S8 | 9 | M4 | Add XP, level points, capped training and reward tables. Demo the first meaningful upgrade. |
| S9 | 10 | M4 | Implement Salvage, Augment, Reforge and Upgrade through +5. Confirm failure consumes costs and retains the item and rank. |
| S10 | 11 | M4 | Implement small shared tree, gold respec and build synergies. Check more than one viable playstyle in the same encounter. |
| S11 | 12 | M4 | Build two regions and the interactive boss. Test the complete progression loop and fix blockers. |
| S12 | 13 | M5 | Set up the NestJS API, Drizzle/PostgreSQL and migrations, seeds and environment configuration. |
| S13 | 14 | M5 | Add invited authentication, sessions and clean server-created character profiles. |
| S14 | 15 | M5 | Add server-owned manual and automatic combat with validated commands, loot settlement, reporting and reconnect tests. |
| S15 | 16 | M5 | Persist inventory, gold, XP and training. Reconcile the ledger and verify retries and saves. |
| S16 | 17 | M6 | Add escrow and instant buyout with reliable cancellation and expiry. |
| S17 | 18 | M6 | Add listing fee, sales tax, initial search and modifier filtering. Test concurrent settlement and accounting. |
| S18 | 19 | M6 | Implement async Arena, attack and defense presets, and ownership validation at snapshot time. |
| S19 | 20 | M6 | Add bracket, rating and league rules. Check behavior with the slice cap and a small test pool. |
| S20 | 21 | M6 | Finish leaderboard, combat reports, replay and economy monitoring. |
| S21 | 22 | M7 | Deploy staging and invite-only alpha. Exercise migrations, backups, restoration and request ownership checks. |
| S22 | 23 | M7 | Invite a working cohort of 5–10 friends. Observe first fight, first meaningful upgrade, boss attempts, trades and device behavior. |
| S23 | 24 | M7 | Resolve critical failures, review balance and economy signals, and record results and next priorities. |

## Release checklists

### Combat Lab

- [ ] Two humanoids use one compatible rig in one arena. Swap between two armor sets and sword and shield or spear without broken binding, attachment drift, or a mismatched clip.
- [ ] Manual and Balanced AI fights complete with 2 AP, stamina, three distances, Physical damage, Bleed, and explicit outcomes. Replaying a seeded run reproduces its event sequence.
- [ ] Idle, movement, attack, guard, hit, death, and victory clips are present. Check foot placement, grip, and blade trajectory. Contact, damage numbers, hit reactions, sound, and the critical camera follow events without obscuring controls or telegraphs.
- [ ] HUD shows HP, stamina, AP and legal actions. Desktop and touch devices can start, play, finish and replay a fight.
- [ ] Test the 60 FPS desktop and 30 FPS mobile targets with representative devices. Restart fights repeatedly and check for growing memory use. A static preview opens and completes a fight without an account or online backend.

### Gameplay Vertical Slice

- [ ] Scope is two regions and level cap 10 with six normal enemies, two elites, one interactive boss, three weapon families, 15–20 item bases, 20–30 modifiers, 15–20 passives and three uniques.
- [ ] Fighting grants understandable XP, loot and gold. Inventory, training, four Forge operations, +0–+5 upgrades, passives and a paid respec work in the same loop.
- [ ] Observe a tester lose a fight, make a meaningful build change, then win that encounter. Record what changed and whether the feedback made it understandable.

### Closed online alpha

- [ ] Fresh accounts and characters are generated by the server. Repeated, concurrent, or interrupted requests produce consistent inventory, wallet, rewards and rating.
- [ ] Buyout, ownership, ledger, offline defense and replays pass staging tests. A level-10 cap exercises the first ranked bracket. Handle an empty eligible opponent pool clearly.
- [ ] HTTPS, invite access, environment separation, basic alerts, migration, backup and restore pass the rehearsal. A small friend cohort can complete the intended loops on desktop and mobile.
- [ ] Record median or individual time to first fight and first upgrade, build choices, boss wins and attempts, voluntary repeat fights, sources and sinks of gold, return visits, and mobile performance. Use small-cohort results for qualitative findings and debugging.

## Cost and risk controls

| Area | Working ceiling / action |
| --- | --- |
| Local development and initial assets | Aim for $0 and audit each asset license, rig quality and redistribution terms before shipping it. |
| Combat Lab | Aim for $0 hosting if a static host's quota fits. |
| Vertical Slice | Plan $0–10/month if hosted for feedback. |
| Closed online alpha | Allow $15–50/month as a planning range for API, database and assets. Verify current service terms and quotas at selection. |

Retargeting, armor clipping, foot slide, and mobile frame time are early schedule risks. Test the same assets and actions at M1 and M3. Scope, combat balance, and market correctness are later risks. Hold the slice cap, judge gameplay before infrastructure, and rehearse atomic trade and restore before opening invites. Budget any paid asset acquisition separately based on the rig and animation checkpoint.

The v0.8 asset shortlist includes Mixamo for humanoid motion, Kenney and Quaternius for general assets, Poly Haven and ambientCG for materials or lighting, and Freesound for audio. Check each specific asset before production use. Keep regular time off in the solo schedule and cut scope if an unresolved animation or balance risk consumes the sprint buffer.

## Deferred work

After the first online alpha, evaluate auction bidding, deeper modifier search, fixed multipart Dungeons, larger regions and cap progression, the full 50–100-node tree, signature systems, Shattered Realms, broad social tools, and the cosmetic store. The core game still uses one logical world, no guild system, unrestricted player-started farming, tradeable gameplay items, and an RNG-only route to boss-exclusive drops. Assign capacity to later work after alpha feedback.
