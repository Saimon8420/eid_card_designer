import React, { useContext, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Download,
  Moon,
  PanelLeft,
  PanelRight,
  Sun,
  Undo2,
  Redo2,
} from "lucide-react";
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
import { CARD_SIZES } from "@/data/constants";

const EditorHeader = React.memo(
  ({ cardSize, onCardSizeChange, cardName, onCardNameChange }) => {
    const navigate = useNavigate();
    const {
      sidebarVisible,
      setSidebarVisible,
      rightPanelVisible,
      setRightPanelVisible,
      setActiveModal,
    } = useContext(OpenContext);

    const { undoRef, redoRef, canUndoState, canRedoState } =
      useContext(CanvasContext);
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
        {/* Left: Back + Sidebar toggle + Card name */}
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => navigate("/")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Back to templates</TooltipContent>
        </Tooltip>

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

        <input
          type="text"
          value={cardName}
          onChange={(e) => onCardNameChange(e.target.value)}
          className="text-sm font-semibold bg-transparent border-none outline-none w-32 truncate hover:bg-accent/50 px-1.5 py-0.5 rounded"
        />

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

        {/* Right: Theme + Card size + Download + Panel toggle */}
        <div className="flex items-center gap-1">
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
              {theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"}
            </TooltipContent>
          </Tooltip>

          <Select onValueChange={onCardSizeChange} value={cardSize}>
            <SelectTrigger className="w-[160px] h-8 text-xs">
              <SelectValue placeholder="Card size" />
            </SelectTrigger>
            <SelectContent>
              {CARD_SIZES.map((size) => (
                <SelectItem
                  key={size.id}
                  value={size.id}
                  className="text-xs"
                >
                  {size.label}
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
            <TooltipContent>Download card</TooltipContent>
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
  }
);

EditorHeader.displayName = "EditorHeader";

export default EditorHeader;
