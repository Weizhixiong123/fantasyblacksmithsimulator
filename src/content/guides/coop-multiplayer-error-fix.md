---
title: "Fix MP deactivated and co-op join errors"
seoTitle: "Fantasy Blacksmith Simulator Co-op Error Fix: MP Deactivated & Can't Join"
breadcrumbLabel: "Co-op error fix"
description: "How to fix Fantasy Blacksmith Simulator multiplayer errors: Steam application not running MP deactivated, friends unable to join public lobbies, version mismatches, and public thieves."
indexTitle: "MP deactivated & co-op fixes"
indexSummary: "Fix Steam application not running MP deactivated, friends unable to join, version mismatches, and public lobby thieves."
order: 14
shortVersion: "for 'Steam application not running. MP deactivated', fully close Steam from the system tray, reopen it, and launch from your library. If friends can't join a public lobby, host a private or friends-only session and invite through Shift+Tab."
reviewNote: "Based on developer replies and player reports in the Steam discussions (3–5 December 2026) for Fantasy Blacksmith Simulator (up to 4 players on Steam for Windows)."
nextReads:
  - title: "Co-op guide"
    href: "/co-op/"
  - title: "Fixes and troubleshooting"
    href: "/fixes/"
  - title: "Shop, workers and tips"
    href: "/shop-and-workers/"
---

<figure class="shot">
  <img src="/images/fbs-coop-forest-chopping.webp" width="1280" height="720" loading="lazy" decoding="async" alt="Two co-op players with name tags chopping a tree together in the forest">
  <figcaption>Online co-op supports up to four Steam players on Windows, invited via a private session.</figcaption>
</figure>

<h2 id="mp-deactivated">Fix "Steam application not running. MP deactivated"</h2>

Even when Steam looks open, the game occasionally fails to bind to the Steam client and disables multiplayer:

1. **Close Steam completely from the system tray** (right-click the Steam icon near the clock → Exit), not just by clicking the window X.
2. **Reopen Steam and set Friends to Online.** Invites fail silently if host or guest is Invisible or Offline.
3. **Launch from your Steam Library Play button** instead of a desktop shortcut or `.exe`. If the game crashes on startup instead, see the [IL2CPP crash fix guide](/il2cpp-crash-fix/).

<h2 id="cant-join">Friend can't join your session</h2>

1. **Switch to a private or friends-only session.** Public lobbies frequently reject joins; the developer recommends hosting a **private session** and inviting friends via Steam Overlay (**Shift+Tab** → right-click friend → *Invite to game*). There are **no lobby or join codes**.
2. **Match Steam patch builds across all players.** Patches `1.0.1` and `1.0.2` landed during launch week, and demo/playtest builds cannot join the full release. Restart Steam so everyone pulls the latest update; there is no console or non-Steam crossplay.
3. **Allow the game through Windows Firewall and pause VPNs.** Allow **Fantasy Blacksmith Simulator** on both Private and Public networks in Windows Defender Firewall, and pause VPN software if joins time out.
4. **Reset a black screen or frozen station cleanly.** If a guest loads into a black screen or unresponsive station, have the host step away from any active mini-game, save at the shop, restart the lobby, and re-invite.
5. **Keep trainers and memory editors disabled.** Third-party modifiers cause immediate inventory desync in multiplayer sessions.

<h2 id="thieves-and-saves">Public lobby thieves and host saves</h2>

Every time you start the game, **the session privacy setting resets to public** and does not remember your last choice. A player in a public session reported a stranger walking in and stealing gold from their shop—set it to private or friends-only every launch (see [thieves](/shop-and-workers/#thief)).

Workshop progress, unlocked stations, and [dwarf assistants](/dwarf-assistants-not-working-fix/) are stored on the **host's local save**. Back up the host save manually before troubleshooting persistent connection crashes.
