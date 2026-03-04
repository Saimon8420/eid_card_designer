import { useContext, useCallback } from "react";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import { templates } from "@/data/templates";
import { islamicAssets } from "@/data/islamic-assets";
import { illustrations } from "@/data/illustrations";
import { loadSvgOverlays } from "@/lib/canvas-utils";
import { OCCASIONS, CATEGORIES } from "@/data/constants";

function getCanvasAreaColor() {
  const style = getComputedStyle(document.documentElement);
  const hsl = style.getPropertyValue("--canvas-area").trim();
  return hsl ? `hsl(${hsl})` : "#1e1e22";
}

const ARTBOARD_PADDING = 60;

const TemplateSwitcher = () => {
  const { canvas, artboardRef, setArtboardWidth, setArtboardHeight } =
    useContext(CanvasContext);
  const { setActiveObject } = useContext(ActiveObjectContext);

  const getOccasionLabel = (id) =>
    OCCASIONS.find((o) => o.id === id)?.label || id;

  const loadTemplate = useCallback(
    (template) => {
      if (!canvas) return;

      canvas.discardActiveObject();
      setActiveObject(null);

      const json = template.canvasJSON;

      canvas.loadFromJSON(json, () => {
        const artboard = canvas
          .getObjects()
          .find((o) => o.name === "__artboard");
        if (artboard) {
          artboard.set({ selectable: false, evented: false });

          // Scale to fit workspace
          const canvasEl = canvas.lowerCanvasEl;
          if (canvasEl) {
            const workspaceW = canvasEl.width;
            const workspaceH = canvasEl.height;
            const availW = workspaceW - ARTBOARD_PADDING * 2;
            const availH = workspaceH - ARTBOARD_PADDING * 2;

            const origW = artboard.width * artboard.scaleX;
            const origH = artboard.height * artboard.scaleY;
            const ratio = origW / origH;

            let fitW, fitH;
            if (availW / availH > ratio) {
              fitH = availH;
              fitW = fitH * ratio;
            } else {
              fitW = availW;
              fitH = fitW / ratio;
            }

            const scaleFactor = fitW / origW;
            const centerX = workspaceW / 2;
            const centerY = workspaceH / 2;
            const origCenterX = artboard.left;
            const origCenterY = artboard.top;

            canvas.getObjects().forEach((obj) => {
              const dx = obj.left - origCenterX;
              const dy = obj.top - origCenterY;
              obj.set({
                left: centerX + dx * scaleFactor,
                top: centerY + dy * scaleFactor,
                scaleX: (obj.scaleX || 1) * scaleFactor,
                scaleY: (obj.scaleY || 1) * scaleFactor,
              });
              obj.setCoords();
            });

            artboard.set({ left: centerX, top: centerY });
            artboardRef.current = artboard;
            setArtboardWidth(artboard.width * artboard.scaleX);
            setArtboardHeight(artboard.height * artboard.scaleY);

            // Load SVG illustration overlays if template has them
            if (template.svgOverlays) {
              const resolved = template.svgOverlays.map((o) => ({
                ...o,
                svg: [...islamicAssets, ...illustrations].find((a) => a.id === o.assetId)?.svg,
              }));
              loadSvgOverlays(canvas, resolved, scaleFactor, centerX, centerY);
            }
          }

          artboard.shadow = new window.fabric.Shadow({
            color: "rgba(0,0,0,0.3)",
            blur: 20,
            offsetX: 0,
            offsetY: 4,
          });

          canvas.sendToBack(artboard);
        }

        canvas.backgroundColor = getCanvasAreaColor();
        canvas.renderAll();
      });
    },
    [canvas, artboardRef, setArtboardWidth, setArtboardHeight, setActiveObject]
  );

  return (
    <div className="space-y-1.5">
      {templates.map((template) => (
        <button
          key={template.id}
          onClick={() => loadTemplate(template)}
          className="w-full rounded-md border border-border overflow-hidden hover:border-primary transition-colors cursor-pointer text-left"
        >
          <div
            className="h-20 w-full flex items-center justify-center"
            style={{ backgroundColor: template.color }}
          >
            <span
              className="text-xs font-semibold opacity-80"
              style={{
                color:
                  template.color === "#ffffff" ? "#0d3320" : "#d4a843",
              }}
            >
              {template.name}
            </span>
          </div>
          <div className="p-2">
            <p className="text-[11px] font-medium">{template.name}</p>
            <p className="text-[10px] text-muted-foreground">
              {getOccasionLabel(template.occasion)}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
};

export default TemplateSwitcher;
