# Islamic Card Designer

A browser-based design tool for creating beautiful, customizable Islamic greeting cards. Browse 80+ pre-built templates for Eid, Ramadan, Jumma, and other Islamic occasions — or build your own from scratch with a full-featured canvas editor, Islamic design elements, multi-language greetings, and high-resolution export up to 5K.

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

### Templates & Occasions

- **80+ pre-built templates** organized by Islamic occasions and design styles
- **Occasions:** Eid ul-Fitr, Eid ul-Adha, Ramadan, Shab-e-Barat, Milad-un-Nabi, Islamic New Year, Jumma, Laylat al-Qadr, Shab-e-Meraj, Quranic Verses, Hadith, Duas, and more
- **Categories:** Minimal, Floral, Geometric, Calligraphy
- Filterable template gallery on the landing page
- One-click template loading with live switching inside the editor

### Islamic Design Elements

- **15+ crescent moon** variants and **10+ star** designs
- **20+ asset categories:** Mosques, Lanterns, Patterns, Frames, Calligraphy, Borders, Ornaments, Crescents, and more
- **20+ illustrations** specifically designed for Islamic occasions with search and category filtering
- All elements render as scalable SVG objects on the canvas

### Multi-Language Greetings

- **4 languages:** English, Bangla, Arabic, Urdu
- Occasion-specific greeting messages (hundreds of phrases)
- One-click add to canvas with auto-formatting and text styling

### Canvas Editor

- Full canvas editor powered by **Fabric.js**
- **Artboard system** with customizable dimensions, automatic centering, and clipping
- **15 aspect ratio presets** — Square (1:1), Widescreen (16:9), Portrait (9:16), Ultrawide (21:9), Cinema (2.39:1), and more
- **Zoom** from 10% to 500% via Ctrl+Scroll, toolbar buttons, or fit-to-screen reset
- **Pan mode** — hold Space and drag to navigate the canvas
- **Smart snapping guides** — 8px threshold with dashed guide lines for object edges, centers, and artboard alignment
- **Undo / Redo** — 50-state history with JSON serialization, debounced at 300ms
- **5 card size presets:** Square (1080×1080), Story (1080×1920), Landscape (1920×1080), WhatsApp (800×800), A4 (2480×3508)

### Shapes (60+)

**17 Plain Shapes**
Arrow, Badge, Circle, Club, Cross, Diamond, Heart, Hexagon, Line, Octagon, Pentagon, Rectangle, Right Triangle, Shield, Square, Star, Triangle

**9 Rounded Shapes**
Arrow, Diamond, Hexagon, Octagon, Pentagon, Sparkle, Square, Star, Triangle — all with smooth rounded corners

**Custom SVG Shapes**
Artistic and decorative vector shapes loaded from SVG files

### Icons (300+)

- Full **Lucide React** icon library with real-time search
- Virtualized 4-column grid (powered by react-window) for smooth scrolling
- One-click add to canvas, centered on artboard

### Text Editing

- **49 Google Fonts** — 8 core fonts (Roboto, Inter, Poppins, Open Sans, Montserrat, Lato, Playfair Display, Nunito) loaded on start; 41 extended fonts loaded on demand
- Font size slider (8–72px), bold, italic, underline, strikethrough toggles
- Text alignment (left, center, right), line height (0.5–3.0), character spacing (-20 to +100)
- Live preview of styled text before applying

### Image Support

- **Drag-and-drop** or click-to-browse upload (JPEG, PNG, GIF, WebP, SVG)
- Auto-compression for images over 1080px width
- Configurable resize dimensions, quality, rotation, and format conversion
- **Image-into-shape masking** — clip any uploaded image into a selected shape
- **9 image filters:** Sepia, Contrast, Brightness, Grayscale, Invert, Blur, Pixelate, Hue Rotation, Noise
- **Duotone blend filter** — shadow color, highlight color, and blend mode (Multiply, Screen, Overlay, Darken, Lighten)

### Object Customization

| Property | Controls |
|----------|----------|
| **Fill Color** | Solid color picker or 2-stop linear gradient with 4 directions |
| **Stroke** | Width (0–50px), solid or gradient color, live preview |
| **Shadow** | Color, offset X/Y (-50 to +50px), blur (0–50px), opacity (0–1) |
| **Opacity** | 0–100% with 1% precision slider |
| **Position** | X/Y coordinates with sliders and number inputs |
| **Scale** | Independent X/Y scaling |
| **Rotation** | 0–360° with slider |
| **Skew** | X/Y skew from -90° to +90° |
| **Flip** | Horizontal and vertical toggle switches |

### Layer Management

- Layer list showing all objects in z-order with type icons
- Per-layer controls: **move forward/backward**, **visibility toggle**, **lock toggle**
- Click any layer to select the corresponding object on canvas
- Group / ungroup with select-from-group support

### Object Operations

- **Group / Ungroup** — combine or split objects while preserving positions
- **Duplicate** — clone with offset
- **Copy / Paste** — clipboard with paste offset
- **Bring to Front** — move object to top of z-order
- **Clear Canvas** — remove all user objects at once
- **Lock / Unlock** — prevent accidental selection and modification
- **Select from Group** — pick individual objects within a group

### Canvas Background

- **Solid color** with full color picker
- **Gradient background** — 2-color linear gradient with directional control
- **Background image** — upload and position within artboard, adjustable opacity
- **Overlay image** — separate overlay layer on top of content with opacity control

### Export

| Resolution | Dimensions |
|------------|------------|
| HD | 1280 × 720 |
| Full HD | 1920 × 1080 |
| QHD | 2560 × 1440 |
| 4K | 3840 × 2160 |
| Story / Portrait | 1080 × 1920 |
| 5K | 5120 × 2880 |
| Ultrawide | 3440 × 1440 |
| Cinematic | 2560 × 1080 |

- Formats: **PNG** (lossless, transparency), **JPEG** (compressed), **WebP** (modern balanced)
- Exports artboard content only — workspace chrome is hidden during capture
- Automatic scaling to target resolution while maintaining aspect ratio

### UI / UX

- **Dark mode by default** with light mode toggle
- **Figma-inspired layout** — header toolbar, left sidebar (icon rail + expandable panel), central canvas workspace, right properties panel
- **Responsive mobile header** — two-row toolbar layout on small screens with horizontally scrollable secondary bar
- **Collapsible sections** throughout the properties panel
- **Context-aware controls** — only relevant options appear based on selected object type
- **Tooltips** on every toolbar button and control
- **Animated transitions** — BlurFade entrance animations, slide-in panels
- **Toast notifications** for feedback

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
| **UI Components** | shadcn/ui (Radix UI primitives) |
| **Styling** | Tailwind CSS 3.4, CSS variables (HSL), class-based dark mode |
| **Icons** | Lucide React (300+ icons) |
| **Animations** | Motion (Framer Motion), tailwindcss-animate |
| **Fonts** | WebFontLoader — 49 Google Fonts (8 core, 41 on-demand) |
| **Build** | Vite 5.4 with SWC plugin, manual chunking (fabric/lucide/radix/router) |
| **Image Handling** | react-dropzone (drag-and-drop), react-image-file-resizer (compression) |
| **Virtualization** | react-window for large icon/asset grids |
| **Routing** | React Router DOM 6 |
| **Utilities** | Lodash (debounce), clsx, tailwind-merge |

---

## Getting Started

### Prerequisites

- **Node.js** 18 or later
- **npm** 9 or later (or any compatible package manager)

### Installation

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the project directory
cd islamic-card-designer

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open your browser at `http://localhost:5179`.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
src/
├── assets/                          # SVG assets, images, illustrations
├── components/
│   ├── Context/                     # 4 React Context providers
│   │   ├── activeObject/            # Selected object state
│   │   ├── canvasContext/           # Canvas instance, dimensions, zoom, history
│   │   ├── colorContext/            # Background color/gradient state
│   │   └── openContext/             # Sidebar tabs, panel visibility, modals
│   ├── EachComponent/               # Feature-specific panels
│   │   ├── Customization/           # Property editors (color, stroke, shadow, text,
│   │   │                            #   position, scale, rotate, skew, flip, opacity,
│   │   │                            #   image, lock, group select)
│   │   ├── Shapes/                  # Basic geometric shapes
│   │   ├── RoundedShapes/           # Rounded shape variants
│   │   ├── Icons/                   # Lucide icon browser with search
│   │   ├── ApplyColor.jsx           # Fill color / gradient editor
│   │   ├── CustomizeShape.jsx       # Grouped properties panel
│   │   ├── UploadImage.jsx          # Image upload with resize options
│   │   ├── GreetingsPanel.jsx       # Multi-language Islamic greetings
│   │   ├── IslamicElementsPanel.jsx # Islamic assets (20+ categories)
│   │   ├── IllustrationsPanel.jsx   # Illustrations with search and filtering
│   │   └── TemplateSwitcher.jsx     # Template grid loader
│   ├── Layers/
│   │   └── LayersPanel.jsx          # Layer list with z-order controls
│   ├── Layouts/
│   │   ├── EditorLayout.jsx         # Main editor shell
│   │   ├── EditorHeader.jsx         # Top toolbar (responsive two-row on mobile)
│   │   ├── EditorLeftSidebar.jsx    # Icon rail + expandable content panels
│   │   ├── EditorCanvasWorkspace.jsx # Fabric.js canvas, events, zoom/pan, snapping
│   │   └── RightPropertiesPanel.jsx # Layers + canvas settings + customization
│   ├── ui/                          # shadcn/ui components (25+)
│   ├── CardExportDialog.jsx         # Export dialog (resolution, format, download)
│   ├── CanvasSetting.jsx            # Artboard dimensions, background, overlay
│   ├── ColorComponent.jsx           # Shared color picker
│   └── ObjectShortcut.jsx           # Toolbar action buttons
├── data/
│   ├── constants.js                 # Occasions, categories, card sizes
│   ├── templates.js                 # 80+ pre-built templates
│   ├── template-builders.js         # Template object configurations
│   ├── islamic-assets.js            # 100+ Islamic SVG assets
│   ├── illustrations.js             # 30+ illustrations with categories
│   └── greetings.js                 # Multi-language greetings
├── hooks/
│   ├── useCanvasHistory.js          # Undo/redo (50-state, JSON serialization)
│   ├── useFontLoader.js             # Google Fonts loader (core + extended)
│   ├── useTheme.jsx                 # Dark/light mode toggle
│   └── use-toast.js                 # Toast notifications
├── lib/
│   ├── canvas-utils.js              # Artboard helpers, SVG loading, object operations
│   ├── snap-utils.js                # Smart guide snapping (8px threshold)
│   └── utils.js                     # cn() classname utility
├── pages/
│   ├── LandingPage.jsx              # Template gallery with hero and filtering
│   └── EditorPage.jsx               # Editor wrapper
├── App.jsx                          # Routes (/, /editor, /editor/:templateId)
├── main.jsx                         # Entry point with context providers
├── index.css                        # Tailwind directives + CSS variables
└── App.css                          # Global styles and scrollbar theming
```

---

## Architecture

### Layout

```
┌──────────────────────────────────────────────────────────┐
│  EditorHeader (h-12)                                     │
│  [Back] [Sidebar] [Name] [Shortcuts] [Undo/Redo]        │
│  [Theme] [Card Size] [Download] [Properties]             │
├────────┬─────────────────────────────────┬───────────────┤
│ Left   │                                 │ Right Panel   │
│Sidebar │     Canvas Workspace            │   (280px)     │
│(56+240)│                                 │               │
│        │   ┌─────────────────────┐       │ Layers        │
│ Rail:  │   │                     │       │ Canvas Setting│
│Elements│   │     Artboard        │       │ Customization │
│Greetng │   │                     │       │               │
│Illustr │   │                     │       │               │
│Template│   └─────────────────────┘       │               │
│ Shapes │        [Zoom In] [%] [Zoom Out] │               │
│ Icons  │                                 │               │
│ Images │                                 │               │
│ Text   │                                 │               │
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

- **Code splitting** — Panels are lazy-loaded with Suspense
- **Virtualized rendering** — Icon and asset grids use react-window for smooth scrolling
- **Debounced history** — Canvas state saves are debounced at 300ms to prevent excessive serialization
- **On-demand font loading** — Only 8 core fonts loaded at startup; 41 extended fonts loaded when the font selector is opened
- **Manual chunk splitting** — Vite config separates fabric, lucide, radix, and router into their own bundles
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
