# FaceAtlasCreator

## Current State
New project, no existing application files.

## Requested Changes (Diff)

### Add
- Main canvas: atlas grid with configurable size (default 1024x1024)
- Grid cells showing + icon (empty) or X icon (filled) for add/remove face textures
- Sidebar with tabs: Atlas Settings, Face Texture Settings, Components, Skin Options, Effects, Custom Drawing
- Atlas size dropdown (multiples of 2: 16 to 4096+)
- Face texture size dropdown (multiples of 2: 4 to 1024+)
- Export PNG with transparent background, no grid lines
- Export JSON metadata
- Per-cell face texture editor with grayscale layer components:
  - Eye group: pupils, irises, eyebrows (grayscale toggle, opacity, color tint)
  - Mouth group: mouth shapes, tongue, teeth (grayscale toggle, opacity, color tint)
  - Effects group: tears, blush, sweat (grayscale toggle, blend mode)
- Skin options: alpha slider, RGB/HSV color picker, preset swatches
- Positioning controls: X/Y sliders, snap-to-grid toggle, rotation (0-360), scale (0.25-4)
- Custom drawing tools: brush, shape, eraser, layer management
- Drag & drop rearranging between cells
- Hover preview on cells
- Right-click context menu: Duplicate cell
- Batch export (selected cells or entire atlas)
- Canvas zoom/pan controls

### Modify
N/A (new project)

### Remove
N/A (new project)

## Implementation Plan
1. Backend: Store atlas configurations, face texture data per cell (position, layers, settings), user projects
2. Frontend: 
   - Main layout: left sidebar + central canvas
   - Canvas: HTML5 Canvas rendering atlas grid with cell overlays
   - Sidebar tabs: Atlas Settings, Face Texture, Components, Skin, Effects, Drawing
   - Cell interaction: hover shows +/X icons, click to add/remove
   - Export: render to offscreen canvas without grid lines, download as PNG
   - Grayscale layer system: each component group has visibility toggle, opacity, tint color
   - Color picker: RGB/HSV inputs + preset swatches from reference images (yellows, oranges, grays)
   - Drag & drop cells with React DnD or pointer events
   - Right-click context menu for duplicate
