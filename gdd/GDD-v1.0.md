# Morfus — Game Design Document v1.0

*From mortal gladiator to immortal legend.*

[Architecture](../ARCHITECTURE.md) · [Roadmap](../ROADMAP.md) · [Backlog](../BACKLOG.md)

Source drafts v0.1–v0.8 and confirmed preferences are in the project discussion. [Kısa özet Morfus status](https://chatgpt.com/c/6b128e8e-73e4-83eb-926a-ba47289c4726)

## 1. Vision

Morfus is a browser-first, persistent online gladiator RPG set in a mythological version of ancient Rome. The player starts as an ordinary gladiator, develops a classless build, challenges stronger opponents, trades with other players, and competes in the Arena. Desktop and mobile browsers have equal priority.

The core loop is **choose an encounter → fight → earn XP, gold, items or materials → improve the build → challenge harder content**. Trading, crafting, and targeted farming offer different routes to the next upgrade. A session should produce visible progress through an equipment improvement, a meaningful roll, a new region, or a better chance against a previous opponent.

The design references Gladiatus for persistent training and expeditions, Swords and Sandals for readable interactive arena fights, Path of Exile for build and item depth, and Metin2 for the feel of gear upgrades. Morfus has its own setting, presentation, content, and mechanics.

## 2. Confirmed user decisions

“Confirmed” records a preference expressed by the user. Sections 3–9 describe working designs and release scope. Section 10 holds values and unresolved rules to validate. Section 11 records the disposition of earlier proposals.

| Draft | Confirmed decisions |
| --- | --- |
| v0.1 | Classless characters whose equipment defines their build. Routine combat resolves automatically and important battles are interactive. Arena, Expeditions, and Dungeons. Persistent online progression, asynchronous PvP, and a player economy. |
| v0.2 | Gold-funded training plus level-earned stat points. Weapon skills and a shared passive tree. Modifier crafting alongside equipment upgrades. Expansions raise the level cap. Unlimited Expeditions without an energy gate. Ancient Roman setting with mythological creatures and magic. |
| v0.3 | Combine Divine Allegiance, Echoes of the Fallen, and Living Relics in a controlled way. Players start each farming fight individually. Failed upgrades cost only gold and materials. Full shared passive tree targets 50–100 nodes. All gameplay items and materials are tradeable. Respec costs gold. Training has level-based limits and escalating costs. |
| v0.4 | Interactive world map with unlockable regions. Normal, elite, and boss Expedition options. Fixed Dungeons and a modifier-driven map endgame. Global loot, target farming, and boss-exclusive items. A defeat costs gold or equipment durability, with the exact implementation open. Regional stories and mythological bosses. |
| v0.5 | Auction bidding and instant buyout. Gold plus crafting currencies and materials. A listing fee and a sales tax. One persistent global world. Arena level brackets, MMR, and leagues. No guild system. Cosmetics and supporter packs only. Boss-exclusive drops are entirely random. |
| v0.6 | Detailed stylized 3D. Side-view combat with dynamic cinematic close-ups. Modern RPG dashboard and interactive map. All visible equipped gear changes the character model. Weapon-family-specific animation, impacts, and skill effects. Dark fantasy UI with gold and bronze. Equal desktop and mobile priority. Strong elemental and mythological effects. |
| v0.7 | User requested an engine and architecture comparison covering delivery cost, performance, animation, and maintenance. Stack selections are working engineering decisions carried into v0.8. |
| v0.8 | Solo, part-time development at 20–30 hours per week. Minimum budget, favoring free tools and resources. Ready-made assets customized in Blender. Combat Lab is the first playable build. The first release audience is friends in a closed alpha. |

## 3. Character progression and builds

**Working design.** Character level unlocks content and item options through XP. Level-earned stat points and training purchases contribute to the same build while retaining separate accounting. The training cap depends on level and purchases increase in price. Gear, passives, weapon specialization, and divine systems provide additional growth at the level cap. Existing characters persist through expansions. Old encounters stay at their authored difficulty so improvements can turn a prior loss into a decisive win. Keep old build-enabling items and low-tier materials relevant through unique effects and later crafting demand.

| Attribute | Proposed role |
| --- | --- |
| Strength (STR) | Physical power and heavy weapons |
| Dexterity (DEX) | Accuracy, critical chance, and fast weapons |
| Agility (AGI) | Dodge, initiative, and movement |
| Constitution (CON) | Maximum HP and physical durability |
| Intelligence (INT) | Spell and elemental power |
| Willpower (WIL) | Stamina, possible mana, and mental resilience |
| Faith | Divine powers, buffs, and auras. v0.3 proposed this thematic replacement for v0.2 Charisma. See the validation register for naming and weights. |

Derived statistics cover offense (physical and elemental damage, accuracy, criticals, penetration, action speed or initiative), defense (HP, armor, elemental defenses, guard, block, dodge, recovery), resources, and build effects such as damage over time and counters. A Juggernaut, Assassin, Berserker, or Lancer is an example build assembled from these systems. Players can combine their mechanics freely.

The proposed shared tree starts at one center and branches through minor bonuses, notables that support a playstyle, and keystones that change a rule with a trade-off. Blood Pact can spend HP in place of stamina, Unbreakable can trade away dodge for broader armor utility, and Arcane Warrior can convert part of weapon damage. Preview a build and the cost and consequences of a gold respec before applying it.

| Weapon family | Example combat identity and skills |
| --- | --- |
| Sword & shield | Balanced defense with Slash, Shield Bash, Riposte, and Fortify |
| Spear & polearm | Reach and penetration with Impale, Sweep, Piercing Thrust, and Brace |
| Two-handed weapons | Heavy damage and rage with Cleave, Execute, Earthshatter, and Berserk |
| Dual wield | Speed, criticals, and poison with Flurry, Venom Strike, Shadowstep, and Eviscerate |
| Staff & arcane weapons | Elemental control with Fireball, Lightning Bolt, Frost Nova, and Arcane Barrier |
| Bow | Ranged criticals and bleed with Piercing Shot, Volley, Rapid Fire, and Pinning Shot |

The working skill bar has a basic attack, two weapon skills, one utility skill, and one divine slot when available. Weapon mastery remains a progression candidate. Build gains should change what the player can do and what they see on the character model.

## 4. Items, loot, and the Forge

**Working design.** An item instance references a base definition and records item level, required level, rarity, implicit bonus, rolled prefixes and suffixes, modifier tiers and values, upgrade level, and any unique, Echo, or relic state. Item level controls roll eligibility. Required level controls equip eligibility, including for traded items. Visible slots change the model. Invisible slots still contribute stats.

Use the v0.2 working rarity family of Common, Uncommon, Rare, Epic, Legendary, and Mythic / Unique. Common bases support crafting. Higher rarities provide more slots or access to special pools. Mythic / Unique items introduce fixed build mechanics, such as fire conversion on Wrath of Mars. A well-rolled Rare can be the strongest fit for a build. Starting affix counts, tier boundaries, and names remain tunable.

| Operation | Effect | Scope |
| --- | --- | --- |
| Salvage | Consume equipment for materials | Vertical Slice |
| Augment | Add a modifier to an eligible open slot | Vertical Slice |
| Reforge | Reroll random modifiers within the valid pool | Vertical Slice |
| Upgrade | Increase relevant base stats and keep modifier rolls | Vertical Slice |
| Annul, Divine, Imbue, Lock, Ascend | Remove a random affix, reroll values, bias an affix family, protect an affix, or raise eligible rarity | Later candidates |

An unsuccessful upgrade consumes its gold and material costs and leaves the item and its upgrade rank intact. Use +0 to +5 in the slice. +10 is a prior long-term design target. The Forge can use Iron Ore, Arcane Shards, Divine Essence, Titan Hearts, Astral Dust, and Godstones as working material concepts. Crafting materials circulate as gameplay resources and trades are priced in gold.

Loot pools overlap by purpose. Global loot supplies general bases and materials. Region and encounter pools support target farming. Boss-exclusive gear and Echoes drop by chance, with no pity, kill-count guarantee, or deterministic recipe that circumvents exclusivity. Ordinary completion XP, gold, and standard materials may be guaranteed. Trading gives players another way to acquire rare drops.

## 5. Hybrid combat

**Working design.** A single rules engine resolves interactive PvE, automated PvE, and asynchronous AI-versus-AI PvP. Manual controls and AI tactics submit commands to the same resolver. A report or replay exposes what happened and helps a player improve the build or tactics. Players initiate every farming encounter, even when the outcome can be resolved immediately. Combat stamina is an encounter resource. Farming has no energy gate.

| Encounter | Working mode |
| --- | --- |
| Normal Expeditions and routine Dungeon enemies | Player-started automatic resolution |
| Elite Expeditions | Automatic or interactive depending on encounter and authored rules |
| Important PvE, regional or Dungeon bosses, and champion encounters | Interactive, with telegraphs and tactical responses |
| Ranked and unranked player duels | Asynchronous AI versus AI with reports and replays |

Turns use action points, stamina, distance bands (Close, Reach, Far), weapon or utility actions, defense and repositioning. An early test limits each fighter to one active attack per round and permits multi-hit skills and triggered counters. Swords favor Close, spears favor Reach, and bows favor Far. Resolve attacks at the distance when they execute. Fast weapons use initiative, lower stamina costs, or multi-hit actions in place of generating extra turns.

The v0.3 round model opens by restoring AP and applying recovery. Show the PvE opponent's telegraph, choose actions, then resolve defense, movement, and attacks in order. Initiative breaks ties within a phase. Resolve counters and on-hit effects, then status ticks and the outcome. Player-configured tactics can check HP, distance, available resources, and enemy status, then choose the first legal action by priority and re-evaluate for remaining AP. Aggressive, Balanced, Defensive, and Tactical are candidate presets. The Combat Lab uses one Balanced AI and a bounded encounter.

Build the damage pipeline from weapon and attributes through conversion, hit/miss, criticals, mitigation, block or other defenses, and secondary effects. Flat bonuses add to base damage, increased modifiers sum in a bucket, and more modifiers multiply individually. Apply conversion before relevant global channel bonuses and count local weapon bonuses only once. Use Evasion in the accuracy roll. Guard costs AP and stamina and block mitigates a share of the hit. Armor handles physical hit mitigation and resistances handle their associated channels.

Status lifecycles define trigger, duration, stacks, tick timing, protection, and expiry. The DoT proposal takes eligible pre-defense source damage, applies its own modifiers and defenses, starts ticking at the end of the next round, and excludes hit-only bonuses and criticals. Physical and Bleed are the Lab fixtures. Later channels include Fire, Cold, Lightning, Chaos, and Divine. Planned ailment families include Poison stacks, strongest-active Burn, Chill/Freeze, Shock, Curse, and Stun with temporary protection. Boss crowd control can fill a stagger meter, interrupt an eligible action, open a damage window, and start a short immunity period. Count rounds, remaining HP, damage by source, defensive value, status uptime, outcome, and rewards in reports where applicable.

### Signature systems

| System | Working design |
| --- | --- |
| Divine Allegiance | Start by testing one active allegiance, gold-funded changes, and Divine Favor earned during combat to spend on a divine skill. Mars supports physical damage and rage, Jupiter lightning and criticals, Neptune cold and control, Pluto chaos and life steal, Minerva armor and counters, Diana ranged combat, and Vulcan fire and burn. |
| Echoes of the Fallen | Acquire a tradeable boss power by chance and apply it to compatible gear. Start by testing one active Echo. Minotaur can improve charge penetration, Medusa can add petrification or stagger, Hydra can raise the poison stack limit, and Cerberus can add fire on Burn. |
| Living Relics | Special tradeable items evolve through authored accomplishments such as wins or boss milestones. The v0.3 working rule transfers unlocked stages with the item. Expose the stage in search and validate partial progress and transfer edge cases. |

These systems should cooperate through explicit conditions, proc ordering, and stacking limits. Their full implementation follows the early slice and alpha scope in the roadmap.

## 6. World, encounters, and endgame

**Working design.** The dashboard loops back to an interactive world map and Roman hub. The world is organized into unlockable regions with authored encounter levels, recommended power, regional loot, unlock requirements, and local stories. The later experience includes an Arena, a Forge, training and inventory screens, the Grand Exchange, and a Pantheon. Use regional story arcs and boss encounters to provide local goals and connect the mortal world to mythological realms.

| Mode | Player activity |
| --- | --- |
| Expeditions | Pick eligible normal, elite, or boss opponents. Normal enemies supply repeatable XP, gold, and materials. Elites offer tougher fights and useful target-farming options. Bosses anchor regional challenges and exclusive drop tables. |
| Dungeons | Progress through fixed authored encounters with optional side fights, a final boss, and a dedicated loot identity. Routine encounters resolve automatically. Significant fights use manual tactics. Test carrying HP and consumables between encounters while resetting stamina, mana, and Divine Favor. First clears can give ordinary progression rewards. |
| Shattered Realms | Long-term map endgame unlocked through campaign progress. Obtain, trade or craft maps, roll modifiers, consume a map on entry, clear its encounters, and earn rewards or maps. The Realm Atlas records completion, unlocks higher tiers and gates Pinnacle encounters. Buying a map does not bypass progression. |

Prototype durability loss with gold-funded repair as the v0.4 lead option, with direct gold loss available for comparison. Preserve earned XP, levels, and owned equipment. A Dungeon failure may forfeit unearned rewards, and a failed Realm still consumes its map. PvP uses rating loss as its proposed penalty. Low durability may gradually suppress base stats, and repair restores them without changing gear rank or rolls.

### Proposed campaign and map progression

The mortal campaign begins in the Ludus. Imperial expansion breaks ancient seals, releases mythological creatures and leads from regional stories to Tartarus. Roma remains the hub for training, the Forge, Arena and market. Unlocks may require level, regional objectives and a boss victory. The following level bands and names represent the longer-term content plan. The roadmap carries only two regions into the slice.

| Region and level | Examples and target farming |
| --- | --- |
| Ludus, 1–5 | Training, starting gear, and The Pit Champion |
| Roma, 5–10 | Iron Centurion and Forgotten Catacombs. Strength, block, and physical damage. |
| Silva Maledicta, 10–15 | Cursed Faun and Cursed Grove. Dexterity, evasion, and bleed. |
| Labyrinthos, 15–20 | Labyrinth of Minos and a telegraphed Minotaur charge. Armor, Constitution, and penetration. |
| Gorgon Coast, 20–30 | Temple of the Gorgon and Medusa's petrification. Curse, cold, and control. |
| Lernaean Swamp, 30–40 | Lair of the Hydra, regeneration, and sustain checks. Poison, chaos, and life steal. |
| Tartarus, 40–50 | Gates of Tartarus and a multiphase Cerberus. Fire, divine damage, and high-tier materials. |

Roll loot by encounter and pool, then select base and item level, rarity, affix identities, eligible tiers, and values. Set item level from encounter level or content tier. Keep old regions useful for targeted materials and effects. Suggested Realm tiers span T1–T15 with monsters at levels 50–64, while equipment requirements stay within the character cap. Cerberus and endgame Expeditions can seed T1 maps. Ordinary low-tier map supply may come from crafting or an NPC to stabilize sustain. This is separate from exclusive gear drop rules.

Maps can modify monster health, armor, damage, recovery, resistances or boss abilities, and can add a guardian. Prefer build pressure to immunity that disables an archetype. Quantity changes general loot rolls, rarity changes general rarity weighting, and neither is a default multiplier for boss-exclusive drop chances. Endgame boss candidates include Kronos, Typhon, Pluto, and Mars, each with a different tactical or build check.

## 7. Economy and Arena

### Global economy

One logical persistent world shares marketplace inventory, player progression, and competition. Gold is the standard price unit. Gameplay rewards, quests, and NPC sales can create gold. Gold sinks include training, respec, crafting, upgrades, listing fees, sales tax, and potentially repairs or NPC purchases. Player trades transfer existing gold and the fees remove some from circulation. Salvage, crafting materials, and consumed maps remove item supply. Observe gold creation and consumption, supply, price trends, time to purchase, and listing liquidity together.

The Grand Exchange supports immediate buyout and, after the first online alpha, bids. A listing can have a bid floor and a buyout price where appropriate. Listing holds the item in escrow. Later auctions reserve the leading bid, release displaced bids, prohibit seller cancellation with an active bid, and settle atomically even when players are offline. Test late-bid extensions and expiration rules. The nonrefundable listing fee is based on the reference price and the sales tax on actual proceeds. Support bulk material listings and modifier filtering, including multiple simultaneous affix requirements. Other filters include item type, equip level, item level, rarity, rank, damage, special effect, relic stage, and price.

### Asynchronous Arena

Maintain level brackets, a visible working MMR, and prestige leagues. Ranked matchmaking selects eligible opponents by bracket and rating. A separate unranked challenge can target a friend. Save attack and defense loadouts. Validate live ownership and equip eligibility when a match starts, then resolve against immutable snapshots of both builds. A sold item is unavailable for subsequent snapshots. A completed report shows events, result, and rating changes. Preserve achievements and records from earlier brackets when a character advances. The v0.5 league ladder starts at Bronze and passes through Silver, Gold, Platinum, Diamond, Master, and Grandmaster to Immortal.

PvP rewards can include limited gold and materials, rank, titles, achievements, cosmetics, and profile frames. Unranked fights emphasize reports and replays. Track repeated-opponent rewards and suspicious match patterns. PvE supports all core build paths. Later social candidates include friends, public profiles and equipment inspection, global or language chat, private messages, and replay sharing. Guild ranks, bonuses, wars, bosses, and shared vaults are outside the design.

### Monetization

Sell cosmetic appearances and cosmetic supporter packs under the confirmed model. Working categories include armor and weapon appearances, auras, skill effects, intros and victory animations, banners, titles, and profile frames. Keep cosmetic effects mechanically equivalent and combat tells readable. Direct purchase and account-level, non-tradeable cosmetic entitlements are working assumptions. Gameplay equipment and materials stay tradeable. Gold, XP or drop boosts, training or crafting advantages, convenience with a competitive impact, and paid farming are excluded.

## 8. Visual identity, audio, and UX

Translate Roman forms and mythological silhouettes into detailed stylized 3D. Use a dark fantasy base with bronze and gold trim and strong elemental accents. The v0.6 palette anchors are Obsidian `#111216`, Dark Stone `#202228`, Imperial Gold `#D4AF63`, Ancient Bronze `#9C7448`, and Parchment `#DDD0B6`. Reserve gold accents for priority actions or progress. Use a Roman-inspired serif for headings and a legible sans serif for UI. A civilian-to-legend visual arc can progress from worn leather and plain iron to ornate equipment, divine markings, and weapon effects. Modular visible armor, weapons, and accessories communicate the build. Use shared rigs and material or mesh variations where licensed assets support them.

The desktop dashboard can combine navigation, 3D character summary, map, and contextual panels. Mobile presents the same gameplay using compact navigation, tap-friendly actions, stacked detail, and explicit item comparison. The map can use layered animated 2D art with zoom and pan, region states, markers, and touch support. Inventory needs filters, item comparison, and a reliable preview of gear and stat changes. The passive tree needs zoom, search, route planning, and an explicit respec preview. Preserve status and type cues with icons and shapes alongside color.

Combat defaults to a readable side view. Use brief close-ups for crits, major skills, boss transitions, or finishing beats, then return to the decision framing. Weapon families have distinctive timing and silhouettes. The animation pipeline coordinates anticipation, strike, contact, recovery, and return to stance. Hit pause, impact particles, sound, hit reaction, trails, status icons, and damage numbers convey outcomes. Fire, frost, lightning, poison, and divine effects each get a recognizable visual language. Reduced motion, camera intensity, separate audio controls, quality settings, and lower-density effects keep a mobile or motion-sensitive player informed. Regional ambience, Roman-inspired percussion, material-specific impacts, and distinct skill cues reinforce feedback.

## 9. Release scope

| Stage | Working scope |
| --- | --- |
| Combat Lab | One arena, one shared humanoid rig, one training guard, two armor sets, sword and shield plus spear, seven base attributes, Physical damage and Bleed, Close/Reach/Far, 2 AP, Balanced AI, manual and automatic fights, combat events and replay, side camera and critical zoom. Optional local settings or save. Static build without online services. |
| Gameplay Vertical Slice | Local build with two regions, level cap 10, six normal enemies, two elites, one interactive boss, three weapon families, 15–20 item bases, 20–30 modifiers, 15–20 passives, three uniques, and four Forge actions through +5. Its success test is improving a build enough to defeat an opponent that previously won. |
| Online Foundation | Invited accounts, fresh server characters, authoritative combat and loot, inventory, training, and an economic ledger. Local saves have no migration into the online economy. |
| Closed online alpha | The slice with buyout-only trading, lightweight item filters, asynchronous Arena, rating and brackets, reports, leaderboard, and operations for a small friends cohort. Auction bidding, full endgame, signature-system rollout, and cosmetic sales follow later. |

## 10. Prototype validation register

Values are starting points for tests. Record the fixture or device, sample size, observed result, and any revision against each ID.

| ID | Open parameter or starting point | Validation |
| --- | --- | --- |
| V-01 | 2 AP, Close/Reach/Far, stamina costs and recovery, skill and turn cadence | Lab. Compare manual and automatic completion, action variety, stalemates, and clarity on desktop and mobile. v0.3 seeds include 8 stamina for basic attack, 22 for heavy, 12 for guard, 4 for a move, 15 recovered by Recover and a 30-round limit. Test a draw in PvP and a loss in timed-out PvE boss battles. |
| V-02 | Attribute weights, Faith label, hit rates, armor, resist, crit, bleed, rounding, and stacking | Lab and slice. v0.3 seeds hit chance at `0.90 + 0.35 × (accuracy − evasion) / (accuracy + evasion)` clamped to 60–98%. Define the zero-denominator case. Armor reduction is `effectiveArmor / (effectiveArmor + K)` with K = 300 as an example. Seed 150% crit multiplier, 30% guard mitigation, and Bleed at 20% per round for three rounds, up to three stacks. Verify corner cases and cross-runtime parity. |
| V-03 | Early XP, training curves and caps, respec, and power steps. v0.2 seeded discussion with 3 attribute points and 1 passive point per level. | Slice. Measure time to first meaningful upgrade and whether gold and free points both matter. |
| V-04 | Affix caps, tier weights, item levels, crafting costs, upgrade chance and possible upgrade-only failure relief, gear bounds | Slice. Simulate supply and resource consumption. Verify failed upgrades consume costs and retain item and rank. |
| V-05 | Global/target/exclusive drop rates, encounter cadence, boss attempts and gold vs durability defeat cost | Slice. Hydra's illustrative rates were 25% Venom, 3% Lernaean Fang, 2% Echo, 1% Heart. Defeat seeds were 2% normal, 3% elite, 5% boss/Dungeon and 8% Realm durability. Compare 5–8 s normal, 10–15 s elite, and 45–180 s interactive boss cadence before setting any pacing floors. |
| V-06 | Suggested market seeds of 0.5% listing fee and 3% sales tax, 30 active listings, 12/24/48-hour durations, and a possible 2-minute auction extension | Online and after alpha. Simulate buying and listing, test willingness to trade, and verify sinks, rounding, and liquidity. |
| V-07 | 1,000 initial MMR, 10 placements, Elo-like weights, bracket populations and league thresholds | Alpha. Test sparse cohorts, opponent variety, rating changes, and reward caps. v0.5 used `E = 1 / (1 + 10^((R_opponent − R_player) / 400))`, then `R_new = R_player + K × (score − E)`. Draft brackets were 1–9 unranked, then 10–19, 20–29, 30–39, 40–49, and 50. A level-10 alpha only exercises the first ranked bracket. |
| V-08 | Frame time, loading, memory, asset budgets, animation contact, clarity, and comfort | Lab. Capture named desktop and mobile runs with two fighters, effects, and repeated swaps. See [Architecture](../ARCHITECTURE.md#performance-and-asset-budgets). |
| V-09 | Relative milestones, small cohort, hosting cost, and content caps | Reforecast at each milestone. See the [Roadmap](../ROADMAP.md). |
| V-10 | Divine, Echo, and relic compatibility, trigger order, evolution portability, map modifiers, and cosmetic readability | Later. Test representative interactions and trade states before committing content. |

## 11. Revision reconciliations

| Earlier proposal | v1.0 disposition |
| --- | --- |
| v0.1 left rendering undecided | Start with Three.js + React Three Fiber following v0.7–v0.8. Keep a renderer-independent engine and a Babylon.js fallback experiment. |
| v0.1 and v0.2 used different rarity terms and modifier counts | Carry v0.2 naming as the working taxonomy. Keep counts and any Mythic/Unique distinction testable. |
| v0.2 considered Charisma and v0.3 proposed Faith | Use Faith as the working label. The label and attribute effects remain open for validation. |
| v0.2 left unattended farming ambiguous and discussed limited tradeability | v0.3 requires explicit initiation per fight and tradeability for all gameplay items and materials. Account-bound paid cosmetics are an entitlement outside that gameplay economy. |
| Early upgrade options included destruction or other penalties | v0.3 allows only gold and material loss. Earlier +10 aspirations apply to later progression, while the slice ends at +5. Any protection for upgrade attempts is distinct from forbidden boss-drop guarantees. |
| v0.3 proposed three weapon families, three damage types, three ailments and a boss for its combat prototype. v0.6 proposed three armor sets and three elemental VFX sets for its visual prototype. | v0.8 narrows the Lab to two weapon families, two armor sets, a training guard, Physical damage and Bleed. The third weapon family and an interactive boss return in the slice. Dual Daggers and Minotaur are earlier candidates and the final slice choices remain open. |
| Earlier world proposals gave guaranteed boss materials a path to exclusive equipment | v0.5 removes deterministic acquisition of boss-exclusive drops. Ordinary completion rewards can remain guaranteed. |
| v0.4 prototype used level 15 and three regions, with 12 normal enemies, six elites, three regional bosses and two Dungeons | v0.8 reduces this to level 10, two regions, six normal enemies, two elites and one interactive boss. Fixed multi-encounter Dungeons follow later. The level 50 full-game baseline and example expansion path to 100 are longer-term proposals. |
| Early launch concept bundled economy and broad gameplay systems from the start | v0.8 makes Combat Lab offline/local first, then proves the progression loop, then adds online services. The closed alpha ships buyout and async PvP. Auctions remain a confirmed full-game feature. |
| v0.7 described a full target monorepo | v0.8 starts with only the web app and the Lab's shared packages. Add backend, database, workers, and supporting packages as their milestones require them. |
| v0.5 included an NPC shop in its prototype and basic friends/chat in its online MVP | Treat both as working proposals. v0.8's first playable and alpha gates concentrate on combat, progression, buyout and async PvP. A full NPC shop and general social UI sit outside those gates. |
| v0.7 included an early private-alpha estimate of $10–40/month | Use the v0.8 closed online alpha planning range of $15–50/month. Actual spend depends on measured use and service selection. |
| Early Arena proposals covered interactive champion fights | Reserve interactive championship encounters for PvE unless revisited. Player-versus-player Arena resolves asynchronously using AI-controlled loadouts. |
| v0.3 proposed attacker selection of PvP opponents | v0.5 assigns ranked opponents through matchmaking. Direct friend challenges fit unranked play. |
| v0.3 targets a 50–100-node passive tree and v0.6 illustrates roughly 72 nodes | Keep the confirmed full-tree size band and use 15–20 nodes in the slice. The 72-node illustration is a working full-tree composition. |
