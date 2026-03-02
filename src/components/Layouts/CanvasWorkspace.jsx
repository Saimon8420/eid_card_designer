import { useState, useEffect, useContext, useCallback, useRef } from "react";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import { useCanvasHistory } from "@/hooks/useCanvasHistory";
import {
  isInputFocused,
  getUserObjects,
  removeActiveObjects,
  duplicateActiveObject,
  groupSelectedObjects,
  ungroupSelectedObjects,
} from "@/lib/canvas-utils";
import { calculateSnap, drawGuides } from "@/lib/snap-utils";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";
import { ZoomIn, ZoomOut, Maximize } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

const ARTBOARD_PADDING = 60;
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 5.0;
const ZOOM_STEP = 0.1;

function getCanvasAreaColor() {
  const style = getComputedStyle(document.documentElement);
  const hsl = style.getPropertyValue("--canvas-area").trim();
  return hsl ? `hsl(${hsl})` : "#1e1e22";
}

export function CanvasWorkspace({ selectedRatio }) {
  const {
    canvasRef,
    canvas,
    setCanvas,
    fabricCanvasRef,
    setCanvasHeight,
    setCanvasWidth,
    setScreenWidth,
    artboardRef,
    setArtboardWidth,
    setArtboardHeight,
    zoomLevel,
    setZoomLevel,
    undoRef,
    redoRef,
    setCanUndoState,
    setCanRedoState,
  } = useContext(CanvasContext);

  const { setActiveObject } = useContext(ActiveObjectContext);
  const { theme } = useTheme();
  const workspaceRef = useRef(null);
  const clipRectRef = useRef(null);

  // Zoom/Pan refs
  const isPanningRef = useRef(false);
  const lastPanPointRef = useRef(null);
  const spaceHeldRef = useRef(false);

  // Clipboard for copy/paste
  const clipboardRef = useRef(null);

  // Snap guides
  const activeGuidesRef = useRef([]);

  // Debounce timer for history saves
  const saveTimerRef = useRef(null);

  // History hook
  const { saveState, undo, redo, canUndo, canRedo, isRestoringRef } = useCanvasHistory({
    clipRectRef,
    artboardRef,
    setArtboardWidth,
    setArtboardHeight,
  });

  // Update canvas background when theme changes
  useEffect(() => {
    if (!canvas) return;
    // Small delay to let CSS variables update after class toggle
    const timer = setTimeout(() => {
      canvas.backgroundColor = getCanvasAreaColor();
      canvas.requestRenderAll();
    }, 50);
    return () => clearTimeout(timer);
  }, [theme, canvas]);

  // Expose undo/redo to context
  useEffect(() => {
    undoRef.current = () => {
      if (!canvas) return;
      const state = undo(canvas);
      if (state) {
        setCanUndoState(state.canUndo);
        setCanRedoState(state.canRedo);
      }
      canvas.discardActiveObject();
      setActiveObject(null);
    };
    redoRef.current = () => {
      if (!canvas) return;
      const state = redo(canvas);
      if (state) {
        setCanUndoState(state.canUndo);
        setCanRedoState(state.canRedo);
      }
      canvas.discardActiveObject();
      setActiveObject(null);
    };
  }, [canvas, undo, redo, undoRef, redoRef, setCanUndoState, setCanRedoState, setActiveObject]);

  const debouncedSave = useCallback((fabricCanvas) => {
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      const state = saveState(fabricCanvas);
      if (state) {
        setCanUndoState(state.canUndo);
        setCanRedoState(state.canRedo);
      }
    }, 300);
  }, [saveState, setCanUndoState, setCanRedoState]);

  const getRatioValue = (ratio) => {
    const [width, height] = ratio.split(":").map(Number);
    return width / height;
  };

  // Load fabric.js
  useEffect(() => {
    import("fabric").then((fabricModule) => {
      window.fabric = fabricModule.fabric;
    });
  }, []);

  // Update the shared clip rect to match artboard bounds
  const updateClipRect = useCallback((artboard) => {
    if (!artboard || !window.fabric) return;

    const abW = artboard.width * artboard.scaleX;
    const abH = artboard.height * artboard.scaleY;
    const abLeft = artboard.left - abW / 2;
    const abTop = artboard.top - abH / 2;

    if (!clipRectRef.current) {
      clipRectRef.current = new window.fabric.Rect({
        left: abLeft,
        top: abTop,
        width: abW,
        height: abH,
        absolutePositioned: true,
      });
    } else {
      clipRectRef.current.set({
        left: abLeft,
        top: abTop,
        width: abW,
        height: abH,
      });
    }
  }, []);

  // Apply clipPath to all existing user objects
  const applyClipToAllObjects = useCallback((fabricCanvas) => {
    if (!fabricCanvas || !clipRectRef.current) return;
    fabricCanvas.getObjects().forEach((obj) => {
      if (obj.name && obj.name.startsWith("__artboard")) return;
      obj.clipPath = clipRectRef.current;
    });
  }, []);

  // Create or update the artboard rect
  const createArtboard = useCallback(
    (fabricCanvas, workspaceW, workspaceH, ratio) => {
      if (!fabricCanvas || !workspaceW || !workspaceH) return;

      const existing = fabricCanvas
        .getObjects()
        .find((o) => o.name === "__artboard");
      if (existing) {
        fabricCanvas.remove(existing);
      }

      const ratioValue = getRatioValue(ratio);

      const availW = workspaceW - ARTBOARD_PADDING * 2;
      const availH = workspaceH - ARTBOARD_PADDING * 2;

      let abWidth, abHeight;
      if (availW / availH > ratioValue) {
        abHeight = availH;
        abWidth = abHeight * ratioValue;
      } else {
        abWidth = availW;
        abHeight = abWidth / ratioValue;
      }

      const artboard = new window.fabric.Rect({
        width: abWidth,
        height: abHeight,
        left: workspaceW / 2,
        top: workspaceH / 2,
        originX: "center",
        originY: "center",
        fill: "#ffffff",
        stroke: "rgba(255,255,255,0.12)",
        strokeWidth: 1,
        selectable: false,
        evented: false,
        name: "__artboard",
        shadow: new window.fabric.Shadow({
          color: "rgba(0,0,0,0.3)",
          blur: 20,
          offsetX: 0,
          offsetY: 4,
        }),
      });

      fabricCanvas.add(artboard);
      fabricCanvas.sendToBack(artboard);
      artboardRef.current = artboard;
      setArtboardWidth(abWidth);
      setArtboardHeight(abHeight);

      updateClipRect(artboard);
      applyClipToAllObjects(fabricCanvas);

      const bgImg = fabricCanvas
        .getObjects()
        .find((o) => o.name === "__artboard_bg");
      if (bgImg) {
        repositionArtboardImage(bgImg, artboard);
      }
      const overlayImg = fabricCanvas
        .getObjects()
        .find((o) => o.name === "__artboard_overlay");
      if (overlayImg) {
        repositionArtboardImage(overlayImg, artboard);
      }

      fabricCanvas.renderAll();
    },
    [artboardRef, setArtboardWidth, setArtboardHeight, updateClipRect, applyClipToAllObjects]
  );

  const repositionArtboardImage = (img, artboard) => {
    const abLeft = artboard.left - (artboard.width * artboard.scaleX) / 2;
    const abTop = artboard.top - (artboard.height * artboard.scaleY) / 2;
    const abW = artboard.width * artboard.scaleX;
    const abH = artboard.height * artboard.scaleY;

    const scaleX = abW / img.width;
    const scaleY = abH / img.height;
    const scale = Math.max(scaleX, scaleY);

    img.set({ left: abLeft, top: abTop, scaleX: scale, scaleY: scale });

    if (img.clipPath) {
      img.clipPath.set({
        left: abLeft,
        top: abTop,
        width: abW,
        height: abH,
      });
    }
  };

  // --- Zoom helpers ---
  const handleZoomIn = useCallback(() => {
    if (!canvas) return;
    const newZoom = Math.min(zoomLevel + ZOOM_STEP, MAX_ZOOM);
    const center = { x: canvas.width / 2, y: canvas.height / 2 };
    canvas.zoomToPoint(center, newZoom);
    setZoomLevel(newZoom);
    canvas.renderAll();
  }, [canvas, zoomLevel, setZoomLevel]);

  const handleZoomOut = useCallback(() => {
    if (!canvas) return;
    const newZoom = Math.max(zoomLevel - ZOOM_STEP, MIN_ZOOM);
    const center = { x: canvas.width / 2, y: canvas.height / 2 };
    canvas.zoomToPoint(center, newZoom);
    setZoomLevel(newZoom);
    canvas.renderAll();
  }, [canvas, zoomLevel, setZoomLevel]);

  const handleFitToScreen = useCallback(() => {
    if (!canvas) return;
    canvas.setViewportTransform([1, 0, 0, 1, 0, 0]);
    setZoomLevel(1);

    // Recenter artboard
    if (workspaceRef.current) {
      const workspaceW = workspaceRef.current.offsetWidth;
      const workspaceH = workspaceRef.current.offsetHeight;
      const artboard = artboardRef.current;
      if (artboard) {
        artboard.set({ left: workspaceW / 2, top: workspaceH / 2 });
        artboard.setCoords();
        updateClipRect(artboard);
        applyClipToAllObjects(canvas);

        const bgImg = canvas.getObjects().find((o) => o.name === "__artboard_bg");
        if (bgImg) repositionArtboardImage(bgImg, artboard);
        const overlayImg = canvas.getObjects().find((o) => o.name === "__artboard_overlay");
        if (overlayImg) repositionArtboardImage(overlayImg, artboard);
      }
    }
    canvas.renderAll();
  }, [canvas, setZoomLevel, artboardRef, updateClipRect, applyClipToAllObjects]);

  // Initialize Fabric.js canvas
  useEffect(() => {
    if (window.fabric && workspaceRef.current) {
      if (fabricCanvasRef?.current) {
        fabricCanvasRef?.current.dispose();
      }

      const workspaceW = workspaceRef.current.offsetWidth;
      const workspaceH = workspaceRef.current.offsetHeight;

      const fc = new window.fabric.Canvas("fabric-canvas", {
        width: workspaceW,
        height: workspaceH,
        backgroundColor: getCanvasAreaColor(),
        selection: true,
        preserveObjectStacking: true,
        controlsAboveOverlay: true,
      });

      fabricCanvasRef.current = fc;
      setCanvas(fc);
      setCanvasWidth(workspaceW);
      setCanvasHeight(workspaceH);

      // Auto-assign clipPath when any object is added
      fc.on("object:added", (e) => {
        const obj = e.target;
        if (!obj) return;
        if (obj.name && obj.name.startsWith("__artboard")) return;
        if (clipRectRef.current) {
          obj.clipPath = clipRectRef.current;
        }
      });

      // Create initial artboard
      createArtboard(fc, workspaceW, workspaceH, selectedRatio);

      // Save initial history state
      setTimeout(() => {
        const state = saveState(fc);
        if (state) {
          setCanUndoState(state.canUndo);
          setCanRedoState(state.canRedo);
        }
      }, 100);
    }
  }, []);

  // Canvas resize handler
  useEffect(() => {
    const updateCanvasSize = () => {
      if (!workspaceRef.current || !canvas) return;
      // Guard: skip if canvas was disposed (StrictMode double-mount)
      if (!canvas.lowerCanvasEl) return;

      const newWidth = workspaceRef.current.offsetWidth;
      const newHeight = workspaceRef.current.offsetHeight;

      canvas.setWidth(newWidth);
      canvas.setHeight(newHeight);
      setCanvasWidth(newWidth);
      setCanvasHeight(newHeight);

      // Only recenter artboard when not zoomed
      if (Math.abs(zoomLevel - 1) < 0.01) {
        const artboard = canvas
          .getObjects()
          .find((o) => o.name === "__artboard");
        if (artboard) {
          artboard.set({
            left: newWidth / 2,
            top: newHeight / 2,
          });
          artboard.setCoords();
          artboardRef.current = artboard;

          updateClipRect(artboard);
          applyClipToAllObjects(canvas);

          const bgImg = canvas
            .getObjects()
            .find((o) => o.name === "__artboard_bg");
          if (bgImg) {
            repositionArtboardImage(bgImg, artboard);
          }
          const overlayImg = canvas
            .getObjects()
            .find((o) => o.name === "__artboard_overlay");
          if (overlayImg) {
            repositionArtboardImage(overlayImg, artboard);
          }
        }
      }

      canvas.renderAll();
      setScreenWidth(document.getElementById("root").offsetWidth);
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);
    return () => window.removeEventListener("resize", updateCanvasSize);
  }, [
    setCanvasWidth,
    setCanvasHeight,
    canvas,
    setScreenWidth,
    artboardRef,
    updateClipRect,
    applyClipToAllObjects,
    zoomLevel,
  ]);

  // Handle aspect ratio changes
  useEffect(() => {
    if (!canvas || !canvas.lowerCanvasEl || !workspaceRef.current) return;
    const workspaceW = workspaceRef.current.offsetWidth;
    const workspaceH = workspaceRef.current.offsetHeight;
    createArtboard(canvas, workspaceW, workspaceH, selectedRatio);
  }, [selectedRatio, canvas, createArtboard]);

  // Canvas event listeners (mouse/touch for active object)
  useEffect(() => {
    if (!canvas) return;

    const handleMouseDown = (event) => {
      const activeObject = canvas.getActiveObject();
      setActiveObject(activeObject || null);
    };

    canvas.on("mouse:down", handleMouseDown);
    canvas.on("touch:start", handleMouseDown);

    return () => {
      canvas.off("mouse:down", handleMouseDown);
      canvas.off("touch:start", handleMouseDown);
    };
  }, [canvas, setActiveObject]);

  // --- Zoom (Ctrl+Scroll) and Pan (Space+Drag) ---
  useEffect(() => {
    if (!canvas) return;

    // Ctrl+Scroll zoom
    const handleWheel = (opt) => {
      const e = opt.e;
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      e.stopPropagation();

      const delta = e.deltaY;
      let newZoom = canvas.getZoom() * (1 - delta / 300);
      newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, newZoom));

      const pointer = canvas.getPointer(e, true);
      canvas.zoomToPoint({ x: pointer.x, y: pointer.y }, newZoom);
      setZoomLevel(newZoom);
      canvas.renderAll();
    };

    // Space+Drag pan
    const handleMouseDownPan = (opt) => {
      if (!spaceHeldRef.current) return;
      isPanningRef.current = true;
      lastPanPointRef.current = { x: opt.e.clientX, y: opt.e.clientY };
      canvas.defaultCursor = "grabbing";
      canvas.setCursor("grabbing");
    };

    const handleMouseMovePan = (opt) => {
      if (!isPanningRef.current || !lastPanPointRef.current) return;
      const vpt = canvas.viewportTransform;
      vpt[4] += opt.e.clientX - lastPanPointRef.current.x;
      vpt[5] += opt.e.clientY - lastPanPointRef.current.y;
      lastPanPointRef.current = { x: opt.e.clientX, y: opt.e.clientY };
      canvas.requestRenderAll();
    };

    const handleMouseUpPan = () => {
      isPanningRef.current = false;
      lastPanPointRef.current = null;
      if (spaceHeldRef.current) {
        canvas.defaultCursor = "grab";
        canvas.setCursor("grab");
      }
    };

    canvas.on("mouse:wheel", handleWheel);
    canvas.on("mouse:down", handleMouseDownPan);
    canvas.on("mouse:move", handleMouseMovePan);
    canvas.on("mouse:up", handleMouseUpPan);

    return () => {
      canvas.off("mouse:wheel", handleWheel);
      canvas.off("mouse:down", handleMouseDownPan);
      canvas.off("mouse:move", handleMouseMovePan);
      canvas.off("mouse:up", handleMouseUpPan);
    };
  }, [canvas, setZoomLevel]);

  // Space key for pan mode
  useEffect(() => {
    if (!canvas) return;

    const handleKeyDown = (e) => {
      if (e.code === "Space" && !e.repeat && !isInputFocused(e)) {
        e.preventDefault();
        spaceHeldRef.current = true;
        canvas.defaultCursor = "grab";
        canvas.setCursor("grab");
        canvas.selection = false;
        canvas.forEachObject((o) => {
          o._origEvented = o.evented;
          o.evented = false;
        });
      }
    };

    const handleKeyUp = (e) => {
      if (e.code === "Space") {
        spaceHeldRef.current = false;
        isPanningRef.current = false;
        canvas.defaultCursor = "default";
        canvas.setCursor("default");
        canvas.selection = true;
        canvas.forEachObject((o) => {
          if (o._origEvented !== undefined) {
            o.evented = o._origEvented;
            delete o._origEvented;
          }
        });
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [canvas]);

  // --- History auto-save on canvas events ---
  useEffect(() => {
    if (!canvas) return;

    const onModify = () => {
      if (!isRestoringRef.current) debouncedSave(canvas);
    };

    canvas.on("object:added", onModify);
    canvas.on("object:removed", onModify);
    canvas.on("object:modified", onModify);

    return () => {
      canvas.off("object:added", onModify);
      canvas.off("object:removed", onModify);
      canvas.off("object:modified", onModify);
    };
  }, [canvas, debouncedSave, isRestoringRef]);

  // --- Smart Guides / Snapping ---
  useEffect(() => {
    if (!canvas) return;

    const handleMoving = (opt) => {
      const obj = opt.target;
      if (!obj || (obj.name && obj.name.startsWith("__artboard"))) return;

      const result = calculateSnap(obj, canvas, artboardRef.current);
      if (result.snapDx !== 0 || result.snapDy !== 0) {
        obj.set({
          left: obj.left + result.snapDx,
          top: obj.top + result.snapDy,
        });
        obj.setCoords();
      }
      activeGuidesRef.current = result.guides;
      canvas.renderAll();
    };

    const clearGuides = () => {
      activeGuidesRef.current = [];
      canvas.renderAll();
    };

    const handleAfterRender = (opt) => {
      if (activeGuidesRef.current.length > 0) {
        drawGuides(canvas.getContext(), activeGuidesRef.current, canvas);
      }
    };

    canvas.on("object:moving", handleMoving);
    canvas.on("object:modified", clearGuides);
    canvas.on("mouse:up", clearGuides);
    canvas.on("after:render", handleAfterRender);

    return () => {
      canvas.off("object:moving", handleMoving);
      canvas.off("object:modified", clearGuides);
      canvas.off("mouse:up", clearGuides);
      canvas.off("after:render", handleAfterRender);
    };
  }, [canvas, artboardRef]);

  // --- Comprehensive keyboard shortcuts ---
  useEffect(() => {
    if (!canvas) return;

    const handleKeyDown = (e) => {
      if (isInputFocused(e) || spaceHeldRef.current) return;

      const isCtrl = e.ctrlKey || e.metaKey;

      // Delete / Backspace
      if (e.key === "Delete" || e.key === "Backspace") {
        e.preventDefault();
        removeActiveObjects(canvas, setActiveObject);
        return;
      }

      // Ctrl+A — select all user objects
      if (isCtrl && e.key === "a") {
        e.preventDefault();
        const userObjs = getUserObjects(canvas);
        if (userObjs.length === 0) return;
        canvas.discardActiveObject();
        const sel = new window.fabric.ActiveSelection(userObjs, { canvas });
        canvas.setActiveObject(sel);
        setActiveObject(sel);
        canvas.renderAll();
        return;
      }

      // Ctrl+C — copy
      if (isCtrl && e.key === "c" && !e.shiftKey) {
        e.preventDefault();
        const activeObj = canvas.getActiveObject();
        if (!activeObj) return;
        if (activeObj.name && activeObj.name.startsWith("__artboard")) return;
        activeObj.clone((cloned) => {
          clipboardRef.current = cloned;
        });
        return;
      }

      // Ctrl+V — paste
      if (isCtrl && e.key === "v" && !e.shiftKey) {
        e.preventDefault();
        if (!clipboardRef.current) return;
        clipboardRef.current.clone((cloned) => {
          cloned.set({ left: cloned.left + 20, top: cloned.top + 20 });
          if (cloned.type === "activeSelection") {
            cloned.canvas = canvas;
            cloned.forEachObject((obj) => canvas.add(obj));
            cloned.setCoords();
          } else {
            canvas.add(cloned);
          }
          clipboardRef.current = cloned;
          canvas.setActiveObject(cloned);
          setActiveObject(cloned);
          canvas.renderAll();
        });
        return;
      }

      // Ctrl+D — duplicate
      if (isCtrl && e.key === "d") {
        e.preventDefault();
        duplicateActiveObject(canvas, setActiveObject);
        return;
      }

      // Ctrl+G — group
      if (isCtrl && e.key === "g" && !e.shiftKey) {
        e.preventDefault();
        groupSelectedObjects(canvas, setActiveObject);
        return;
      }

      // Ctrl+Shift+G — ungroup
      if (isCtrl && e.key === "G" && e.shiftKey) {
        e.preventDefault();
        ungroupSelectedObjects(canvas, setActiveObject);
        return;
      }

      // Ctrl+Z — undo
      if (isCtrl && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        undoRef.current?.();
        return;
      }

      // Ctrl+Shift+Z or Ctrl+Y — redo
      if ((isCtrl && e.key === "Z" && e.shiftKey) || (isCtrl && e.key === "y")) {
        e.preventDefault();
        redoRef.current?.();
        return;
      }

      // Arrow keys — nudge
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        const activeObj = canvas.getActiveObject();
        if (!activeObj) return;
        if (activeObj.name && activeObj.name.startsWith("__artboard")) return;
        e.preventDefault();

        const step = e.shiftKey ? 10 : 1;
        switch (e.key) {
          case "ArrowUp":
            activeObj.set("top", activeObj.top - step);
            break;
          case "ArrowDown":
            activeObj.set("top", activeObj.top + step);
            break;
          case "ArrowLeft":
            activeObj.set("left", activeObj.left - step);
            break;
          case "ArrowRight":
            activeObj.set("left", activeObj.left + step);
            break;
        }
        activeObj.setCoords();
        canvas.renderAll();
        // Trigger modified for undo history
        canvas.fire("object:modified", { target: activeObj });
        return;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [canvas, setActiveObject, undoRef, redoRef]);

  return (
    <div
      ref={(el) => {
        workspaceRef.current = el;
        canvasRef.current = el;
      }}
      className="flex-1 min-w-0 bg-canvas-area overflow-hidden relative"
    >
      <canvas id="fabric-canvas" />

      {/* Floating Zoom Toolbar */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 bg-card/90 backdrop-blur-sm border border-border rounded-lg px-2 py-1 shadow-lg">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleZoomOut}
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Zoom out</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 px-2 text-xs font-mono min-w-[48px]"
              onClick={handleFitToScreen}
            >
              {Math.round(zoomLevel * 100)}%
            </Button>
          </TooltipTrigger>
          <TooltipContent>Fit to screen</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleZoomIn}
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Zoom in</TooltipContent>
        </Tooltip>

        <div className="w-px h-5 bg-border mx-0.5" />

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleFitToScreen}
            >
              <Maximize className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Reset view</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
}

export default CanvasWorkspace;
