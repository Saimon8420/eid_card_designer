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
      <div className="bg-card border-b border-border shrink-0">
        {/* Row 1 — always visible */}
        <div className="h-12 flex items-center px-3 gap-2">
          {/* Back button */}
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

          {/* Sidebar toggle — desktop only in row 1 */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:inline-flex h-8 w-8"
                onClick={toggleSidebar}
              >
                <PanelLeft className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Toggle sidebar</TooltipContent>
          </Tooltip>

          {/* Card name — flexible on mobile, fixed on desktop */}
          <input
            type="text"
            value={cardName}
            onChange={(e) => onCardNameChange(e.target.value)}
            className="text-sm font-semibold bg-transparent border-none outline-none flex-1 min-w-0 md:w-32 md:flex-none truncate hover:bg-accent/50 px-1.5 py-0.5 rounded"
          />

          {/* Separator — desktop only */}
          <Separator orientation="vertical" className="hidden md:block h-6" />

          {/* Center: Object shortcuts + Undo/Redo — desktop only */}
          <div className="hidden md:flex flex-1 items-center gap-1 overflow-x-auto px-2">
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

          {/* Separator — desktop only */}
          <Separator orientation="vertical" className="hidden md:block h-6" />

          {/* Right section */}
          <div className="flex items-center gap-1">
            {/* Undo/Redo — mobile only in row 1 */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden h-7 w-7"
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
                  className="md:hidden h-7 w-7"
                  onClick={handleRedo}
                  disabled={!canRedoState}
                >
                  <Redo2 className="h-3.5 w-3.5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Redo (Ctrl+Shift+Z)</TooltipContent>
            </Tooltip>

            {/* Theme toggle — desktop only in row 1 */}
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden md:inline-flex h-8 w-8"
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

            {/* Size selector — desktop only in row 1 */}
            <div className="hidden md:block">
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
            </div>

            {/* Download — always visible */}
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

            {/* Right panel toggle — always visible */}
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

        {/* Row 2 — mobile only */}
        <div className="flex md:hidden items-center h-10 px-2 gap-1 overflow-x-auto scrollbar-hide border-t border-border/50">
          {/* Sidebar toggle */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0"
                onClick={toggleSidebar}
              >
                <PanelLeft className="h-3.5 w-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Toggle sidebar</TooltipContent>
          </Tooltip>

          {/* Object shortcuts */}
          <ObjectShortcut value="header" />

          <div className="w-px h-5 bg-border mx-1 shrink-0" />

          {/* Theme toggle */}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 shrink-0"
                onClick={toggleTheme}
              >
                {theme === "dark" ? (
                  <Sun className="h-3.5 w-3.5" />
                ) : (
                  <Moon className="h-3.5 w-3.5" />
                )}
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              {theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"}
            </TooltipContent>
          </Tooltip>

          {/* Size selector — compact on mobile */}
          <Select onValueChange={onCardSizeChange} value={cardSize}>
            <SelectTrigger className="w-[130px] h-7 text-xs shrink-0">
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
        </div>
      </div>
    );
  }
);

EditorHeader.displayName = "EditorHeader";

export default EditorHeader;
