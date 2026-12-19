# Everlife Theme Studio

1. Run `START GAME.cmd` in the game folder.
2. Open [Theme Studio](http://127.0.0.1:18910/theme-studio/index.html) in Chrome or Edge.
3. Select an era, then edit its start year, colors, and artwork. The most recent enabled start year at or before the current year determines which skin the game uses. Turn off every era to use the original interface throughout.
4. Use **Follow calendar** and **Preview year** to try the boundaries. Use **Screen** to check smaller displays. The preview uses the game's layout with sample timeline entries.
5. **Save draft** keeps the settings and uploaded images in this browser. **Restore published settings** reloads the values from the project's themes folder into the editor.
6. **Export themes folder** asks for a directory. Choose the project's existing `themes` folder to publish locally, or choose an empty directory to keep a separate copy. Refresh the game after export. To import, select a themes folder containing `eras.json` and its `art` directory.

To put the skin system on GitHub Pages, copy `game.html`, `scripts/core/18-timber-metals-and-activities.js`, `scripts/tools/everlife-era-themes.js`, `style/everlife-era-themes.css`, and the `themes` directory to the same relative locations in the published game. Keep the `theme-studio` directory in the local development copy. The default packs also reference the existing banners in `unsorted/eras`.

## Working with an asset pack

Open Mid-Century and preview 1963 to see the starter pack. Four replaceable PNGs in `themes/art` supply the enamel Age button, shared navigation plaque, walnut control surface, and cream journal. Other eras can use the same slots. **Apply diner starter art** copies the published Mid-Century component assignments into the selected draft.

1. In **Asset pack**, select several PNG or WebP files together. Choose a component, then click a thumbnail to assign it. PNG transparency is preserved. Use **All four navigation buttons** to share one design, or select a named button to override it.
2. **PNG skin** keeps the icon and label. **Full image** also lets you hide either under **Content and typography** when they are already printed on your artwork. **Transparent** exposes the environment. **Original** restores the component's game styling. **Remove original visual styling** clears the old border, glow, color and decoration.
3. Choose **Life Events journal** for the scrollable page. Set a dark text and heading color for light paper. Use insets to leave space for the ornamental edges. Choose **Nine-slice** for a scalable frame and enter its source margins in top, right, bottom, left order. The edge thickness is the rendered size in CSS pixels.
4. **Main Controls Background** places a single image behind the lower HUD. The community, time, navigation, and statistics regions can each have their own surface. The statistic fill artwork follows the game's current percentage.
5. Use **All devices** for shared values. A blank mobile or PC field inherits the shared value. **Pick in preview** selects a component. **Show boundaries** outlines it. **Drag selected artwork** adjusts its X/Y offset. Overlay controls support separate layers, anchors, ordering, and device visibility.
6. The default preview uses sample data. For an actual character, open the game on the same local server in another tab and choose **Preview open game**. The editor captures its rendered screen, including current stats, menu or popup. Capture again to see later changes. The snapshot is read-only and stays out of the draft and export.
7. Save a draft to retain your uploaded library. Export writes the images referenced by the configuration before writing the manifest. To publish these changes, include `scripts/tools/everlife-art-surfaces.js`, `scripts/tools/everlife-stat-bar.js`, and `scripts/core/01-setup-and-stats.js` alongside the runtime files listed above. To update the editor, copy the entire `theme-studio` folder.

## Artwork

| Slot | Suggested starting size | Tips |
| --- | --- | --- |
| Header banner | 1260 × 201 | Keep the center readable behind the existing logo and header controls. |
| Timeline background | 1080 × 1920 | Low contrast works behind the live entries. |
| Timeline frame | 768 × 768 | Use transparent space inside the border. The four slice values identify the outermost pixels reserved for corners and edges on each side. |
| Age button skin | 512 × 512 | Leave a clear center for the existing plus and label. |
| Timeline foreground | 1600 × 400 or smaller individual objects | Use transparency and keep detail near the bottom edge. Check the phone preview for room around the first and last timeline entries. |

Upload PNG or WebP images up to 12 MB and 4096 pixels per side. Digital Revolution includes a sample frame and foreground PNG that can be reused in any theme. Mid-Century and Digital Revolution use simple placeholder banner PNGs. The other three themes use the game's existing artwork.

## Birth intro artwork

Select an era, then open **Birth Intro**. Upload or reuse artwork in any of the four slots. **Clear** restores the built-in image for that slot. Assignments belong to the selected theme.

| Slot | Suggested artwork | How it appears |
| --- | --- | --- |
| Backdrop | 1920 × 1080 or a design with room around the center | Fills the screen behind the moving map. Edges may crop on phones. |
| World map | 2048 × 1024 PNG or WebP | Moves and zooms with the camera. To keep city markers aligned, use a full-world equirectangular map with the equator and prime meridian at the center. A transparent map lets the backdrop show through. |
| Birth announcement paper | 900 × 600 PNG or WebP | Sits behind the name, location, and year. Leave the middle clear so the live text remains readable. |
| Stamp or seal | 256 × 256 transparent PNG or WebP | Replaces the decorative symbol on the birth announcement. |

Use **Screen** for a phone or desktop size, or set a custom width and height for landscape. **Play birth intro** runs the actual animation in the existing preview using a sample character and the preview year. **Follow calendar** uses the theme scheduled for that year. Leave it unchecked to preview the currently selected draft. The preview is live and can be replayed or skipped.

Use **Save draft** to retain the uploads in the browser. **Export themes folder** includes the new art and writes its assignments to eras.json. **Download JSON** downloads the assignments alone. Published intro art is selected by birth year when a new life starts.

## Job rooms artwork

Open **Job Rooms**, then **Open job rooms**. Pick a room and an era (before 1900, 1900 to 1979, or 1980 and later). These eras apply by game year, whichever theme is selected.

| Slot | Size | Tips |
| --- | --- | --- |
| Employment Office background and front | 1840 × 1120 | The background sits behind the recruiter. The front holds the counter and needs transparency above it. |
| Workplace background and front | 1840 × 1720 | The background holds the wall, door, clock, shelves and boss's office. The front holds the desks, with the rest transparent. |

**Download PNG template** and **SVG** save the built-in drawing for that slot. **Save all templates to a folder** saves all of them at once, plus a guide for each room that shows where people sit and where players tap. **Clear** brings back the built-in drawing. Use **Save draft** and **Export themes folder** as with other artwork.
