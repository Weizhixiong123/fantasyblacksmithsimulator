---
title: "Fantasy Blacksmith Simulator fixes and troubleshooting"
seoTitle: "Fantasy Blacksmith Simulator Fixes: IL2CPP Error, MP Deactivated, Stutter, Keybinds"
breadcrumbLabel: "Fixes"
description: "How to fix Fantasy Blacksmith Simulator launch and multiplayer errors: Failed to load IL2CPP, Steam application not running MP deactivated, stuttery movement, key rebinding not working, and glow or bowstring issues after a patch."
indexTitle: "Fixes and troubleshooting"
indexSummary: "IL2CPP launch error, MP deactivated, stutter, keybinds not saving, and post-patch glow or bowstring issues."
order: 2
shortVersion: "update the game first. Patch 1.0.1 fixed key rebinding and 1.0.2 added an FPS limit and a V-Sync toggle, which fix stutter. For the IL2CPP error, launch with the Play button in Steam and verify the game files. For MP deactivated, restart Steam."
reviewNote: "Collected from Steam discussion threads, 3–5 December 2026. Fixes marked as developer replies come from accounts with the developer badge. The rest are player fixes and may not work for everyone."
nextReads:
  - title: "Bugs and FAQ"
    href: "/faq/"
  - title: "Co-op guide"
    href: "/co-op/"
  - title: "Shop, workers and tips"
    href: "/shop-and-workers/"
---

<h2 id="update">Update first</h2>

Two patches landed in the first days and fix several common problems:

| Patch | What it fixed | Source |
|---|---|---|
| **1.0.1** | Key rebinding not working | Developer: "Just uploaded fix in 1.0.1 version. Please update" |
| **1.0.2** | Stutter and FPS. Adds an **FPS limit** and **V-Sync on/off** to the settings | Developer: "Added FPS limits and V-Sync enable/disable to settings." |

Steam usually updates automatically. If it hasn't, restart Steam, or right-click the game, open **Properties**, then **Updates**.

<h2 id="il2cpp">"Failed to load IL2CPP" / "Unable to load IL2CPP"</h2>

The game won't start and shows an IL2CPP error. Several players have hit this since launch. There's no developer reply yet. Try these in order:

1. **Launch with the Play button in Steam**, not from a desktop shortcut or the game folder. One player says the game "works fine" when started this way.
2. **Verify the game files.** In Steam, right-click the game, then go to Properties, Installed Files, *Verify integrity of game files*.
3. **Check your antivirus quarantine.** If `GameAssembly.dll` was quarantined, restore it and add the game folder as an exception. Windows Smart App Control can also block it.
4. **Install the latest Microsoft Visual C++ Redistributable** (x64).
5. **Move the game to a path without special characters**, for example no non-English letters in the folder names.
6. **Run Steam as administrator** once, and install pending Windows updates.
7. If none of that works, **reinstall** the game.

For the full symptom lookup and save-loading crash steps, see the [IL2CPP crash fix guide](/il2cpp-crash-fix/).

<h2 id="mp-deactivated">"Steam application not running. MP deactivated"</h2>

Multiplayer gets disabled even though Steam is open. The player who reported it says **fully restarting Steam** clears the error. Close Steam from the system tray, open it again, and launch the game from your library. More multiplayer help is in the [co-op guide](/co-op/#fixes) and [MP deactivated & co-op error fixes](/coop-multiplayer-error-fix/).

<h2 id="stutter">Stuttery movement and FPS</h2>

Movement stutters, especially on high refresh rate monitors. The player who reported it was running at 240 FPS. **Capping the frame rate fixed it**: "works fine for me so far. no more stuttering".

- Update to **1.0.2 or later**, then set an **FPS limit** or turn on **V-Sync** in the game settings.
- If you're still on an older build, cap FPS in your GPU driver (NVIDIA Control Panel or AMD Software) to your monitor's refresh rate.

<h2 id="keybinds">Rebinding keys doesn't work</h2>

Changed controls didn't save at launch. The developer fixed it in **1.0.1**. Update the game, then set your keys again.

<h2 id="after-patch">Glow too bright or bowstring needs two clicks after a patch</h2>

After the FPS patch, some players saw stronger glow effects and had to click twice to draw a bowstring. The developer's fix: "**Enable V-Sync** in game settings to restore behaviour as it was before the patch."

<h2 id="linux">Linux and Steam Deck</h2>

The game only officially supports Windows. On a Linux report, the developer said: "The game wasn't intended for release on Linux - so there may be some bugs." One Linux player had trouble with mouse precision and got better results running it through **gamescope** with the mouse locked. Players on Steam Deck say it "works great".

<h2 id="deluxe">Deluxe Edition link goes to the Steam home page</h2>

Clicking the Deluxe Edition bundle title can redirect to the Steam front page. The developer says the bundle is "available to buy, so it might be a Steam store issue". The player who reported it could still **add the bundle to the cart** from the game's store page. See [price and DLC](/release-date-price-platforms/#price).
