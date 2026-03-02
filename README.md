# React Canvas

A professional browser-based graphic design tool built with React 18 and Fabric.js. Create, customize, and export designs with a Figma-inspired dark UI, 60+ shapes, 300+ icons, 49 Google Fonts, smart snapping guides, full undo/redo history, and high-resolution export up to 5K.

![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=white)
![Fabric.js](https://img.shields.io/badge/Fabric.js-5.3-FF6600)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Table of Contents

- [Features](#features)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Architecture](#architecture)
- [Contributing](#contributing)
- [Author](#author)
- [License](#license)

---

## Features

### Canvas Workspace

- **Artboard system** with customizable width and height (minimum 100px), automatic centering, and clipping
- **15 aspect ratio presets** — Square (1:1), Standard (4:3), Classic (3:2), Widescreen (16:9), Portrait (9:16), Ultrawide (21:9), Super Ultrawide (32:9), Cinema Standard (1.85:1), Anamorphic (2.39:1), Ultra Panavision (2.76:1), Large Format (5:4), Artistic (7:5), Letter (11:8.5), Portrait (3:4), Facebook Ads (1.91:1)
- **Zoom** from 10% to 500% via Ctrl+Scroll, toolbar buttons, or fit-to-screen reset
- **Pan mode** — hold Space and drag to freely navigate the canvas
- **Smart snapping guides** — 8px threshold with dashed rose-pink guide lines for object edges, centers, and artboard alignment
- **Undo / Redo** — 50-state history with JSON serialization, artboard and clip-path restoration, debounced at 300ms

### Shapes (60+)

**17 Plain Shapes**
Arrow, Badge, Circle, Club, Cross, Diamond, Heart, Hexagon, Line, Octagon, Pentagon, Rectangle, Right Triangle, Shield, Square, Star, Triangle

**9 Rounded Shapes**
Arrow, Diamond, Hexagon, Octagon, Pentagon, Sparkle, Square, Star, Triangle — all with smooth rounded corners

**39 Custom SVG Shapes**
Artistic and decorative vector shapes loaded from SVG files, rendered as grouped Fabric.js objects

### Icons (300+)

- Full **Lucide React** icon library with real-time search
- Virtualized 4-column grid (powered by react-window) for smooth scrolling through hundreds of icons
- One-click add to canvas, centered on artboard with orange stroke default

### Text Editing

- **49 Google Fonts** — 8 core fonts (Roboto, Inter, Poppins, Open Sans, Montserrat, Lato, Playfair Display, Nunito) loaded on app start; 41 extended fonts loaded on demand
- Font size slider (8–72px), bold, italic, underline, strikethrough toggles
- Text alignment (left, center, right), line height (0.5–3.0), character spacing (-20 to +100)
- Live preview of styled text before applying

### Image Support

- **Drag-and-drop** or click-to-browse image upload (JPEG, PNG, GIF, WebP, SVG)
- Auto-compression for images over 1080px width
- Configurable resize dimensions (300–2000px), quality (0–100%), rotation (0°–270°), and format conversion (JPEG, PNG, WebP)
- **Image-into-shape masking** — clip any uploaded image into a selected shape with automatic scaling
- **Image filters** — Sepia, Contrast, Brightness, Grayscale, Invert, Blur, Pixelate, Hue Rotation, Noise with adjustable intensity
- **Duotone blend filter** — Shadow color, highlight color, and blend mode (Multiply, Screen, Overlay, Darken, Lighten)

### Object Customization

| Property | Controls |
|----------|----------|
| **Fill Color** | Solid color picker or 2-stop linear gradient with 4 directions |
| **Stroke** | Width (0–50px), solid or gradient color, live preview, apply/revert |
| **Shadow** | Color, offset X/Y (-50 to +50px), blur (0–50px), opacity (0–1), live preview |
| **Opacity** | 0–100% with 1% precision slider |
| **Position** | X/Y coordinates with sliders, number inputs, and directional nudge buttons |
| **Scale** | Independent X/Y scaling with number inputs |
| **Rotation** | 0–360° with slider |
| **Skew** | X/Y skew from -90° to +90° |
| **Flip** | Horizontal and vertical toggle switches |

### Layer Management

- Layer list showing all objects in z-order with type icons (square, circle, triangle, text, image, group, path)
- Per-layer controls: **move forward/backward**, **visibility toggle**, **lock toggle**
- Click any layer to select the corresponding object on canvas
- Active layer highlighting with accent color
- Artboard always protected at the bottom of the z-order

### Object Operations

- **Select** — click to select, multi-select via group selection
- **Group / Ungroup** — combine or split objects while preserving positions
- **Duplicate** — clone with 20px offset
- **Copy / Paste** — local clipboard with 20px paste offset
- **Delete** — remove selected objects (artboard protected)
- **Bring to Front** — move object to top of z-order
- **Clear Canvas** — remove all user objects at once
- **Lock / Unlock** — prevent accidental selection and modification
- **Select from Group** — pick individual objects within a group with a preview canvas

### Canvas Background

- **Solid color** with full color picker
- **Gradient background** — 2-color linear gradient with directional control
- **Background image** — upload, position within artboard, adjustable opacity
- **Overlay image** — separate overlay layer on top of content with opacity control

### Export

| Resolution | Dimensions |
|------------|------------|
| HD | 1280 x 720 |
| Full HD | 1920 x 1080 |
| QHD | 2560 x 1440 |
| 4K | 3840 x 2160 |
| Story / Portrait | 1080 x 1920 |
| 5K | 5120 x 2880 |
| Ultrawide | 3440 x 1440 |
| Cinematic | 2560 x 1080 |

- Formats: **PNG** (lossless, transparency), **JPEG** (compressed), **WebP** (modern balanced)
- Exports artboard content only — workspace chrome, shadows, and clip paths are temporarily hidden
- Automatic scaling to target resolution while maintaining aspect ratio
- One-click download as `canvas-capture-{resolution}.{format}`

### UI / UX

- **Dark mode by default** with light mode toggle (class-based switching)
- **Figma-inspired layout** — header toolbar, left sidebar (icon rail + expandable panel), central canvas workspace, right properties panel
- **Collapsible sections** throughout the properties panel with chevron animations
- **Context-aware controls** — only relevant options appear based on selected object type
- **Tooltips** on every toolbar button and control
- **Animated transitions** — BlurFade entrance animations, slide-in panels
- **Toast notifications** for lock/unlock and error feedback

---

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Delete` / `Backspace` | Delete selected object(s) |
| `Ctrl + A` | Select all objects |
| `Ctrl + C` | Copy selected object |
| `Ctrl + V` | Paste copied object |
| `Ctrl + D` | Duplicate selected object |
| `Ctrl + G` | Group selected objects |
| `Ctrl + Shift + G` | Ungroup selected group |
| `Ctrl + Z` | Undo |
| `Ctrl + Shift + Z` / `Ctrl + Y` | Redo |
| `Arrow Keys` | Nudge selected object by 1px |
| `Shift + Arrow Keys` | Nudge selected object by 10px |
| `Space` (hold) | Pan mode — drag to scroll canvas |
| `Ctrl + Scroll` | Zoom in / out at pointer position |

> On macOS, replace `Ctrl` with `Cmd`.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 18 with hooks and Context API |
| **Canvas Engine** | Fabric.js 5.3.0 |
| **UI Components** | shadcn/ui (New York style) with Radix UI primitives |
| **Styling** | Tailwind CSS 3.4, CSS variables (HSL), class-based dark mode |
| **Icons** | Lucide React (300+ icons) |
| **Animations** | Motion (Framer Motion), tailwindcss-animate |
| **Fonts** | WebFontLoader — 49 Google Fonts (8 core, 41 on-demand) |
| **Build** | Vite 5.4 with SWC plugin, manual chunking (fabric/lucide/radix) |
| **Image Handling** | react-dropzone (drag-and-drop), react-image-file-resizer (compression) |
| **Virtualization** | react-window for large icon grid |
| **Utilities** | Lodash (debounce), clsx, tailwind-merge |

---

## Getting Started

### Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later (or any compatible package manager)

### Installation

```bash
# Clone the repository
git clone https://github.com/Saimon8420/react_canvas.git

# Navigate to the project directory
cd react_canvas

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open your browser at `http://localhost:5178`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── Context/                    # React Context providers
│   │   ├── activeObject/           # Selected object state
│   │   ├── canvasContext/          # Canvas instance, dimensions, zoom, history
│   │   ├── colorContext/           # Background color/gradient state
│   │   └── openContext/            # Sidebar tabs, panel visibility, modals
│   ├── EachComponent/
│   │   ├── Customization/         # 14 property editors (color, stroke, shadow,
│   │   │                          #   text, position, scale, rotate, skew, flip,
│   │   │                          #   opacity, image, lock, group select)
│   │   ├── CustomShape/           # 39 custom SVG shapes
│   │   ├── Icons/                 # Lucide icon browser with search
│   │   ├── RoundedShapes/         # 9 rounded shape variants
│   │   ├── Shapes/                # 17 basic geometric shapes
│   │   ├── ApplyColor.jsx         # Fill color / gradient editor
│   │   ├── CustomizeShape.jsx     # Grouped properties panel (actions, transform,
│   │   │                          #   appearance, text, image & fill)
│   │   └── UploadImage.jsx        # Image upload with resize/format options
│   ├── Layers/
│   │   └── LayersPanel.jsx        # Layer list with z-order, visibility, lock
│   ├── Layouts/
│   │   ├── AppLayout.jsx          # Master layout shell
│   │   ├── HeaderToolbar.jsx      # Top bar (shortcuts, undo/redo, ratio, export)
│   │   ├── LeftSidebar.jsx        # Icon rail + expandable content panels
│   │   ├── CanvasWorkspace.jsx    # Fabric.js canvas, events, zoom/pan, snapping
│   │   ├── RightPropertiesPanel.jsx # Layers + canvas settings + customization
│   │   └── AddShapes.jsx          # Shape catalog (plain, rounded, custom, text)
│   ├── ui/                        # shadcn/ui components (21 total)
│   ├── CanvasCapture.jsx          # Export dialog (resolution, format, download)
│   ├── CanvasSetting.jsx          # Artboard dimensions, background, overlay
│   ├── ColorComponent.jsx         # Shared color picker
│   └── ObjectShortcut.jsx         # Toolbar action buttons
├── hooks/
│   ├── useCanvasHistory.js        # Undo/redo (50-state, JSON serialization)
│   ├── useFontLoader.js           # Google Fonts loader (core + extended)
│   └── useTheme.jsx               # Dark/light mode toggle
├── lib/
│   ├── canvas-utils.js            # Artboard helpers, SVG loading, object operations
│   ├── snap-utils.js              # Smart guide snapping (8px threshold)
│   └── utils.js                   # cn() classname utility
├── App.jsx                        # Root component
├── App.css                        # Global styles
├── index.css                      # Tailwind directives + CSS variables
└── main.jsx                       # Entry point with context providers
```

---

## Architecture

### Layout

```
┌──────────────────────────────────────────────────────────┐
│  HeaderToolbar (h-12)                                    │
│  [Toggle] [Logo] [Shortcuts] [Undo/Redo] [Ratio] [Export]│
├────────┬─────────────────────────────────┬───────────────┤
│ Left   │                                 │ Right Panel   │
│Sidebar │     Canvas Workspace            │   (280px)     │
│(56+240)│                                 │               │
│        │   ┌─────────────────────┐       │ Layers        │
│ Rail:  │   │                     │       │ Canvas Setting│
│ Shapes │   │     Artboard        │       │ Customization │
│ Icons  │   │                     │       │               │
│ Images │   │                     │       │               │
│ Text   │   └─────────────────────┘       │               │
│        │        [Zoom In] [%] [Zoom Out] │               │
├────────┴─────────────────────────────────┴───────────────┘
```

### State Management (4 React Context Providers)

| Context | Manages |
|---------|---------|
| **CanvasContext** | Canvas instance, artboard dimensions, zoom level, undo/redo refs and state |
| **ColorContext** | Background type (solid/gradient), colors, gradient direction |
| **ObjectContext** | Currently selected active object |
| **OpenContext** | Sidebar visibility and active tab, right panel visibility, active modal |

### Performance Optimizations

- **Code splitting** — Icons and Upload Image panels are lazy-loaded with Suspense
- **Virtualized rendering** — Icon grid uses react-window for smooth scrolling through 300+ items
- **Debounced history** — Canvas state saves are debounced at 300ms to prevent excessive serialization
- **On-demand font loading** — Only 8 core fonts loaded at startup; 41 extended fonts loaded when the font selector is opened
- **Manual chunk splitting** — Vite config separates fabric, lucide, and radix into their own bundles
- **Memoized components** — Key layout components use React.memo to prevent unnecessary re-renders
- **Object URL cleanup** — Blob URLs are revoked after image load to prevent memory leaks

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Commit (`git commit -m 'Add your feature'`)
5. Push to the branch (`git push origin feature/your-feature`)
6. Open a Pull Request

---

## Author

**Md. Latiful Kabir** — Creator and Maintainer

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
