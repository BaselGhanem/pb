# Power BI Layout Studio — X Academy

A premium, no-login, browser-based Power BI layout editor.

## Live editor
https://baselghanem.github.io/pb/

## Start in three clicks
1. Click Browse 50 layouts.
2. Filter by analytical use and independently select a business sector and theme.
3. Choose a preview to apply it directly to your editable canvas.

The library contains **50 distinct dashboard compositions** across **8 analytical categories**, with 10 independently selectable business sectors and 12 visual themes (6 light and 6 dark). All 50 library compositions are designed for desktop landscape canvases. Retail Executive Overview remains featured, with its original geometry and default Retail content. Existing local favorites are mapped to their corresponding generic layout; saved projects are not changed.

Categories: Executive (6), Analytical (9), Operational (7), KPI Scorecards (6), Comparison (5), Table-Centric (5), Financial (6), Modern & Creative (6).

## Quick Builder
Alternatively, select Quick Builder, choose the category, number of KPI cards (2, 3, 4 or 6), number of charts (1, 2 or 3), and top or side navigation. One click automatically builds an aligned layout. It preserves the current canvas dimensions and colors.

## Editing and exports
Smart Guides snap dragged/resized elements to nearby edges, centers, canvas boundaries, matching dimensions and equal spacing. Guides are always enabled and display all coincident edges, including both top and bottom or both left and right. Grid snapping is an optional fallback. The guide layer never appears in exports.

Page Navigation has explicit horizontal/vertical orientation and 1–12 buttons. Dropdown Slicer is a separate design element from the button-based Filter Slicer. Navigation configuration is included in saved projects and exported coordinates. These remain design previews rather than live Power BI navigation or filters.

Drag/resize, exact coordinates, layers, undo/redo, themes, zoom, snap-to-grid, HD/Full HD/4K/custom sizes, automatic local storage and reusable project JSON. Export a PNG background without mock data, an optional design mockup PNG, Power BI theme JSON, exact visual coordinates and an entire ZIP package.

Use the PNG as a Power BI page background, import the report theme, then place actual Power BI visuals using the exported coordinates. **The app does not automatically generate data-bound report visuals or PBIR/PBIP files.** Chart values in the preview are demonstration data only.

## Implementation
- index.html: Editor and gallery interfaces
- styles.css and gallery.css: premium responsive styling
- layouts.js: 50 layout catalog and composition/preview engine
- app.js: interactive editor, storage, exports
- tests/layouts.test.js: geometry/overlap/quantity testing
- GitHub Actions: Pages deployment and validation

Static website, no registration, Firebase, backend, or JavaScript runtime libraries required.

Copyright X Academy. All rights reserved.

### Full screen
The Full Screen button opens a canvas-focused workspace using the browser Fullscreen API, with a viewport fallback when native fullscreen is unavailable. The separate Fit Canvas button adjusts zoom without entering fullscreen. Press Esc or use the same button to exit.
