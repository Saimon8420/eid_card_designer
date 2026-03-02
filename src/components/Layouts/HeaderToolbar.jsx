import React, { useContext, useCallback } from "react";
import { Download, Moon, PanelLeft, PanelRight, Sun, Undo2, Redo2 } from "lucide-react";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../ui/tooltip";
import { Separator } from "../ui/separator";
import OpenContext from "../Context/openContext/OpenContext";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import { ObjectShortcut } from "../ObjectShortcut";
import { useTheme } from "@/hooks/useTheme";

const aspectRatios = [
  { value: "1:1", label: "Square (1:1)" },
  { value: "4:3", label: "Standard (4:3)" },
  { value: "3:2", label: "Classic (3:2)" },
  { value: "16:9", label: "Widescreen (16:9)" },
  { value: "9:16", label: "Portrait (9:16)" },
  { value: "21:9", label: "Ultrawide (21:9)" },
  { value: "32:9", label: "Super Ultrawide (32:9)" },
  { value: "1.85:1", label: "Cinema Standard (1.85:1)" },
  { value: "2.39:1", label: "Anamorphic Widescreen (2.39:1)" },
  { value: "2.76:1", label: "Ultra Panavision 70 (2.76:1)" },
  { value: "5:4", label: "Large Format (5:4)" },
  { value: "7:5", label: "Artistic Format (7:5)" },
  { value: "11:8.5", label: "Letter Size (11:8.5)" },
  { value: "3:4", label: "Portrait (3:4)" },
  { value: "1.91:1", label: "Facebook Ads (1.91:1)" },
];

const HeaderToolbar = React.memo(({ selectedRatio, onRatioChange }) => {
  const {
    sidebarVisible,
    setSidebarVisible,
    rightPanelVisible,
    setRightPanelVisible,
    setActiveModal,
  } = useContext(OpenContext);

  const { undoRef, redoRef, canUndoState, canRedoState } = useContext(CanvasContext);
  const { theme, toggleTheme } = useTheme();

  const handleUndo = useCallback(() => undoRef.current?.(), [undoRef]);
  const handleRedo = useCallback(() => redoRef.current?.(), [redoRef]);

  const toggleSidebar = useCallback(() => {
    setSidebarVisible((prev) => !prev);
  }, [setSidebarVisible]);

  const toggleRightPanel = useCallback(() => {
    setRightPanelVisible((prev) => !prev);
  }, [setRightPanelVisible]);

  const openExport = useCallback(() => {
    setActiveModal("capture");
  }, [setActiveModal]);

  return (
    <div className="h-12 bg-card border-b border-border flex items-center px-3 gap-2 shrink-0">
      {/* Left: Toggle sidebar + Logo */}
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={toggleSidebar}
          >
            <PanelLeft className="h-4 w-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Toggle sidebar</TooltipContent>
      </Tooltip>

      <span className="text-sm font-semibold mr-2 hidden sm:block">
        React Canvas
      </span>

      <Separator orientation="vertical" className="h-6" />

      {/* Center: Object shortcuts + Undo/Redo */}
      <div className="flex-1 flex items-center gap-1 overflow-x-auto px-2">
        <ObjectShortcut value="header" />

        <div className="w-px h-5 bg-border mx-1" />

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleUndo}
              disabled={!canUndoState}
            >
              <Undo2 className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Undo (Ctrl+Z)</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={handleRedo}
              disabled={!canRedoState}
            >
              <Redo2 className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Redo (Ctrl+Shift+Z)</TooltipContent>
        </Tooltip>
      </div>

      <Separator orientation="vertical" className="h-6" />

      {/* Right: Theme toggle + Aspect ratio + Export + Toggle right panel */}
      <div className="flex items-center gap-1">
        {/* Theme Toggle */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={toggleTheme}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            {theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          </TooltipContent>
        </Tooltip>

        <Select onValueChange={onRatioChange} value={selectedRatio}>
          <SelectTrigger className="w-[160px] h-8 text-xs">
            <SelectValue placeholder="Aspect ratio" />
          </SelectTrigger>
          <SelectContent>
            {aspectRatios.map((ratio) => (
              <SelectItem
                key={ratio.value}
                value={ratio.value}
                className="text-xs"
              >
                {ratio.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={openExport}
            >
              <Download className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Export</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={toggleRightPanel}
            >
              <PanelRight className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Toggle properties</TooltipContent>
        </Tooltip>
      </div>
    </div>
  );
});

HeaderToolbar.displayName = 'HeaderToolbar';

export default HeaderToolbar;
