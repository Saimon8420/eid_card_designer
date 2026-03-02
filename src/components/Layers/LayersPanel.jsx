import React, { useState, useEffect, useContext, useCallback } from "react";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import { getUserObjects } from "@/lib/canvas-utils";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";
import {
  Eye,
  EyeOff,
  Lock,
  Unlock,
  ChevronUp,
  ChevronDown,
  Square,
  Circle,
  Triangle,
  Type,
  Image,
  Group,
  Spline,
  Layers,
} from "lucide-react";

const typeIconMap = {
  rect: Square,
  circle: Circle,
  triangle: Triangle,
  "i-text": Type,
  textbox: Type,
  text: Type,
  image: Image,
  group: Group,
  path: Spline,
};

function getObjectIcon(obj) {
  const Icon = typeIconMap[obj.type] || Square;
  return Icon;
}

function getObjectName(obj, index) {
  if (obj.name && !obj.name.startsWith("__artboard")) return obj.name;
  const typeName = obj.type || "object";
  return `${typeName.charAt(0).toUpperCase() + typeName.slice(1)} ${index + 1}`;
}

const LayersPanel = React.memo(() => {
  const { canvas, artboardRef } = useContext(CanvasContext);
  const { activeObject, setActiveObject } = useContext(ActiveObjectContext);
  const [objects, setObjects] = useState([]);

  const refreshObjects = useCallback(() => {
    if (!canvas) return;
    const userObjs = getUserObjects(canvas);
    // Reverse so top-most (front) is listed first (like Figma)
    setObjects([...userObjs].reverse());
  }, [canvas]);

  useEffect(() => {
    if (!canvas) return;
    refreshObjects();

    const events = [
      "object:added",
      "object:removed",
      "object:modified",
      "selection:created",
      "selection:updated",
      "selection:cleared",
    ];
    events.forEach((evt) => canvas.on(evt, refreshObjects));
    return () => events.forEach((evt) => canvas.off(evt, refreshObjects));
  }, [canvas, refreshObjects]);

  const handleSelect = useCallback((obj) => {
    if (!canvas) return;
    canvas.setActiveObject(obj);
    setActiveObject(obj);
    canvas.renderAll();
  }, [canvas, setActiveObject]);

  const toggleVisibility = useCallback((obj) => {
    obj.set("visible", !obj.visible);
    canvas.renderAll();
    refreshObjects();
  }, [canvas, refreshObjects]);

  const toggleLock = useCallback((obj) => {
    const locked = !obj.selectable;
    obj.set({
      selectable: !locked,
      evented: !locked,
      lockMovementX: locked,
      lockMovementY: locked,
      lockRotation: locked,
      lockScalingX: locked,
      lockScalingY: locked,
    });
    if (locked) {
      // Unlocking
      obj.set({ selectable: true, evented: true });
    } else {
      // Locking
      obj.set({ selectable: false, evented: false });
      if (canvas.getActiveObject() === obj) {
        canvas.discardActiveObject();
        setActiveObject(null);
      }
    }
    canvas.renderAll();
    refreshObjects();
  }, [canvas, setActiveObject, refreshObjects]);

  const moveUp = useCallback((obj) => {
    if (!canvas) return;
    obj.bringForward();
    // Keep artboard at bottom
    const artboard = artboardRef.current;
    if (artboard) canvas.sendToBack(artboard);
    const bgImg = canvas.getObjects().find((o) => o.name === "__artboard_bg");
    if (bgImg && artboard) {
      bgImg.moveTo(canvas.getObjects().indexOf(artboard) + 1);
    }
    canvas.renderAll();
    refreshObjects();
  }, [canvas, artboardRef, refreshObjects]);

  const moveDown = useCallback((obj) => {
    if (!canvas) return;
    obj.sendBackwards();
    // Keep artboard at bottom
    const artboard = artboardRef.current;
    if (artboard) canvas.sendToBack(artboard);
    const bgImg = canvas.getObjects().find((o) => o.name === "__artboard_bg");
    if (bgImg && artboard) {
      bgImg.moveTo(canvas.getObjects().indexOf(artboard) + 1);
    }
    canvas.renderAll();
    refreshObjects();
  }, [canvas, artboardRef, refreshObjects]);

  if (objects.length === 0) {
    return (
      <div className="py-4 text-center">
        <Layers className="h-5 w-5 mx-auto mb-2 text-muted-foreground/50" />
        <p className="text-xs text-muted-foreground">No objects on canvas</p>
      </div>
    );
  }

  return (
    <div className="space-y-0.5">
      {objects.map((obj, idx) => {
        const Icon = getObjectIcon(obj);
        const isActive = activeObject === obj;
        const isVisible = obj.visible !== false;
        const isLocked = !obj.selectable;

        return (
          <div
            key={obj.__uid || idx}
            className={`flex items-center gap-1.5 px-2 py-1 rounded-md cursor-pointer text-xs transition-colors ${
              isActive
                ? "bg-accent text-accent-foreground"
                : "hover:bg-muted/50"
            }`}
            onClick={() => !isLocked && handleSelect(obj)}
          >
            <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span className="flex-1 truncate">
              {getObjectName(obj, objects.length - 1 - idx)}
            </span>

            <div className="flex items-center gap-0.5">
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-5 w-5"
                    onClick={(e) => {
                      e.stopPropagation();
                      moveUp(obj);
                    }}
                  >
                    <ChevronUp className="h-3 w-3" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">Move forward</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-5 w-5"
                    onClick={(e) => {
                      e.stopPropagation();
                      moveDown(obj);
                    }}
                  >
                    <ChevronDown className="h-3 w-3" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">Move backward</TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-5 w-5"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleVisibility(obj);
                    }}
                  >
                    {isVisible ? (
                      <Eye className="h-3 w-3" />
                    ) : (
                      <EyeOff className="h-3 w-3 text-muted-foreground/50" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">
                  {isVisible ? "Hide" : "Show"}
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-5 w-5"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLock(obj);
                    }}
                  >
                    {isLocked ? (
                      <Lock className="h-3 w-3 text-muted-foreground/50" />
                    ) : (
                      <Unlock className="h-3 w-3" />
                    )}
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="left">
                  {isLocked ? "Unlock" : "Lock"}
                </TooltipContent>
              </Tooltip>
            </div>
          </div>
        );
      })}
    </div>
  );
});

LayersPanel.displayName = "LayersPanel";

export default LayersPanel;
