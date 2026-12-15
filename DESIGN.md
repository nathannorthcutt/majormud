# MajorMUD 3D — Project Design

## Vision

A 3D browser-based MMORPG inspired by MajorMUD's "Realm of Legends." We take the
game's rich data (classes, alignment, quests, items, monsters, gang houses, modules)
as a starting point but build our own world fed by that content. The game runs
entirely in the browser with a TypeScript backend.

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Frontend framework** | TanStack Start (React) | SSR, routing, server functions, type-safe |
| **3D rendering** | Babylon.js | Mature engine, built-in physics, GUI, networking primitives |
| **Backend** | TanStack Start server functions + Node.js | Full-stack TypeScript, no separate API server |
| **Database** | PostgreSQL (or SQLite for dev) | Relational game state, player data, world persistence |
| **Real-time** | WebSocket (via TanStack Start or standalone) | Player movement, combat, chat |
| **State management** | TanStack Query + Zustand | Server state caching + client-side game state |
| **Build** | Vite (via TanStack Start) | Fast HMR, TypeScript native |
| **Styling/UI** | Tailwind CSS + Babylon.js GUI (for in-world HUD) | Web UI + 3D overlay |

---

## Project Structure

```
majormud/
├── DESIGN.md                    # This file
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
│
├── app/                         # TanStack Start application
│   ├── routes/                  # File-based routing
│   │   ├── __root.tsx           # Root layout (loads Babylon canvas)
│   │   ├── _index.tsx           # Landing / character selection
│   │   ├── login.tsx            # Auth page
│   │   ├── game/
│   │   │   ├── $worldId.tsx     # Main game route (loads 3D world)
│   │   │   └── layout.tsx       # Game layout (HUD, chat, inventory)
│   │   └── api/
│   │       ├── auth.ts          # Auth server functions
│   │       ├── world.ts         # World state server functions
│   │       ├── player.ts        # Player actions server functions
│   │       └── combat.ts        # Combat resolution server functions
│   │
│   ├── components/              # React UI components
│   │   ├── hud/                 # In-game HUD overlays
│   │   │   ├── HealthBar.tsx
│   │   │   ├── ManaBar.tsx
│   │   │   ├── Minimap.tsx
│   │   │   ├── ChatBox.tsx
│   │   │   ├── Actionbar.tsx
│   │   │   └── TargetFrame.tsx
│   │   ├── panels/              # Slide-out panels
│   │   │   ├── Inventory.tsx
│   │   │   ├── CharacterSheet.tsx
│   │   │   ├── QuestLog.tsx
│   │   │   ├── SpellBook.tsx
│   │   │   └── GuildPanel.tsx
│   │   └── shared/              # Reusable UI pieces
│   │       ├── Button.tsx
│   │       ├── Tooltip.tsx
│   │       └── ItemGrid.tsx
│   │
│   ├── hooks/                   # React hooks
│   │   ├── useGameEngine.ts     # Babylon.js engine lifecycle
│   │   ├── usePlayerState.ts    # Player state sync
│   │   ├── useWorldState.ts     # World entity sync
│   │   └── useCombat.ts         # Combat actions
│   │
│   └── lib/                     # Client-side utilities
│       ├── ws-client.ts         # WebSocket client
│       └── input-manager.ts     # Keyboard/mouse input handling
│
├── engine/                      # Babylon.js game engine (framework-agnostic)
│   ├── core/
│   │   ├── GameEngine.ts        # Main engine class (scene, systems, loop)
│   │   ├── SceneManager.ts      # Scene loading/unloading, zones
│   │   ├── EntitySystem.ts      # ECS-like entity management
│   │   ├── InputSystem.ts       # Input abstraction
│   │   └── TimeSystem.ts        # Game clock, tick management
│   │
│   ├── entities/                # Entity types and components
│   │   ├── Entity.ts            # Base entity (id, position, rotation)
│   │   ├── Player.ts            # Player entity (stats, inventory, abilities)
│   │   ├── Monster.ts           # Monster entity (AI, loot table, spawns)
│   │   ├── NPC.ts               # NPC entity (dialogue, quests, shop)
│   │   ├── Item.ts              # Dropped/world item entity
│   │   └── components/          # Entity components
│   │       ├── Transform.ts     # Position, rotation, scale
│   │       ├── Mesh.ts          # Babylon mesh reference
│   │       ├── Health.ts        # HP, regen, death
│   │       ├── Mana.ts          # Mana pool, regen
│   │       ├── Combat.ts        # Attack, damage, armor
│   │       ├── Inventory.ts     # Item slots, equipment
│   │       ├── Abilities.ts     # Class abilities, cooldowns
│   │       └── Alignment.ts     # Alignment state, karma
│   │
│   ├── world/                   # World management
│   │   ├── WorldMap.ts          # Zone/region definitions
│   │   ├── Room.ts              # Room/area instance
│   │   ├── SpawnManager.ts      # Monster/NPC spawning logic
│   │   ├── LootManager.ts       # Loot generation
│   │   └── WeatherSystem.ts     # Environmental effects
│   │
│   ├── systems/                 # Game systems (update loops)
│   │   ├── CombatSystem.ts      # Combat resolution, damage calc
│   │   ├── MovementSystem.ts    # Player/NPC movement, pathfinding
│   │   ├── AbilitySystem.ts     # Ability execution, effects
│   │   ├── QuestSystem.ts       # Quest state, triggers, rewards
│   │   ├── AlignmentSystem.ts   # Alignment changes, NPC reactions
│   │   ├── ShopSystem.ts        # Buy/sell, vendor inventory
│   │   ├── GangHouseSystem.ts   # House ownership, taxes, guards
│   │   └── ChatSystem.ts        # Chat channels, messages
│   │
│   ├── rendering/               # Babylon.js rendering helpers
│   │   ├── MeshFactory.ts       # Create/load meshes for entities
│   │   ├── AnimationController.ts # Entity animations
│   │   ├── CameraController.ts  # Camera modes (3rd person, combat)
│   │   ├── LightingManager.ts   # Scene lighting, day/night
│   │   ├── ParticleEffects.ts   # Combat VFX, spells
│   │   └── PostProcessing.ts    # Bloom, DOF, etc.
│   │
│   ├── network/                 # Client-side networking
│   │   ├── NetworkManager.ts    # WebSocket connection, reconnection
│   │   ├── MessageHandler.ts    # Incoming message dispatch
│   │   ├── StateSync.ts         # Entity state interpolation
│   │   └── PredictionManager.ts # Client-side prediction
│   │
│   └── utils/
│       ├── math.ts              # Vector, distance, angle helpers
│       ├── rng.ts               # Seeded random number generator
│       └── events.ts            # Typed event emitter
│
├── server/                      # Backend (TanStack Start server functions)
│   ├── db/
│   │   ├── schema.ts            # Database schema (Drizzle or Prisma)
│   │   ├── migrations/          # Schema migrations
│   │   └── seed.ts              # Initial data seeding
│   │
│   ├── services/                # Business logic
│   │   ├── AuthService.ts       # Authentication, sessions
│   │   ├── PlayerService.ts     # Player CRUD, leveling
│   │   ├── WorldService.ts      # Zone loading, entity management
│   │   ├── CombatService.ts     # Server-authoritative combat
│   │   ├── QuestService.ts      # Quest progression, rewards
│   │   ├── InventoryService.ts  # Item management, trading
│   │   ├── ShopService.ts       # Vendor transactions
│   │   ├── ChatService.ts       # Chat relay, persistence
│   │   └── GangHouseService.ts  # House ownership, taxes
│   │
│   ├── websocket/               # Real-time server
│   │   ├── WsServer.ts          # WebSocket server setup
│   │   ├── WsHandler.ts         # Message routing
│   │   ├── RoomManager.ts       # Player room/zone management
│   │   └── BroadcastManager.ts  # State broadcast to players
│   │
│   └── data/                    # Game data (from MDB + wiki)
│       ├── classes.ts           # Class definitions (Warrior, Mage, etc.)
│       ├── races.ts             # Race definitions
│       ├── alignment.ts         # Alignment tiers and effects
│       ├── items.ts             # Item database
│       ├── monsters.ts          # Monster definitions
│       ├── spells.ts            # Spell definitions
│       ├── quests.ts            # Quest definitions
│       ├── zones.ts             # Zone/region definitions
│       ├── shops.ts             # Vendor inventories
│       └── gang-houses.ts       # Gang house definitions
│
├── shared/                      # Shared types (client + server)
│   ├── types/
│   │   ├── game.ts              # Core game types (Entity, Player, Monster)
│   │   ├── combat.ts            # Combat types (Damage, Attack, etc.)
│   │   ├── items.ts             # Item types (Weapon, Armor, Potion)
│   │   ├── quests.ts            # Quest types (Quest, Objective, Reward)
│   │   ├── alignment.ts         # Alignment types
│   │   ├── classes.ts           # Class types
│   │   └── network.ts           # WebSocket message types
│   │
│   ├── constants/
│   │   ├── game.ts              # Game constants (max level, exp curves)
│   │   ├── combat.ts            # Combat constants (base damage, crit rates)
│   │   └── zones.ts             # Zone constants
│   │
│   └── utils/
│       ├── validation.ts        # Input validation
│       └── formulas.ts          # Shared game formulas (exp, damage, etc.)
│
├── tools/                       # Development tools
│   ├── mdb-importer.ts          # Import data from MajorMUD MDB
│   ├── wiki-scraper.ts          # Scrape wiki.mud.fyi content
│   └── asset-pipeline.ts        # 3D model/texture processing
│
├── assets/                      # Game assets
│   ├── models/                  # 3D models (glTF/GLB)
│   │   ├── characters/          # Player/NPC models
│   │   ├── monsters/            # Monster models
│   │   ├── items/               # Item models
│   │   └── environment/         # Terrain, buildings, props
│   ├── textures/                # Texture files
│   ├── audio/                   # Sound effects, music
│   └── animations/              # Animation clips
│
└── tests/                       # Test suites
    ├── unit/                    # Unit tests
    ├── integration/             # Integration tests
    └── e2e/                     # End-to-end tests
```

---

## Game Domain Model

### Core Entities

```
Player
├── id, name, account
├── class (Warrior, Mage, Cleric, Thief, etc.)
├── race (Human, Elf, Dwarf, etc.)
├── alignment (Good, Neutral, Evil + sub-tiers)
├── level, experience, mana
├── stats (STR, INT, WIS, DEX, CON)
├── combat (accuracy, damage, armor class)
├── abilities (class-specific: Smash, Stealth, Meditate, etc.)
├── inventory (equipment slots, bag)
├── quests (active, completed, flags)
├── position (zone, room, x, y, z)
└── guild/gang house ownership

Monster
├── id, name, type
├── level, hp, mana
├── stats, combat abilities
├── loot table
├── spawn (zone, room, respawn timer)
├── ai (aggressive, passive, patrol)
└── alignment reaction

NPC
├── id, name, role (merchant, quest-giver, guard)
├── dialogue tree
├── shop inventory (if merchant)
├── quest offerings (if quest-giver)
└── position, schedule

Item
├── id, name, type (weapon, armor, potion, quest)
├── slot (head, chest, weapon, etc.)
├── stats (damage, armor, bonuses)
├── requirements (level, class, alignment)
├── value (buy/sell price)
├── rarity, stackable
└── enchantments

Quest
├── id, name, description
├── type (alignment, ability, item, class-specific)
├── requirements (level, class, alignment, quest flags)
├── objectives (kill X, find Y, talk to Z)
├── rewards (exp, items, abilities, alignment change)
└── prerequisites (other quests)
```

### Alignment System

```
Good:
  ├── Lawful (attacking gives 3x evil points)
  ├── Saint (rare, highest good)
  └── Good (noteworthy reputation)

Neutral:
  └── Neutral (average citizen)

Evil:
  ├── Seedy (dregs of society)
  ├── Outlaw (guards attack on sight, spare life)
  ├── Criminal (guards slay on sight)
  ├── Villain (gods may intervene)
  └── Fiend (utmost evil)
```

### Class System (from MajorMUD)

| Class | HP/Level | Magic | Combat | Weapons | Armor | Abilities |
|-------|----------|-------|--------|---------|-------|-----------|
| Warrior | 6-10 | None | 4 | All | Plate | Smash |
| Witchunter | 6-10 | None | 5 | All | Scale | Smash, Magic Resist, No Magic Items |
| Paladin | 5-9 | Priest-1 | 4 | All | Plate | Smash |
| Cleric | 4-8 | Priest-2 | 3 | Blunt | Plate | Smash |
| Priest | 3-6 | Priest-3 | 1 | Blunt | Robe | Missionary |
| Missionary | 4-7 | Priest-2 | 2 | 1H | Leather | Stealth, Thievery, Traps, Lockpicking |
| Ninja | 4-8 | None | 3 | All | Ninja | Stealth, Dodge, Crits, Tracking |
| Thief | 4-7 | None | 2 | 1H | Leather | Stealth, Thievery, Traps, Lockpicking |
| Bard | 4-7 | Bard | 3 | 1H | Leather | Stealth, Thievery, Traps, Lockpicking |
| Gypsy | 4-7 | Mage-2 | 2 | 1H | Leather | Stealth, Thievery, Traps, Lockpicking |
| Warlock | 4-8 | Mage-2 | 3 | 1H | Chainmail | Mage |
| Mage | 3-6 | Mage-3 | 1 | Limited | Robe | Mage |
| Druid | 4-7 | Druid-3 | 2 | Blunt | Leather | Druid |
| Ranger | 5-9 | Druid-1 | 4 | All | Leather | Stealth, Smash, Tracking |
| Mystic | 4-8 | None | 3 | Limited | Robe | HitMagic, Martial Arts, Dodge, Stealth, Kai Powers |

---

## Architecture Decisions

### 1. Client-Authoritative vs Server-Authoritative

**Decision: Server-Authoritative**

- Server validates all actions (movement, combat, abilities)
- Client sends input, server broadcasts state
- Client-side prediction for smooth movement
- Server reconciliation for combat, loot, quests

### 2. World Structure

**Decision: Zone-based with room instances**

- World divided into zones (Silvermere, Dragon's Teeth, Khazarad, etc.)
- Each zone contains rooms/areas
- Players load into a zone, see entities in their room/area
- Cross-zone transitions via portals/paths

### 3. Real-time Communication

**Decision: WebSocket with room-based broadcasting**

- Each room/area is a "room" in the WebSocket server
- Players receive updates only for entities in their room
- Chat is room-scoped (local) or global
- Combat events broadcast to room

### 4. Data Persistence

**Decision: PostgreSQL with Redis for real-time state**

- PostgreSQL: player data, inventory, quests, world state
- Redis: active player sessions, room state, temporary buffs
- Periodic sync from Redis to PostgreSQL

### 5. 3D Rendering

**Decision: Babylon.js with instanced meshes**

- Load 3D models (glTF/GLB format)
- Instance meshes for repeated entities (monsters, items)
- LOD (Level of Detail) for distant entities
- Frustum culling for performance

---

## Development Phases

### Phase 1: Foundation (Weeks 1-2)
- [ ] Set up TanStack Start project
- [ ] Set up Babylon.js integration
- [ ] Basic scene with camera and lighting
- [ ] Player movement (WASD + mouse)
- [ ] Basic UI (health bar, chat)

### Phase 2: Core Systems (Weeks 3-4)
- [ ] Entity system (players, monsters, NPCs)
- [ ] Combat system (attack, damage, death)
- [ ] Inventory system (items, equipment)
- [ ] Basic NPC interaction (dialogue, shop)

### Phase 3: World & Data (Weeks 5-6)
- [ ] Import MajorMUD data (classes, items, monsters)
- [ ] Zone/room system
- [ ] Monster spawning and AI
- [ ] Quest system (basic)

### Phase 4: Multiplayer (Weeks 7-8)
- [ ] WebSocket server
- [ ] Real-time player sync
- [ ] Chat system
- [ ] Party system

### Phase 5: Content & Polish (Weeks 9-10)
- [ ] Alignment system
- [ ] Gang houses
- [ ] Advanced abilities
- [ ] Sound and effects

### Phase 6: Launch Prep (Weeks 11-12)
- [ ] Performance optimization
- [ ] Bug fixes
- [ ] Documentation
- [ ] Deployment

---

## Data Sources

### MajorMUD MDB (data-v1.11p.mdb)
- Character data
- Item definitions
- Monster statistics
- Quest data
- Zone information

### Wiki (wiki.mud.fyi)
- Class descriptions and abilities
- Alignment system details
- Quest walkthroughs
- Gang house information
- Module descriptions
- Game mechanics

### Original Game
- We'll create our own content inspired by MajorMUD
- New zones, quests, items, monsters
- Our own alignment and class balance

---

## Key Formulas (from MajorMUD)

### Mana Calculation
```
Mana = 6 + 2 * (Magic * Level)
Example: Druid-3 at Level 10 = 6 + 2 * (3 * 10) = 66 mana
```

### Experience
- Class-based exp multipliers (Warrior 100%, Ranger 250%, etc.)
- Level-based exp requirements

### Combat
- Combat rating (1-5) affects accuracy and attack speed
- Weapon type affects damage
- Armor type affects defense

---

## Next Steps

1. **Set up the project** — Initialize TanStack Start with Babylon.js
2. **Import data** — Parse the MDB file and scrape wiki content
3. **Build the core engine** — Entity system, movement, basic combat
4. **Create the first zone** — Silvermere (starting area)
5. **Add multiplayer** — WebSocket server, real-time sync

---

## Notes

- The MDB file is 12MB and contains the original MajorMUD data
- We'll use this as a reference but create our own balanced content
- The wiki has detailed class/quest information we can use for inspiration
- Focus on getting the core loop working: explore → fight → loot → level up
- Multiplayer can be added incrementally (start single-player, add sync later)