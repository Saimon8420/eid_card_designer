import ActiveObjectContext from "@/components/Context/activeObject/ObjectContext";
import CanvasContext from "@/components/Context/canvasContext/CanvasContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useContext, useEffect, useState } from "react";

const ShadowCustomization = () => {
  const { activeObject } = useContext(ActiveObjectContext);
  const { canvas } = useContext(CanvasContext);

  const [shadowColor, setShadowColor] = useState("");
  const [offsetX, setOffsetX] = useState(5);
  const [offsetY, setOffsetY] = useState(5);
  const [blur, setBlur] = useState(0.5);
  const [opacity, setOpacity] = useState(0.5);

  useEffect(() => {
    if (activeObject) {
      setShadowColor(activeObject?.shadow?.color || "#db1d62");
      setOffsetX(activeObject?.shadow?.offsetX || 5);
      setOffsetY(activeObject?.shadow?.offsetY || 5);
      setBlur(activeObject?.shadow?.blur || 0.5);
      setOpacity(activeObject?.shadow?.opacity || 0.5);
    }
  }, [activeObject]);

  const handleApplyShadow = () => {
    if (activeObject && canvas) {
      const shadow = {
        color: shadowColor,
        blur: blur,
        offsetX: offsetX,
        offsetY: offsetY,
        opacity: opacity,
      };
      activeObject.set("shadow", shadow);
      activeObject.dirty = true;
      canvas.renderAll();
    }
  };

  const handleDisableShadow = () => {
    if (activeObject && canvas) {
      activeObject.set("shadow", null);
      canvas.renderAll();
    }
  };

  return (
      <div className="space-y-2 py-2 min-w-0">
        <div className="min-w-0">
          <Label className="text-xs">Shadow Color</Label>
          <div className="flex items-center space-x-2 mt-1">
            <Input
              type="color"
              value={shadowColor}
              onChange={(e) => setShadowColor(e.target.value)}
              className="w-12 h-8 p-0.5"
            />
            <span className="text-xs text-muted-foreground">{shadowColor}</span>
          </div>
        </div>

        <div>
          <Label className="text-xs">Offset X: {offsetX}px</Label>
          <Slider
            value={[offsetX]}
            onValueChange={(value) => setOffsetX(value[0])}
            max={50}
            min={-50}
            step={1}
          />
        </div>

        <div>
          <Label className="text-xs">Offset Y: {offsetY}px</Label>
          <Slider
            value={[offsetY]}
            onValueChange={(value) => setOffsetY(value[0])}
            max={50}
            min={-50}
            step={1}
          />
        </div>

        <div>
          <Label className="text-xs">Blur: {blur}px</Label>
          <Slider
            value={[blur]}
            onValueChange={(value) => setBlur(value[0])}
            max={50}
            min={0}
            step={1}
          />
        </div>

        <div>
          <Label className="text-xs">Opacity: {opacity}</Label>
          <Slider
            value={[opacity]}
            onValueChange={(value) => setOpacity(value[0])}
            max={1}
            min={0}
            step={0.1}
          />
        </div>

        <div
          className="w-24 h-24 bg-card rounded-md flex items-center justify-center mx-auto border my-3"
          style={{
            boxShadow: `${offsetX}px ${offsetY}px ${blur}px ${shadowColor}${Math.round(
              opacity * 255
            )
              .toString(16)
              .padStart(2, "0")}`,
          }}
        >
          <span className="text-3xl text-foreground">A</span>
        </div>

        <div className="grid gap-2">
          <Button size="sm" onClick={handleApplyShadow}>
            Apply Shadow
          </Button>
          <Button size="sm" variant="outline" onClick={handleDisableShadow}>
            Disable Shadow
          </Button>
        </div>
      </div>
  );
};

export default ShadowCustomization;
