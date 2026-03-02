import React, { useContext, useState, useMemo, useCallback } from "react";
import { FixedSizeGrid as Grid } from "react-window";
import { Input } from "@/components/ui/input";
import * as lucideIcons from "lucide-react";
import CanvasContext from "@/components/Context/canvasContext/CanvasContext";
import ActiveObjectContext from "@/components/Context/activeObject/ObjectContext";
import { addSvgStringToCanvas, applyToObjectRecursively, getArtboardCenter } from "@/lib/canvas-utils";
import { fabric } from "fabric";
import { useToast } from "@/hooks/use-toast";

const AllIconsPage = React.memo(() => {
  const [search, setSearch] = useState("");
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject } = useContext(ActiveObjectContext);
  const { toast } = useToast();

  const icons = useMemo(
    () =>
      Object.entries(lucideIcons).filter(
        ([name, Icon]) => !name.includes("Icon") && Icon?.$$typeof
      ),
    []
  );

  const filtered = useMemo(
    () =>
      icons.filter(([name]) =>
        name.toLowerCase().includes(search.toLowerCase())
      ),
    [icons, search]
  );

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const handleIcon = useCallback((e) => {
    if (e.target.tagName.toLowerCase() === "svg") {
      const svgString = new XMLSerializer().serializeToString(e.target);
      if (!canvas || !svgString) return;

      fabric.loadSVGFromString(svgString, (objects, options) => {
        if (!objects || !options) return;

        objects.forEach((obj) =>
          applyToObjectRecursively(obj, (child) => child.set("stroke", "#FFA500"))
        );

        const center = getArtboardCenter(canvas);
        const iconGroup = fabric.util.groupSVGElements(objects, options);
        iconGroup.set({
          left: center.left,
          top: center.top,
          originX: "center",
          originY: "center",
          scaleX: 6,
          scaleY: 6,
        });

        canvas.add(iconGroup);
        canvas.setActiveObject(iconGroup);
        setActiveObject(iconGroup);
        canvas.renderAll();
      });
    } else {
      toast({
        title: "Invalid Choice",
        description: "The target is a path element! Select the full icon.",
        variant: "destructive",
      });
    }
  }, [canvas, setActiveObject, toast]);

  const Cell = useCallback(({ columnIndex, rowIndex, style }) => {
    const index = rowIndex * 4 + columnIndex;
    if (index >= filtered.length) return null;
    const [name, Icon] = filtered[index];
    return (
      <div style={style}>
        <div className="bg-muted rounded-md m-0.5 p-1 hover:bg-accent transition-colors duration-150">
          <Icon
            size={28}
            className="cursor-pointer bg-primary rounded-md text-primary-foreground p-1"
            onClick={handleIcon}
          />
          <p className="text-[10px] text-muted-foreground truncate w-full mt-0.5">
            {name}
          </p>
        </div>
      </div>
    );
  }, [filtered, handleIcon]);

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[10px] text-muted-foreground">
        Icons by Lucide Contributors
      </p>
      <Input
        type="text"
        placeholder="Search icons..."
        onChange={handleSearch}
        className="h-8 text-xs"
      />
      <div className="flex items-center justify-center rounded-md bg-card/50 p-1">
        <Grid
          columnCount={4}
          columnWidth={52}
          height={500}
          rowCount={Math.ceil(filtered.length / 4)}
          rowHeight={65}
          width={220}
          className="scrollbar-thin scrollbar-thumb-secondary scrollbar-track-transparent"
        >
          {Cell}
        </Grid>
      </div>
    </div>
  );
});

AllIconsPage.displayName = 'AllIconsPage';

export default AllIconsPage;
