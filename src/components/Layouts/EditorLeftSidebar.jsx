import React, { useContext, lazy, Suspense, useCallback, useRef } from "react";
import {
  LayoutGrid,
  Sparkles,
  Brush,
  Type,
  Upload,
} from "lucide-react";
import { motion } from "motion/react";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import OpenContext from "../Context/openContext/OpenContext";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import IslamicElementsPanel from "../EachComponent/IslamicElementsPanel";
import IllustrationsPanel from "../EachComponent/IllustrationsPanel";
import GreetingsPanel from "../EachComponent/GreetingsPanel";
import TemplateSwitcher from "../EachComponent/TemplateSwitcher";
import { getArtboardCenter } from "@/lib/canvas-utils";

const UploadImage = lazy(() => import("../EachComponent/UploadImage"));

const iconRailItems = [
  { id: "templates", icon: LayoutGrid, label: "Templates" },
  { id: "elements", icon: Sparkles, label: "Elements" },
  { id: "illustrations", icon: Brush, label: "Illustrations" },
  { id: "text", icon: Type, label: "Greetings" },
  { id: "images", icon: Upload, label: "Images" },
];

const PanelSkeleton = () => (
  <div className="space-y-3 p-3">
    {[...Array(6)].map((_, i) => (
      <div key={i} className="h-8 bg-muted animate-pulse rounded-md" />
    ))}
  </div>
);

const EditorLeftSidebar = React.memo(() => {
  const { leftSidebarTab, setLeftSidebarTab, sidebarVisible } =
    useContext(OpenContext);
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject } = useContext(ActiveObjectContext);
  const lastClickRef = useRef(0);

  const handleTabClick = useCallback(
    (tabId) => {
      const now = Date.now();
      if (now - lastClickRef.current < 150) return;
      lastClickRef.current = now;

      setLeftSidebarTab((prev) => (prev === tabId ? null : tabId));
    },
    [setLeftSidebarTab]
  );

  const addText = useCallback(() => {
    if (canvas && window.fabric) {
      const center = getArtboardCenter(canvas);
      const text = new window.fabric.IText("Your text here", {
        left: center.left,
        top: center.top,
        originX: "center",
        originY: "center",
        fontFamily: "Poppins",
        fontSize: 24,
        fill: "#c8a84e",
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
      {/* Icon Rail — Arabian themed */}
      <div className="w-14 parchment-card border-r border-sidebar-border flex flex-col items-center py-3 gap-1 shrink-0 relative">
        {iconRailItems.map((item) => {
          const Icon = item.icon;
          const isActive = leftSidebarTab === item.id;
          return (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`h-10 w-10 rounded-lg transition-colors ${
                    isActive
                      ? "bg-secondary/15 text-secondary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/5"
                  }`}
                  onClick={() => handleTabClick(item.id)}
                >
                  <Icon className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          );
        })}

        {/* Active indicator */}
        {leftSidebarTab && (
          <motion.div
            layoutId="sidebar-indicator"
            className="absolute left-0 w-[3px] h-5 bg-secondary rounded-r-full"
            style={{
              top: `${12 + iconRailItems.findIndex((i) => i.id === leftSidebarTab) * 44 + 10}px`,
            }}
            transition={{ type: "spring", stiffness: 500, damping: 35 }}
          />
        )}

        <Separator className="my-1 w-8" />

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/5"
              onClick={addText}
            >
              <Type className="h-5 w-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="right">Add Custom Text</TooltipContent>
        </Tooltip>
      </div>

      {/* Content Panel */}
      <div
        className="bg-card border-r border-sidebar-border flex flex-col overflow-hidden transition-[width] duration-200 ease-out"
        style={{ width: isPanelOpen ? 240 : 0 }}
      >
        <div className="w-60 flex flex-col h-full">
          <div className="px-3 py-2 border-b border-border shrink-0 relative">
            <h3 className="text-xs font-semibold text-secondary uppercase tracking-wider whitespace-nowrap">
              {leftSidebarTab === "templates" && "Templates"}
              {leftSidebarTab === "elements" && "Islamic Elements"}
              {leftSidebarTab === "illustrations" && "Illustrations"}
              {leftSidebarTab === "text" && "Greetings"}
              {leftSidebarTab === "images" && "Upload Image"}
            </h3>
            <div className="absolute bottom-0 left-3 right-3 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
          </div>

          <ScrollArea className="flex-1">
            <div className="p-2">
              {leftSidebarTab === "templates" && <TemplateSwitcher />}
              {leftSidebarTab === "elements" && <IslamicElementsPanel />}
              {leftSidebarTab === "illustrations" && <IllustrationsPanel />}
              {leftSidebarTab === "text" && <GreetingsPanel />}
              {leftSidebarTab === "images" && (
                <Suspense fallback={<PanelSkeleton />}>
                  <UploadImage />
                </Suspense>
              )}
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  );
});

EditorLeftSidebar.displayName = "EditorLeftSidebar";

export default EditorLeftSidebar;
