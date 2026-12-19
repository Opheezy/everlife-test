# Handoff from Claude (2026-12-18 → 12-19)

Short summary for the next AI developer. More detail is in the last sections of `HANDOFF.md` / `CONTEXT.md`, and the project guide is `CLAUDE.md`.
**Nothing here is committed to git.** Everything was tested with headless Playwright on stub pages only. The owner is playtesting in the real game.

## How all the new menus work (same pattern everywhere)
Each redesign is one JS file plus one CSS file, loaded at the end of `game.html`:
1. It wraps the menu's global (`window.openX`).
2. The original menu renders first, so every mod or content-pack wrapper still adds its rows.
3. Then a `queueMicrotask` moves those same row elements, with their click handlers, into the new layout.
4. A MutationObserver files rows that get added later.

Two attributes protect the layout:
- `data-evl-keep-list` on `#sList` stops `everlife-menu-dashboard.js` from restyling it.
- `data-hm` on the root keeps Lux's ethnicity scanner out.

Colors come from the `--ah-*` variables on `.ah-vars`, defined in `everlife-assets-home.css`, which follow the era skin.
**Don't edit game rows to change these screens. Change the redesign file.**

## What was added
| Menu | Files | What it does |
|---|---|---|
| Relationships | `unsorted/everlife-relationship-web.js`, `style/everlife-relationship-web.css` | Pan/zoom web of people with lenses: Bonds, Family Tree, Neglect, Legacy. The List button opens the original list. Fixed Lux's Exes row breaking the layout. |
| Assets | `unsorted/everlife-assets-home.js`, `style/everlife-assets-home.css`, `scripts/tools/everlife-home-scene.js` | **Home:** a house picture that changes with where you live (parents / home / luxury / homeless), with assets placed in rooms. **Estate Map:** a city drawn in code, with roads to each owned property. |
| Theme Studio | `theme-studio/home-editor.js`, `studio.js`, `index.html`, `studio.css` | Clickable house preview: pick art per slot, drag/resize rooms. Saved in `themes/eras.json` under `assetsHome` / `assetsHomeRooms`. |
| Activities | `unsorted/everlife-activities-hub.js`, `style/everlife-activities-hub.css`, icons `unsorted/act/hub/*.png` | 2-column category hub with search, "Right now" suggestions, Favorites, and Recent (a sideways scroll row). City tab = districts; its redesign comes **later**. List button = original. |
| School | `unsorted/everlife-school-hub.js`, `style/everlife-school-hub.css` | Student ID card (tap to flip, which opens the old info pop-up), Elementary→Grad School track, a "This year" tip, and rows in 2-column tile groups (Study / Social & Clubs / Future / Health & Trouble) with fading label bars. Drop Out is always last and red. |

Placeholder house art is in `themes/art/placeholder-home-*.png`. `placeholder-home-citymap.png` is no longer used and can be deleted.

## Tests (run from the repo root, need Playwright)
`node unsorted/dev/relationship_web_test.cjs`, `assets_home_test.cjs`, `theme_studio_home_test.cjs`, `activities_hub_test.cjs`, `school_hub_test.cjs` → each ends with `TODO OK`.

## Still open
- **i18n:** none of the new UI text is translated yet. The strings are listed in `HANDOFF.md`.
- **Later:** redesign the Activities City tab.
- **Open ideas:** the luxury house "Lounge" room (proposal: gaming + streaming room). Era-specific art for the Assets house.
- **Lesson learned:** the School row "Special Careers" opens Special Careers. Keep that label; it was renamed once by mistake and reverted.
