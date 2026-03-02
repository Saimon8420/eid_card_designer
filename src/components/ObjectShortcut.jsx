import React, { useCallback, useContext } from "react";
import CanvasContext from "./Context/canvasContext/CanvasContext";
import ActiveObjectContext from "./Context/activeObject/ObjectContext";
import {
  removeActiveObjects,
  duplicateActiveObject,
  groupSelectedObjects,
  ungroupSelectedObjects,
} from "@/lib/canvas-utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./ui/tooltip";
import { Button } from "./ui/button";
import {
  BringToFront,
  CopyPlus,
  GroupIcon,
  SquareX,
  Trash2,
  UngroupIcon,
} from "lucide-react";

export const ObjectShortcut = React.memo(({ value }) => {
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject, activeObject } = useContext(ActiveObjectContext);

  const handleGroup = useCallback(() => {
    groupSelectedObjects(canvas, setActiveObject);
  }, [canvas, setActiveObject]);

  const handleUngroup = useCallback(() => {
    ungroupSelectedObjects(canvas, setActiveObject);
  }, [canvas, setActiveObject]);

  const bringToFront = useCallback(() => {
    if (activeObject && canvas) {
      activeObject.bringToFront();
      const artboard = canvas.getObjects().find((o) => o.name === "__artboard");
      if (artboard) canvas.sendToBack(artboard);
      const bgImg = canvas.getObjects().find((o) => o.name === "__artboard_bg");
      if (bgImg) {
        const artboardIndex = canvas.getObjects().indexOf(artboard);
        bgImg.moveTo(artboardIndex + 1);
      }
      canvas.renderAll();
    }
  }, [activeObject, canvas]);

  const handleRemove = useCallback(() => {
    removeActiveObjects(canvas, setActiveObject);
  }, [canvas, setActiveObject]);

  const handleDuplicate = useCallback(() => {
    duplicateActiveObject(canvas, setActiveObject, 30, 0);
  }, [canvas, setActiveObject]);

  const clearCanvas = useCallback(() => {
    if (!canvas) return;
    const toRemove = canvas.getObjects().filter(
      (o) => !o.name || !o.name.startsWith("__artboard")
    );
    toRemove.forEach((o) => canvas.remove(o));
    canvas.discardActiveObject();
    setActiveObject(null);
    canvas.renderAll();
  }, [canvas, setActiveObject]);

  const isHeader = value === "header";

  return (
    <div className={`flex items-center ${isHeader ? "gap-0.5" : "gap-2"}`}>
      {[
        { icon: GroupIcon, label: "Group", onClick: handleGroup, tip: "Group selected objects" },
        { icon: UngroupIcon, label: "Ungroup", onClick: handleUngroup, tip: "Ungroup selected objects" },
        { icon: CopyPlus, label: "Duplicate", onClick: handleDuplicate, tip: "Duplicate selected objects" },
        { icon: BringToFront, label: "Front", onClick: bringToFront, tip: "Bring to front" },
        { icon: Trash2, label: "Remove", onClick: handleRemove, tip: "Remove selected" },
        { icon: SquareX, label: "Clear", onClick: clearCanvas, tip: "Clear canvas" },
      ].map(({ icon: Icon, label, onClick, tip }) => (
        <Tooltip key={label}>
          <TooltipTrigger asChild>
            {isHeader ? (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={onClick}
              >
                <Icon className="h-3.5 w-3.5" />
              </Button>
            ) : (
              <Button variant="outline" size="sm" className="gap-1" onClick={onClick}>
                <Icon className="h-3.5 w-3.5" />
                <span className="text-[10px] font-bold">{label}</span>
              </Button>
            )}
          </TooltipTrigger>
          <TooltipContent side="bottom">
            <p>{tip}</p>
          </TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
});

ObjectShortcut.displayName = 'ObjectShortcut';
