import { useState, useContext, useCallback, useMemo } from "react";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import { addSvgStringToCanvas } from "@/lib/canvas-utils";
import {
  illustrations,
  ILLUSTRATION_CATEGORIES,
} from "@/data/illustrations";

const IllustrationsPanel = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject } = useContext(ActiveObjectContext);

  const filteredIllustrations = useMemo(() => {
    let items = illustrations;

    if (activeCategory !== "all") {
      items = items.filter((a) => a.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      items = items.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.tags.some((t) => t.includes(q))
      );
    }

    return items;
  }, [activeCategory, searchQuery]);

  const handleAddIllustration = useCallback(
    (item) => {
      if (!canvas) return;
      addSvgStringToCanvas(canvas, item.svg, { fill: "#d4a843" }, setActiveObject);
    },
    [canvas, setActiveObject]
  );

  return (
    <div className="space-y-3">
      {/* Search input */}
      <div className="relative">
        <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search illustrations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full h-7 pl-7 pr-2 text-xs rounded-md border border-input bg-background focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>

      {/* Category filter row */}
      <div className="flex flex-wrap gap-1">
        {ILLUSTRATION_CATEGORIES.map((cat) => (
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

      {/* Illustration grid — 2 columns for larger thumbnails */}
      <div className="grid grid-cols-2 gap-1.5">
        {filteredIllustrations.map((item) => (
          <button
            key={item.id}
            onClick={() => handleAddIllustration(item)}
            className="group aspect-square rounded-md border border-border/50 bg-muted/30 hover:bg-muted/60 hover:border-primary/30 transition-all duration-150 flex items-center justify-center p-3 cursor-pointer"
            title={item.name}
          >
            <div
              className="w-full h-full text-muted-foreground group-hover:text-primary transition-colors [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain"
              dangerouslySetInnerHTML={{ __html: item.svg }}
            />
          </button>
        ))}
      </div>

      {filteredIllustrations.length === 0 && (
        <p className="text-xs text-muted-foreground text-center py-4">
          No illustrations found
        </p>
      )}
    </div>
  );
};

export default IllustrationsPanel;
