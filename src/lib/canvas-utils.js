import { fabric } from "fabric";

/**
 * Get the center point of the artboard rect on the canvas.
 * Falls back to canvas center if no artboard exists.
 */
export function getArtboardCenter(canvas) {
  if (!canvas) return { left: 0, top: 0 };
  const artboard = canvas.getObjects().find((o) => o.name === "__artboard");
  if (artboard) {
    return { left: artboard.left, top: artboard.top };
  }
  return { left: canvas.width / 2, top: canvas.height / 2 };
}

/**
 * Get the dimensions and position of the artboard.
 * Falls back to canvas dimensions if no artboard exists.
 */
export function getArtboardDimensions(canvas) {
  if (!canvas) return { width: 0, height: 0, left: 0, top: 0 };
  const artboard = canvas.getObjects().find((o) => o.name === "__artboard");
  if (artboard) {
    return {
      width: artboard.width * artboard.scaleX,
      height: artboard.height * artboard.scaleY,
      left: artboard.left,
      top: artboard.top,
    };
  }
  return { width: canvas.width, height: canvas.height, left: canvas.width / 2, top: canvas.height / 2 };
}

/**
 * Load SVG illustration overlays onto the canvas.
 * Overlays are positioned in the original 1080x1080 coordinate system
 * and transformed to match the current scaled canvas.
 */
export function loadSvgOverlays(canvas, overlays, scaleFactor, centerX, centerY) {
  if (!overlays?.length) return;
  overlays.forEach(({ svg, left = 540, top = 540, scale = 3, fill = "#d4a843", opacity = 0.15 }) => {
    if (!svg) return;
    fabric.loadSVGFromString(svg, (objects, options) => {
      if (!objects || !options) return;
      const group = fabric.util.groupSVGElements(objects, options);
      group.set({
        left: centerX + (left - 540) * scaleFactor,
        top: centerY + (top - 540) * scaleFactor,
        originX: "center",
        originY: "center",
        scaleX: scale * scaleFactor,
        scaleY: scale * scaleFactor,
        fill,
        opacity,
        selectable: true,
        evented: true,
        strokeWidth: 0,
      });
      canvas.add(group);
      canvas.renderAll();
    });
  });
}

/**
 * Add an SVG string to the Fabric.js canvas, centered on artboard.
 */
export function addSvgStringToCanvas(canvas, svgString, overrides = {}, setActiveObject) {
  if (!canvas || !svgString) return;

  const center = getArtboardCenter(canvas);

  fabric.loadSVGFromString(svgString, (objects, options) => {
    if (!objects || !options) return;

    const iconGroup = fabric.util.groupSVGElements(objects, options);
    iconGroup.set({
      left: center.left,
      top: center.top,
      originX: "center",
      originY: "center",
      fill: "#f09b0a",
      scaleX: 6,
      scaleY: 6,
      strokeWidth: 0,
      ...overrides,
    });

    canvas.add(iconGroup);
    canvas.setActiveObject(iconGroup);
    if (setActiveObject) setActiveObject(iconGroup);
    canvas.renderAll();
  });
}

/**
 * Add an SVG from URL to the Fabric.js canvas, centered on artboard.
 */
export function addSvgUrlToCanvas(canvas, url, overrides = {}, setActiveObject) {
  if (!canvas || !url) return;

  const center = getArtboardCenter(canvas);

  fabric.loadSVGFromURL(url, (objects, options) => {
    if (!objects || !options) return;

    const svgGroup = fabric.util.groupSVGElements(objects, options);
    svgGroup.set({
      left: center.left,
      top: center.top,
      originX: "center",
      originY: "center",
      fill: "#f09b0a",
      scaleX: 1,
      scaleY: 1,
      ...overrides,
    });

    canvas.add(svgGroup);
    canvas.setActiveObject(svgGroup);
    if (setActiveObject) setActiveObject(svgGroup);
    canvas.renderAll();
  });
}

/**
 * Get gradient coordinates for a given direction and dimensions.
 * Works with both naming conventions used in the codebase.
 */
export function getGradientCoords(direction, width, height) {
  const coords = {
    "top-to-bottom": { x1: 0, y1: 0, x2: 0, y2: height },
    "bottom-to-top": { x1: 0, y1: height, x2: 0, y2: 0 },
    "left-to-right": { x1: 0, y1: 0, x2: width, y2: 0 },
    "right-to-left": { x1: width, y1: 0, x2: 0, y2: 0 },
    // Alternate naming used in StrokeCustomization
    "to bottom": { x1: 0, y1: 0, x2: 0, y2: height },
    "to top": { x1: 0, y1: height, x2: 0, y2: 0 },
    "to right": { x1: 0, y1: 0, x2: width, y2: 0 },
    "to left": { x1: width, y1: 0, x2: 0, y2: 0 },
  };
  return coords[direction] || { x1: 0, y1: 0, x2: 0, y2: height };
}

/**
 * Apply a function recursively to all objects in a group (or a single object).
 */
export function applyToObjectRecursively(object, fn) {
  if (!object) return;
  if (object.type === "group" && object._objects) {
    object._objects.forEach((child) => applyToObjectRecursively(child, fn));
  } else {
    fn(object);
  }
}

/**
 * Check if the event target is an input element (skip shortcuts).
 */
export function isInputFocused(event) {
  const tag = event?.target?.tagName?.toLowerCase();
  return tag === "input" || tag === "textarea" || tag === "select" || event?.target?.isContentEditable;
}

/**
 * Get all user objects (exclude artboard system objects).
 */
export function getUserObjects(canvas) {
  if (!canvas) return [];
  return canvas.getObjects().filter((o) => !o.name || !o.name.startsWith("__artboard"));
}

/**
 * Remove the active selection from canvas, guarding artboard objects.
 */
export function removeActiveObjects(canvas, setActiveObject) {
  if (!canvas) return;
  const activeObj = canvas.getActiveObject();
  if (!activeObj) return;
  if (activeObj.name && activeObj.name.startsWith("__artboard")) return;

  if (activeObj.type === "activeSelection") {
    const toRemove = activeObj.getObjects().filter(
      (o) => !o.name || !o.name.startsWith("__artboard")
    );
    canvas.remove(...toRemove);
  } else {
    canvas.remove(activeObj);
  }
  canvas.discardActiveObject();
  if (setActiveObject) setActiveObject(null);
  canvas.renderAll();
}

/**
 * Duplicate the active object with an offset.
 */
export function duplicateActiveObject(canvas, setActiveObject, offsetX = 20, offsetY = 20) {
  if (!canvas) return;
  const activeObj = canvas.getActiveObject();
  if (!activeObj) return;
  if (activeObj.name && activeObj.name.startsWith("__artboard")) return;

  activeObj.clone((cloned) => {
    cloned.set({ left: cloned.left + offsetX, top: cloned.top + offsetY });
    canvas.add(cloned);
    canvas.setActiveObject(cloned);
    if (setActiveObject) setActiveObject(cloned);
    canvas.renderAll();
  });
}

/**
 * Group the currently selected objects.
 */
export function groupSelectedObjects(canvas, setActiveObject) {
  if (!canvas || !window.fabric) return;
  const activeObjects = canvas.getActiveObjects().filter(
    (o) => !o.name || !o.name.startsWith("__artboard")
  );
  if (activeObjects.length <= 1) return;

  canvas.discardActiveObject();
  const center = getArtboardCenter(canvas);
  const group = new window.fabric.Group(activeObjects, {
    left: center.left,
    top: center.top,
    originX: "center",
    originY: "center",
    selectable: true,
    subTargetCheck: true,
    hasControls: true,
  });
  canvas.remove(...activeObjects);
  canvas.add(group);
  canvas.setActiveObject(group);
  if (setActiveObject) setActiveObject(group);
  canvas.renderAll();
}

/**
 * Ungroup the currently selected group.
 */
export function ungroupSelectedObjects(canvas, setActiveObject) {
  if (!canvas) return;
  const activeObj = canvas.getActiveObject();
  if (!activeObj || activeObj.type !== "group") return;

  const group = activeObj;
  canvas.discardActiveObject();
  canvas.remove(group);
  if (setActiveObject) setActiveObject(null);

  group._objects.forEach((object) => {
    const objLeft = object.left * group.scaleX + group.left;
    const objTop = object.top * group.scaleY + group.top;
    object.set({
      left: objLeft,
      top: objTop,
      scaleX: object.scaleX * group.scaleX,
      scaleY: object.scaleY * group.scaleY,
      angle: object.angle + group.angle,
      hasControls: true,
      selectable: true,
      group: null,
      originX: "center",
      originY: "center",
    });
    object.setCoords();
    canvas.add(object);
  });

  canvas.discardActiveObject();
  canvas.renderAll();
}
