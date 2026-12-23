<p align="center"><img src="logo.svg" alt="NoPop — Ad-Free Games" width="520"></p>

<h1 align="center">NoPop</h1>

<p align="center"><strong>No ads. No popups. Just play.</strong></p>

NoPop is a family of free, ad-free Android games. Every game is built around one simple promise: the game never interrupts you.

## The NoPop promise

- **No ads** — ever. No banners, no video ads, no rewarded ads.
- **No popups** — nothing covers the screen while you play. Scores live in a small corner display.
- **No accounts, no timers, no energy systems** — open the game and play.
- **Fully offline** — every game works without an internet connection.
- **Free** — complete games, not demos.

## Games

| Game | Genre | Content | Version | Repository | Status |
|---|---|---|---|---|---|
| 🎹 Piano Tiles | Rhythm tiles | 70 fast songs, 7 levels, 2x–5x speed ramp, background beats | v3.1 | [piano-tiles-android](https://github.com/minhasar/piano-tiles-android) | ✅ Ready |
| 🏃 Go Run Jr | 3-lane runner | 8 levels + Endless | v2.1 | [go-run-jr-android](https://github.com/minhasar/go-run-jr-android) | ✅ Ready |
| 💎 Jewel Grove | Match-3 | 30 levels, 5 garden themes | v1.1 | [jewel-grove-android](https://github.com/minhasar/jewel-grove-android) | ✅ Ready |
| 🧱 Brick Bash | Brick breaker | 24 levels, 6 power-ups | v1.0 | [brick-bash-android](https://github.com/minhasar/brick-bash-android) | ✅ Ready |
| 🐍 Snake Safari | Snake | 15 levels + Endless | v1.0 | [snake-safari-android](https://github.com/minhasar/snake-safari-android) | ✅ Ready |
| ➡️ Arrow Escape | Arrow puzzle | 30 levels | v1.0 | [arrow-escape-android](https://github.com/minhasar/arrow-escape-android) | ✅ Ready |
| 🀄 Tile Trio | Triple tile match | 30 levels | v1.0 | [tile-trio-android](https://github.com/minhasar/tile-trio-android) | ✅ Ready |
| 🫧 Bubble Reef | Bubble shooter | 30 reef levels | v1.0 | [bubble-reef-android](https://github.com/minhasar/bubble-reef-android) | ✅ Ready |
| 🔤 Word Wander | Word crossword | 40 travel levels | — | Coming soon | 🔨 Building |
| 🌈 Rainbow Bottles | Water sort puzzle | 40 levels | — | Coming soon | 🔨 Building |
| 🏗️ Sky Stack | Tower timing | 15 levels + Endless | — | Coming soon | 🔨 Building |
| 🍉 Slice Splash | Fruit slice | 15 timed levels + Arcade | — | Coming soon | 🔨 Building |

See [GAMES.md](GAMES.md) for a short description of each game.

## How each game is built

Every NoPop game follows the same recipe, so they feel like one family:

- A single self-contained HTML5 game (canvas/DOM, synthesized sound, no external assets) inside a small native Android WebView wrapper.
- Professional menu, level select with locks and stars, progress saved on the device.
- Touch-first controls, small dimmed corner HUD, and no mid-screen popups during play.
- Original names, art, levels and music. Where a game is inspired by a popular style, it is an original work in that style — never a copy of another game's content.

### Build a game yourself

Each game repository is self-contained:

```bash
git clone https://github.com/minhasar/piano-tiles-android.git
cd piano-tiles-android
./build-apk.sh
```

The build script uses `aapt2`, `javac`, `d8`, `zipalign` and `apksigner` directly — no Gradle needed. See each repository's README for its Android SDK requirements and install steps. APK downloads are published through each repository's GitHub Releases as games are released.

## Naming and structure

One naming rule everywhere, so anything is easy to find:

| Thing | Pattern | Example |
|---|---|---|
| Game title | NoPop + Name | NoPop Jewel Grove |
| Repository | `kebab-name-android` | `jewel-grove-android` |
| Android package | `com.minhas.<name>` | `com.minhas.jewelgrove` |
| APK file | `Name-vX.Y.apk` | `JewelGrove-v1.1.apk` |
| Local folder | `NameAndroid` | `JewelGroveAndroid` |

## Roadmap

- Finish the first 12 games (Word Wander, Rainbow Bottles, Sky Stack, Slice Splash are building now).
- Screenshots and GitHub Release APKs for every game.
- More original games in popular casual genres, always ad-free.
- Google Play Store release under the NoPop name.

## Licence

Copyright © Minhas Abdul Rahman. All rights reserved. The source is published here to view and build for personal use; please ask before reusing, redistributing or publishing derivative works.
