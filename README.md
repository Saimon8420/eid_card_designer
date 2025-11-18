# React Canvas - Interactive Canvas Design Tool

## Overview

React Canvas is a powerful, interactive design tool built with React and Fabric.js that allows users to create, customize, and manipulate graphics on a canvas. The application provides a comprehensive set of features for drawing, editing, and designing visual content directly in the browser, with full responsive support for desktop and mobile devices.

## Features

### 🎨 Canvas Editing

- Interactive canvas for drawing and designing graphics
- Support for various shapes, text, and custom elements
- Real-time editing and manipulation of objects
- Mouse and touch support for both desktop and mobile devices
- Advanced object selection and manipulation tools

### 📐 Aspect Ratio Control

- Multiple aspect ratio options (1:1, 4:3, 3:2, 16:9, 9:16, and more)
- Responsive canvas that adapts to different screen sizes
- Professional format presets for various use cases
- Real-time canvas size adjustment

### 📏 Object Customization

- Detailed customization options for shapes and text
- Position, rotation, scale, and skew controls
- Color and font customization tools
- Opacity and shadow settings
- Stroke and border customization

### 🧩 Element Library

- Extensive collection of shapes:
  - Basic shapes (rectangles, circles, triangles, polygons)
  - Rounded shapes with customizable corners
  - Custom SVG shapes and icons
- Text elements with over 40 font options
- Rich icon library with various categories
- Image upload and integration capabilities

### 📱 Responsive Design

- Full responsive behavior for desktop and mobile devices
- Adaptive UI that adjusts to screen size
- Touch and mouse interaction support
- Optimized mobile experience with proper event handling
- Panel auto-collapsing on small screens

### 🛠️ Advanced Tools

- Layer management and object organization
- Grouping and ungrouping of multiple objects
- Object locking and selection tools
- Canvas export functionality with multiple formats
- Object duplication and cloning

### 🎯 Object Controls

- **Position Customization**: X, Y coordinates, width, and height adjustment
- **Rotation Control**: Precise rotation with visual feedback
- **Scale Controls**: Independent X and Y scaling
- **Skew Adjustment**: Skew along X and Y axes
- **Flip Options**: Horizontal and vertical flipping
- **Z-Index Management**: Bring to front, send to back controls

### ✍️ Text Editing

- **Rich Text Tools**: Editable text with real-time preview
- **Font Selection**: Over 40 Google Fonts available
- **Text Styling**: Bold, italic, underline, strikethrough options
- **Alignment**: Left, center, right alignment controls
- **Text Properties**: Font size, line height, character spacing
- **Text Preview**: Live preview of text changes

### 🎨 Color & Style Controls

- **Fill Colors**: Background and fill color customization
- **Stroke Properties**: Stroke width, color, and style
- **Opacity Control**: Transparency adjustment from 0 to 100%
- **Shadow Effects**: Multiple shadow customization options
- **Gradient Support**: Advanced color gradients

### 📦 Object Management

- **Grouping Tools**: Group and ungroup multiple objects
- **Object Selection**: Multi-select with Shift+Click
- **Layering**: Bring to front, send to back functionality
- **Object Duplication**: Clone existing objects with offset
- **Object Deletion**: Remove single or multiple objects
- **Canvas Clear**: Clear entire canvas with one click

### 📁 Image & Media Support

- **Image Upload**: Drag and drop or file selection
- **Image Manipulation**: Resize, rotate, and position images
- **Image Customization**: Filters, opacity, and effects
- **SVG Support**: Import and use custom SVG shapes
- **Image Cropping**: Clip images into shapes

### ⬇️ Export & Sharing

- **Resolution Options**:
  - HD (1280x720)
  - Full HD (1920x1080)
  - QHD (2560x1440)
  - 4K (3840x2160)
  - Social Media Story (1080x1920)
  - 5K (5120x2880)
  - Ultrawide (3440x1440)
  - Cinematic (2560x1080)
- **Format Support**: PNG, JPEG, WebP
- **High-Quality Output**: Multiple quality settings
- **Custom Resolutions**: Export at any desired size
- **One-Click Export**: Simple canvas capture process

### 🔧 Advanced Editing

- **Collapsible Panels**: Organized UI with collapsible sections
- **Object Locking**: Lock objects to prevent accidental changes
- **Clip Path Support**: Advanced masking capabilities
- **Multi-Object Selection**: Work with multiple elements simultaneously
- **Precision Controls**: Fine-tuning for detailed work
- **Undo/Redo**: History management (via Fabric.js)

### 🎯 User Interface

- **Intuitive Layout**: Left panel for elements, right panel for customization
- **Context-Aware Controls**: Only relevant options appear for selected objects
- **Tooltips**: Helpful explanations for all tools
- **Responsive Design**: Works on all screen sizes
- **Customizable Workspace**: Panels can be toggled based on needs
- **Floating Capture Panel**: Moveable export panel for convenience

## Core Features

### Canvas Interaction

- **Selection**: Click or touch objects to select and edit them
- **Manipulation**: Move, resize, rotate, and transform objects
- **Multi-select**: Hold Shift and drag to select multiple objects
- **Object Hierarchy**: Manage complex compositions with organized layers
- **Real-time Rendering**: Immediate visual feedback for all changes

### Design Elements

- **Shapes**: Rectangles, circles, polygons, and custom shapes
- **Text Tools**: Rich text editing with multiple font options
- **Icons**: Extensive library of vector icons
- **Image Support**: Upload and edit images directly on canvas
- **Color Control**: Advanced color picker and gradient options

### Export & Sharing

- **Download Options**: Export canvas as high-quality images
- **Format Support**: Multiple export formats (PNG, JPG, WebP)
- **Resolution Support**: Export at various resolutions including HD, 4K, and custom
- **Share Functionality**: Built-in sharing tools

## Technology Stack

- **Frontend**: React 18 with modern hooks and context API
- **Canvas Engine**: Fabric.js for advanced canvas manipulation
- **UI Components**: Radix UI primitives with Tailwind CSS
- **Styling**: Tailwind CSS with custom components
- **Icons**: Lucide React icon library
- **Font Loading**: WebFont Loader for optimal performance
- **State Management**: React Context API
- **Drag & Resize**: react-rnd for floating panels
- **File Handling**: react-dropzone for drag and drop

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
```

2. Navigate to the project directory:

```bash
cd react_canvas
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open your browser and visit `http://localhost:5173`

## Usage

1. **Select an element**: Choose from the left panel to add shapes, text, icons, or images
2. **Customize**: Use the right panel to adjust properties of the selected element
3. **Manipulate**: Drag, resize, or rotate elements directly on the canvas
4. **Export**: Download your creation using the export button

## Project Structure

```
src/
├── components/               # React components
│   ├── Canvas/              # Canvas-related components
│   ├── Context/             # React context providers
│   ├── EachComponent/       # Individual UI components
│   │   ├── Customization/   # Object customization components
│   │   ├── CustomShape/     # Custom SVG shapes
│   │   ├── Icons/           # Icon components
│   │   ├── RoundedShapes/   # Rounded shape components
│   │   ├── Shapes/          # Basic shape components
│   ├── Layouts/             # Layout components
│   └── ui/                  # Reusable UI components
├── App.jsx                  # Main application component
├── main.jsx                 # Application entry point
└── ...
```

## Key Components

### Canvas Component

The core canvas editor powered by Fabric.js with mouse and touch support.

### Context Providers

Centralized state management for:

- Canvas state and configuration
- Active object properties
- Panel open/close states
- Canvas settings

### UI Components

- Custom sheets for left/right panels
- Tabs for organizing different element types
- Forms and controls for property editing
- Tooltips and accessibility features

## Mobile Support

The application is fully responsive and supports:

- Touch interactions for object selection and manipulation
- Optimized UI for smaller screens
- Adaptive panel behavior based on screen size
- Mobile-friendly controls and navigation

## Contributing

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Author

**Md.Latiful Kabir** - Creator and Maintainer

## Acknowledgments

- Built with React and Fabric.js
- UI components powered by Radix UI
- Icons by Lucide React
- Styled with Tailwind CSS
