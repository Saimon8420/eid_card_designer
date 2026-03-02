import React, { useContext, lazy, Suspense, useCallback } from "react";
import {
  Shapes,
  Store,
  Upload,
  Type,
} from "lucide-react";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { BlurFade } from "../ui/blur-fade";
import OpenContext from "../Context/openContext/OpenContext";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import AddShapes from "./AddShapes";
import { getArtboardCenter } from "@/lib/canvas-utils";

const AllIconsPage = lazy(() => import("../EachComponent/Icons/AllIcons"));
const UploadImage = lazy(() => import("../EachComponent/UploadImage"));

const iconRailItems = [
  { id: "shapes", icon: Shapes, label: "Shapes" },
  { id: "icons", icon: Store, label: "Icons" },
  { id: "images", icon: Upload, label: "Images" },
];

const PanelSkeleton = () => (
  <div className="space-y-3 p-3">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="h-8 bg-muted animate-pulse rounded-md" />
    ))}
  </div>
);

const LeftSidebar = React.memo(() => {
  const { leftSidebarTab, setLeftSidebarTab, sidebarVisible } = useContext(OpenContext);
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject } = useContext(ActiveObjectContext);

  const handleTabClick = useCallback((tabId) => {
    setLeftSidebarTab((prev) => (prev === tabId ? null : tabId));
  }, [setLeftSidebarTab]);

  const addText = useCallback(() => {
    if (canvas && window.fabric) {
      const center = getArtboardCenter(canvas);
      const text = new window.fabric.IText("Editable Text", {
        left: center.left,
        top: center.top,
        originX: "center",
        originY: "center",
        fontFamily: "Poppins",
        fontSize: 16,
      });
      canvas.add(text);
      canvas.setActiveObject(text);
      setActiveObject(text);
      canvas.renderAll();
    }
  }, [canvas, setActiveObject]);

  if (!sidebarVisible) return null;

  const isPanelOpen = leftSidebarTab !== null;

  return (
    <div className="flex h-full shrink-0">
      {/* Icon Rail - always visible */}
      <div className="w-14 bg-sidebar border-r border-sidebar-border flex flex-col items-center py-3 gap-1 shrink-0">
        {iconRailItems.map((item) => {
          const Icon = item.icon;
          const isActive = leftSidebarTab === item.id;
          return (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-10 w-10 rounded-lg relative ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  onClick={() => handleTabClick(item.id)}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-primary rounded-r" />
                  )}
                  <Icon className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          );
        })}

        <Separator className="my-1 w-8" />

        {/* Quick add text */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-lg text-muted-foreground hover:text-foreground"
              onClick={addText}
            >
              <Type className="h-5 w-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">Add Text</TooltipContent>
        </Tooltip>
      </div>

      {/* Content Panel - only visible when a tab is active */}
      {isPanelOpen && (
        <div className="w-60 bg-card border-r border-sidebar-border flex flex-col animate-slide-in-left">
          <div className="px-3 py-2 border-b border-border">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              {leftSidebarTab === "shapes" && "Shapes & Text"}
              {leftSidebarTab === "icons" && "Icons"}
              {leftSidebarTab === "images" && "Upload Image"}
            </h3>
          </div>

          <ScrollArea className="flex-1">
            <BlurFade key={leftSidebarTab} duration={0.3} delay={0.05} direction="up">
              <div className="p-2">
                {leftSidebarTab === "shapes" && <AddShapes />}

                {leftSidebarTab === "icons" && (
                  <Suspense fallback={<PanelSkeleton />}>
                    <AllIconsPage />
                  </Suspense>
                )}

                {leftSidebarTab === "images" && (
                  <Suspense fallback={<PanelSkeleton />}>
                    <UploadImage />
                  </Suspense>
                )}
              </div>
            </BlurFade>
          </ScrollArea>
        </div>
      )}
    </div>
  );
});

LeftSidebar.displayName = 'LeftSidebar';

export default LeftSidebar;
