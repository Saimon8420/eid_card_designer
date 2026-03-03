import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { Trash2 } from "lucide-react";
import FlipCustomization from "./Customization/FlipCustomization";
import RotateCustomization from "./Customization/RotateCustomization";
import SkewCustomization from "./Customization/SkewCustomization";
import ShadowCustomization from "./Customization/ShadowCustomization";
import TextCustomization from "./Customization/TextCustomization";
import AddImageIntoShape from "./Customization/AddImageIntoShape";
import ScaleObjects from "./Customization/ScaleObjects";
import ApplyColor from "./ApplyColor";
import OpacityCustomization from "./Customization/OpacityCustomization";
import StrokeCustomization from "./Customization/StrokeCustomization";
import { useContext } from "react";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import PositionCustomization from "./Customization/PositionCustomization";
import CollapsibleComponent from "./Customization/CollapsibleComponent";
import ImageCustomization from "./Customization/ImageCustomization";
import SelectObjectFromGroup from "./Customization/SelectObjectFromGroup";
import LockObject from "./Customization/LockObject";
import { removeActiveObjects } from "@/lib/canvas-utils";

const CustomizeShape = () => {
  const { canvas } = useContext(CanvasContext);
  const { activeObject, setActiveObject } = useContext(ActiveObjectContext);
  const activeObjectType = activeObject?.type;
  const hasClipPath = !!activeObject?.clipPath;
  const customClipPath = activeObject?.isClipPath;

  if (!activeObject) {
    return (
      <p className="text-sm text-muted-foreground py-4 text-center">
        Select an object to edit its properties
      </p>
    );
  }

  const handleDelete = () => {
    if (canvas && activeObject) {
      removeActiveObjects(canvas, setActiveObject);
    }
  };

  return (
    <div className="space-y-1 min-w-0 overflow-hidden">
      {/* Actions Bar */}
      <div className="flex items-center justify-between py-1">
        <span className="text-xs font-medium text-muted-foreground">
          {activeObjectType === "group" ? "Group" : activeObjectType === "i-text" ? "Text" : activeObjectType === "image" ? "Image" : "Shape"}
        </span>
        <div className="flex items-center gap-1">
          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <span><LockObject /></span>
              </TooltipTrigger>
              <TooltipContent side="bottom"><p>Lock / Unlock</p></TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <TooltipProvider delayDuration={300}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  onClick={handleDelete}
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom"><p>Delete</p></TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>

      <Separator />

      {/* Transform — hidden for groups */}
      {activeObjectType !== "group" && (
        <>
          <CollapsibleComponent text="Transform" defaultOpen={true}>
            <div className="space-y-3 py-2">
              <PositionCustomization />
              <Separator />
              <ScaleObjects />
              <Separator />
              <RotateCustomization />
              <Separator />
              <FlipCustomization />
              <Separator />
              <SkewCustomization />
            </div>
          </CollapsibleComponent>
          <Separator />
        </>
      )}

      {/* Appearance — always shown, content varies */}
      <CollapsibleComponent text="Appearance" defaultOpen={true}>
        <div className="space-y-3 py-2">
          {activeObjectType !== "image" && !hasClipPath && !customClipPath && (
            <>
              <ApplyColor />
              <Separator />
            </>
          )}

          {!customClipPath && (
            <>
              <StrokeCustomization />
              <Separator />
            </>
          )}

          <OpacityCustomization />
          <Separator />
          <ShadowCustomization />
        </div>
      </CollapsibleComponent>

      <Separator />

      {/* Text — i-text only */}
      {activeObjectType === "i-text" && (
        <>
          <CollapsibleComponent text="Text" defaultOpen={true}>
            <div className="py-2">
              <TextCustomization />
            </div>
          </CollapsibleComponent>
          <Separator />
        </>
      )}

      {/* Image & Fill — always shown */}
      <CollapsibleComponent text="Image & Fill" defaultOpen={false}>
        <div className="space-y-3 py-2">
          <AddImageIntoShape />
          {(activeObjectType === "image" || hasClipPath) && (
            <>
              <Separator />
              <ImageCustomization />
            </>
          )}
        </div>
      </CollapsibleComponent>

      {/* SelectObjectFromGroup — groups only */}
      {activeObjectType === "group" && (
        <>
          <Separator />
          <SelectObjectFromGroup />
        </>
      )}
    </div>
  );
};

export default CustomizeShape;
