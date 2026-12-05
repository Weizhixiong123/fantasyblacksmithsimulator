---
title: "Fantasy Blacksmith Simulator crafting guide"
seoTitle: "Fantasy Blacksmith Simulator Crafting Guide: All Stations, Items & Mini-games"
breadcrumbLabel: "Crafting"
description: "Every production station in Fantasy Blacksmith Simulator: Weapons, Armor, Bow and Jewelry, all 12 craftable items with base values, how crafting mini-games work, and why failing costs nothing."
indexTitle: "Crafting: stations and items"
indexSummary: "The four production stations, all 12 items with base values, and how the crafting mini-games work."
order: 3
shortVersion: "there are four production stations: Weapons, Armor, Bow and Jewelry. Each has three tiers, so 12 items in total. You smelt ore into ingots, then make each item through a chain of short mini-games. Failing a mini-game doesn't cost you materials."
extraAnswer: "Craft one item at every station to unlock I Can Make Anything. To get Violence, But Handmade and Safety First-ish, make all three weapon tiers and all three armor tiers."
reviewNote: "Station and item data come from the community wiki gamecodex.pro (game version 1.0.1, checked 5 December 2026). The developer's comments on failure penalties are from Inven Global's coverage. Item values may change with patches."
nextReads:
  - title: "Ores and materials"
    href: "/materials/"
  - title: "Enchanting guide"
    href: "/enchanting/"
  - title: "Forge level and helpers"
    href: "/forge-level-and-helpers/"
---

<h2 id="loop">How crafting works</h2>

Every item follows the same chain:

1. **Smelt.** Load ore and coal into the smelter, then pour the molten metal into ingots. Your first smelter costs **75 gold**. A basic smelt uses five Iron Ore.
2. **Forge.** Heat the metal and hammer it on the anvil. Hammering is a timing mini-game.
3. **Finish.** Depending on the item: cool the blank, grind it, cut, bend or form it, wind the grip, string a bow, inlay or engrave.
4. **Assemble.** Put the parts together at the station.
5. **Optional: enchant or set gems.** See the [enchanting guide](/enchanting/).
6. **Sell.** Put the item on display in your shop.

**Failing costs nothing.** CozyPlay told Inven Global there are "no penalties for failed crafting attempts, such as losing materials", so you can take your time and retry.

<h2 id="stations">The four production stations</h2>

Each station unlocks its own quality track (Rare, Epic, Legendary). See [item quality](/forge-level-and-helpers/#quality). In-game they're called the **Weaponsmith**, **Armorsmith** and **Bower**, plus a jewelry station, and each one levels up separately (for example "Weaponsmith Lvl. 1"). Your first Weaponsmith costs **100 gold**.

<h3 id="weapons">Weaponsmith (weapons)</h3>

<figure class="shot">
  <img src="/images/fbs-weaponsmith-station.webp" width="1280" height="720" loading="lazy" decoding="async" alt="The Weaponsmith station at level 1 with the Knight Longsword recipe showing 5 of 5 ingots and crossguards">
  <figcaption>Weaponsmith Lvl. 1 with the Knight Longsword recipe. Both ingredients are at 5/5 and ready to craft.</figcaption>
</figure>

| Tier | Item | Base value |
|---|---|---|
| 1 | Knight Longsword | 21g |
| 2 | Dwarf Battleaxe | 43g |
| 3 | Elven Claymore | 80g |

Knight Longsword recipe: **5 Steel Ingots + 5 Oathbound Crossguards**. The official screenshot above shows the same 5/5 + 5/5 recipe.

<h3 id="armor">Armorsmith (armor)</h3>

| Tier | Item | Base value |
|---|---|---|
| 1 | Iron Shield | 23g |
| 2 | Celestial Helm | 50g |
| 3 | Dragonshell Armor | 88g |

<h3 id="bows">Bower (bows)</h3>

| Tier | Item | Base value |
|---|---|---|
| 1 | Elven Longbow | 28g |
| 2 | Thunder Crossbow | 60g |
| 3 | Dwarf Musket | 98g |

<h3 id="jewelry">Jewelry station</h3>

| Tier | Item | Base value |
|---|---|---|
| 1 | Sigil Ring | 33g |
| 2 | Serpent Bracelet | 70g |
| 3 | Star Circlet | 105g |

Base values are before quality and enchantment bonuses. Jewelry has the highest base value at each tier, and the Bow Station is next.

<h2 id="minigames">Crafting mini-games</h2>

<figure class="shot">
  <img src="/images/fbs-cutting-minigame.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Cutting a shield shape out of a metal sheet along a dashed line">
  <figcaption>The cutting mini-game at the Armorsmith: move the mouse along the dashed outline.</figcaption>
</figure>

The game has a set of short mini-games. Each station uses a different mix of them:

| Stage | Mini-games |
|---|---|
| Gathering and smelting | Collecting resources, pouring liquid metal, drawing water from the well |
| Forging | Hammer strikes, cooling the blank, grindstone |
| Weapons and armor | Base cutting, bending, forming, screw mounting, assembly |
| Bows | Winding, drawing the bowstring |
| Jewelry | Jewelry grinding, mounting, inlay, engraving |
| Magic | Enchantment |

In co-op, one player can work the bellows and smelt while another does the next mini-game. Doing a shared action together unlocks *Friendship Is Free Labor*. See [co-op](/co-op/).

<h2 id="forging-problems">Forging problems</h2>

<h3 id="forge-wont-take-ingots">Forge won't take ingots</h3>

The fix from the Steam discussions: you only need **the ingots and the hilt (crossguard) in your inventory**, then **add coal and water to the forge**. You don't place the ingots on the bench by hand. Check the station's recipe panel too. Each ingredient shows a count such as 5/5, and everything needs to be complete.

<h3 id="hammer-not-hitting">Forging not working: hammer strikes fail</h3>

Some players' strikes fail even when they hit the center. One player suspects the mouse position isn't matching the on-screen marker. Things to try:

- **Update to 1.0.2+** and turn on **V-Sync** or an FPS limit. High, uncapped FPS caused several input issues at launch. See [fixes](/fixes/#stutter).
- Turn off mouse acceleration and close overlays that capture the mouse.
- Click **left mouse button** when the moving marker lines up with the circle.

<h3 id="armorsmith-cutters">Armorsmith cutters don't work</h3>

The cutting step at the Armorsmith needs a specific motion: **click once to pick up the cutters, then move the mouse in the direction they're facing** along the dashed line. The player who reported the bug got it working this way. On Linux, mouse capture is less precise. Running the game through gamescope with the mouse locked helped.

<h2 id="tips">Crafting tips</h2>

- **Start with jewelry when you can.** On base value per tier, jewelry earns the most.
- **Damaged station?** A basic **Wrench (100g)** repairs it.
- **Hammer not registering hits?** It's a known launch bug. See the [FAQ](/faq/#forging).
- **Can't find a table after an upgrade?** Some stations come as a workshop module you buy separately. See [weaving a level 1 enchantment](/enchanting/#weave-level-1).
