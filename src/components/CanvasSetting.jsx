import { useContext, useRef, useState, useEffect, useCallback } from "react";
import CanvasContext from "./Context/canvasContext/CanvasContext";
import { Button } from "./ui/button";
import { Trash2, UploadIcon } from "lucide-react";
import { Separator } from "./ui/separator";
import ColorComponent from "./ColorComponent";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { Slider } from "./ui/slider";
// fabric is loaded dynamically via window.fabric

const CanvasSetting = () => {
  const { canvas, artboardRef, artboardWidth, artboardHeight, setArtboardWidth, setArtboardHeight } = useContext(CanvasContext);
  const bgImgRef = useRef(null);

  const [canvasSettings, setCanvasSettings] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (artboardWidth && artboardHeight) {
      setCanvasSettings({
        width: Math.round(artboardWidth),
        height: Math.round(artboardHeight),
      });
    }
  }, [artboardWidth, artboardHeight]);

  const handleChange = useCallback((key, value) => {
    setCanvasSettings((prev) => ({ ...prev, [key]: value }));

    const artboard = artboardRef.current;
    if (!artboard || !canvas) return;

    if (key === "width") {
      artboard.set("width", value);
      setArtboardWidth(value);
    } else if (key === "height") {
      artboard.set("height", value);
      setArtboardHeight(value);
    }

    // Recenter artboard
    artboard.set({
      left: canvas.width / 2,
      top: canvas.height / 2,
    });
    artboard.setCoords();

    // Reposition background image if present
    const bgImg = canvas.getObjects().find((o) => o.name === "__artboard_bg");
    if (bgImg) {
      repositionArtboardImage(bgImg, artboard);
    }
    const overlayImg = canvas.getObjects().find((o) => o.name === "__artboard_overlay");
    if (overlayImg) {
      repositionArtboardImage(overlayImg, artboard);
    }

    canvas.renderAll();
  }, [canvas, artboardRef, setArtboardWidth, setArtboardHeight]);

  const repositionArtboardImage = (img, artboard) => {
    const abLeft = artboard.left - (artboard.width * artboard.scaleX) / 2;
    const abTop = artboard.top - (artboard.height * artboard.scaleY) / 2;
    const abW = artboard.width * artboard.scaleX;
    const abH = artboard.height * artboard.scaleY;

    const scaleX = abW / img.width;
    const scaleY = abH / img.height;
    const scale = Math.max(scaleX, scaleY);

    img.set({ left: abLeft, top: abTop, scaleX: scale, scaleY: scale });

    if (img.clipPath) {
      img.clipPath.set({
        left: abLeft,
        top: abTop,
        width: abW,
        height: abH,
      });
    }
  };

  const setBackgroundImage = useCallback((e) => {
    const file = e.target.files[0];
    if (!file || !canvas) return;

    const artboard = artboardRef.current;
    if (!artboard) return;

    // Remove existing bg image
    const existing = canvas.getObjects().find((o) => o.name === "__artboard_bg");
    if (existing) canvas.remove(existing);

    const blobUrl = URL.createObjectURL(file);
    const imgElement = new Image();
    imgElement.src = blobUrl;

    imgElement.onload = () => {
      const abLeft = artboard.left - (artboard.width * artboard.scaleX) / 2;
      const abTop = artboard.top - (artboard.height * artboard.scaleY) / 2;
      const abW = artboard.width * artboard.scaleX;
      const abH = artboard.height * artboard.scaleY;

      const scaleX = abW / imgElement.width;
      const scaleY = abH / imgElement.height;
      const scale = Math.max(scaleX, scaleY);

      const clipRect = new window.fabric.Rect({
        left: abLeft,
        top: abTop,
        width: abW,
        height: abH,
        absolutePositioned: true,
      });

      const img = new window.fabric.Image(imgElement, {
        left: abLeft,
        top: abTop,
        scaleX: scale,
        scaleY: scale,
        selectable: false,
        evented: false,
        name: "__artboard_bg",
        clipPath: clipRect,
      });

      canvas.add(img);
      // Place just above artboard (index 1)
      const artboardIndex = canvas.getObjects().indexOf(artboard);
      img.moveTo(artboardIndex + 1);
      canvas.renderAll();
      URL.revokeObjectURL(blobUrl);
    };

    imgElement.onerror = () => {
      URL.revokeObjectURL(blobUrl);
    };
  }, [canvas, artboardRef]);

  const setBackgroundOverlayImage = useCallback((e) => {
    const file = e.target.files[0];
    if (!file || !canvas) return;

    const artboard = artboardRef.current;
    if (!artboard) return;

    // Remove existing overlay
    const existing = canvas.getObjects().find((o) => o.name === "__artboard_overlay");
    if (existing) canvas.remove(existing);

    const blobUrl = URL.createObjectURL(file);
    const imgElement = new Image();
    imgElement.src = blobUrl;

    imgElement.onload = () => {
      const abLeft = artboard.left - (artboard.width * artboard.scaleX) / 2;
      const abTop = artboard.top - (artboard.height * artboard.scaleY) / 2;
      const abW = artboard.width * artboard.scaleX;
      const abH = artboard.height * artboard.scaleY;

      const scaleX = abW / imgElement.width;
      const scaleY = abH / imgElement.height;
      const scale = Math.max(scaleX, scaleY);

      const clipRect = new window.fabric.Rect({
        left: abLeft,
        top: abTop,
        width: abW,
        height: abH,
        absolutePositioned: true,
      });

      const img = new window.fabric.Image(imgElement, {
        left: abLeft,
        top: abTop,
        scaleX: scale,
        scaleY: scale,
        selectable: false,
        evented: false,
        name: "__artboard_overlay",
        clipPath: clipRect,
      });

      canvas.add(img);
      // Place at top of stack
      img.bringToFront();
      canvas.renderAll();
      URL.revokeObjectURL(blobUrl);
    };
  }, [canvas, artboardRef]);

  const adjustBackgroundOpacity = useCallback((value) => {
    if (!canvas) return;
    const bgImg = canvas.getObjects().find((o) => o.name === "__artboard_bg");
    if (bgImg) {
      bgImg.set("opacity", value);
    }
    const overlayImg = canvas.getObjects().find((o) => o.name === "__artboard_overlay");
    if (overlayImg) {
      overlayImg.set("opacity", value);
    }
    canvas.renderAll();
  }, [canvas]);

  const removeBackgroundImage = useCallback(() => {
    if (canvas) {
      const bgImg = canvas.getObjects().find((o) => o.name === "__artboard_bg");
      if (bgImg) canvas.remove(bgImg);
      canvas.renderAll();
    }
    if (bgImgRef.current) bgImgRef.current.value = "";
  }, [canvas]);

  const removeBackgroundOverlayImage = useCallback(() => {
    if (canvas) {
      const overlayImg = canvas.getObjects().find((o) => o.name === "__artboard_overlay");
      if (overlayImg) canvas.remove(overlayImg);
      canvas.renderAll();
    }
  }, [canvas]);

  return (
    <div className="space-y-3">
      <ColorComponent />

      <Separator />

      <div className="space-y-3">
        <div>
          <Label className="text-xs">Background Image</Label>
          <div className="flex items-center gap-2 mt-1">
            <Button size="sm" variant="secondary" className="relative">
              <UploadIcon className="h-3.5 w-3.5" />
              <Input
                ref={bgImgRef}
                className="absolute inset-0 opacity-0 cursor-pointer"
                type="file"
                accept="image/*"
                onChange={setBackgroundImage}
              />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={removeBackgroundImage}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div>
          <Label className="text-xs">Overlay Image</Label>
          <div className="flex items-center gap-2 mt-1">
            <Button size="sm" variant="secondary" className="relative">
              <UploadIcon className="h-3.5 w-3.5" />
              <Input
                className="absolute inset-0 opacity-0 cursor-pointer"
                type="file"
                accept="image/*"
                onChange={setBackgroundOverlayImage}
              />
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={removeBackgroundOverlayImage}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        <div className="space-y-1">
          <Label className="text-xs">Background Opacity</Label>
          <Slider
            defaultValue={[1.0]}
            min={0.0}
            max={1.0}
            step={0.01}
            onValueChange={(value) => adjustBackgroundOpacity(value[0])}
          />
        </div>
      </div>

      <Separator />

      <div className="flex gap-2">
        <div className="space-y-1 flex-1">
          <Label className="text-xs">Width</Label>
          <Input
            min={100}
            type="number"
            className="h-8 text-xs"
            value={canvasSettings.width}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val) && val >= 100) {
                handleChange("width", val);
              }
            }}
          />
        </div>
        <div className="space-y-1 flex-1">
          <Label className="text-xs">Height</Label>
          <Input
            min={100}
            type="number"
            className="h-8 text-xs"
            value={canvasSettings.height}
            onChange={(e) => {
              const val = parseInt(e.target.value, 10);
              if (!isNaN(val) && val >= 100) {
                handleChange("height", val);
              }
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default CanvasSetting;
