import { useRef, useCallback } from "react";

const MAX_HISTORY = 50;
const CUSTOM_PROPS = ["name", "clipPath", "selectable", "evented", "shadow"];

export function useCanvasHistory({ clipRectRef, artboardRef, setArtboardWidth, setArtboardHeight }) {
  const historyRef = useRef([]);
  const pointerRef = useRef(-1);
  const isRestoringRef = useRef(false);

  const saveState = useCallback((canvas) => {
    if (!canvas || isRestoringRef.current) return;

    const json = canvas.toJSON(CUSTOM_PROPS);
    // Truncate any future states
    historyRef.current = historyRef.current.slice(0, pointerRef.current + 1);
    historyRef.current.push(JSON.stringify(json));

    // Cap history size
    if (historyRef.current.length > MAX_HISTORY) {
      historyRef.current.shift();
    }
    pointerRef.current = historyRef.current.length - 1;

    return {
      canUndo: pointerRef.current > 0,
      canRedo: false,
    };
  }, []);

  const restoreState = useCallback((canvas, jsonStr) => {
    if (!canvas || !jsonStr) return;
    isRestoringRef.current = true;

    const json = JSON.parse(jsonStr);
    canvas.loadFromJSON(json, () => {
      // Re-find artboard and rebuild clip system
      const artboard = canvas.getObjects().find((o) => o.name === "__artboard");
      if (artboard) {
        artboard.set({ selectable: false, evented: false });
        canvas.sendToBack(artboard);
        artboardRef.current = artboard;
        setArtboardWidth(artboard.width * artboard.scaleX);
        setArtboardHeight(artboard.height * artboard.scaleY);

        // Recreate/update clipRect
        const abW = artboard.width * artboard.scaleX;
        const abH = artboard.height * artboard.scaleY;
        const abLeft = artboard.left - abW / 2;
        const abTop = artboard.top - abH / 2;

        if (clipRectRef.current) {
          clipRectRef.current.set({ left: abLeft, top: abTop, width: abW, height: abH });
        } else if (window.fabric) {
          clipRectRef.current = new window.fabric.Rect({
            left: abLeft, top: abTop, width: abW, height: abH,
            absolutePositioned: true,
          });
        }

        // Re-apply clipPaths to user objects
        canvas.getObjects().forEach((obj) => {
          if (obj.name && obj.name.startsWith("__artboard")) return;
          if (clipRectRef.current) {
            obj.clipPath = clipRectRef.current;
          }
        });

        // Fix z-order: artboard at bottom, bg at index 1
        canvas.sendToBack(artboard);
        const bgImg = canvas.getObjects().find((o) => o.name === "__artboard_bg");
        if (bgImg) {
          const artIdx = canvas.getObjects().indexOf(artboard);
          bgImg.moveTo(artIdx + 1);
        }
      }

      canvas.renderAll();
      isRestoringRef.current = false;
    });
  }, [artboardRef, clipRectRef, setArtboardWidth, setArtboardHeight]);

  const undo = useCallback((canvas) => {
    if (pointerRef.current <= 0) return { canUndo: false, canRedo: true };
    pointerRef.current -= 1;
    restoreState(canvas, historyRef.current[pointerRef.current]);
    return {
      canUndo: pointerRef.current > 0,
      canRedo: pointerRef.current < historyRef.current.length - 1,
    };
  }, [restoreState]);

  const redo = useCallback((canvas) => {
    if (pointerRef.current >= historyRef.current.length - 1) return { canUndo: true, canRedo: false };
    pointerRef.current += 1;
    restoreState(canvas, historyRef.current[pointerRef.current]);
    return {
      canUndo: pointerRef.current > 0,
      canRedo: pointerRef.current < historyRef.current.length - 1,
    };
  }, [restoreState]);

  const canUndo = useCallback(() => pointerRef.current > 0, []);
  const canRedo = useCallback(() => pointerRef.current < historyRef.current.length - 1, []);

  return { saveState, undo, redo, canUndo, canRedo, isRestoringRef };
}
