import { useState, useContext, useCallback } from "react";
import { Button } from "@/components/ui/button";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import { addSvgStringToCanvas } from "@/lib/canvas-utils";
import { islamicAssets, ASSET_CATEGORIES } from "@/data/islamic-assets";

const IslamicElementsPanel = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject } = useContext(ActiveObjectContext);

  const filteredAssets =
    activeCategory === "all"
      ? islamicAssets
      : islamicAssets.filter((a) => a.category === activeCategory);

  const handleAddAsset = useCallback(
    (asset) => {
      if (!canvas) return;
      addSvgStringToCanvas(canvas, asset.svg, { fill: "#d4a843" }, setActiveObject);
    },
    [canvas, setActiveObject]
  );

  return (
    <div className="space-y-3">
      {/* Category filter */}
      <div className="flex flex-wrap gap-1">
        {ASSET_CATEGORIES.map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? "default" : "outline"}
            size="sm"
            className="h-6 text-[10px] px-2"
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.label}
          </Button>
        ))}
      </div>

      {/* Asset grid */}
      <div className="grid grid-cols-3 gap-1.5">
        {filteredAssets.map((asset) => (
          <button
            key={asset.id}
            onClick={() => handleAddAsset(asset)}
            className="group aspect-square rounded-md border border-border bg-muted/50 hover:border-primary hover:bg-primary/5 transition-colors flex items-center justify-center p-2 cursor-pointer overflow-hidden"
            title={asset.name}
          >
            <div
              className="w-full h-full text-muted-foreground group-hover:text-primary transition-colors [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain"
              dangerouslySetInnerHTML={{ __html: asset.svg }}
            />
          </button>
        ))}
      </div>

      {filteredAssets.length === 0 && (
        <p className="text-xs text-muted-foreground text-center py-4">
          No elements in this category
        </p>
      )}
    </div>
  );
};

export default IslamicElementsPanel;
