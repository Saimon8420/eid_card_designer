import { useContext, useState } from "react";
import CanvasContext from "./Context/canvasContext/CanvasContext";
import OpenContext from "./Context/openContext/OpenContext";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";

const resolutions = [
  { value: "720p", label: "HD (1280x720)", width: 1280, height: 720 },
  { value: "1080p", label: "Full HD (1920x1080)", width: 1920, height: 1080 },
  { value: "1440p", label: "QHD (2560x1440)", width: 2560, height: 1440 },
  { value: "4k", label: "4K (3840x2160)", width: 3840, height: 2160 },
  { value: "story", label: "Story (1080x1920)", width: 1080, height: 1920 },
  { value: "5k", label: "5K (5120x2880)", width: 5120, height: 2880 },
  {
    value: "ultrawide",
    label: "Ultrawide (3440x1440)",
    width: 3440,
    height: 1440,
  },
  {
    value: "cinematic",
    label: "Cinematic (2560x1080)",
    width: 2560,
    height: 1080,
  },
];

const imageTypes = [
  { value: "png", label: "PNG" },
  { value: "jpeg", label: "JPEG" },
  { value: "webp", label: "WebP" },
];

const CanvasCapture = () => {
  const [resolution, setResolution] = useState(resolutions[0].value);
  const [imageType, setImageType] = useState(imageTypes[0].value);

  const { canvas } = useContext(CanvasContext);
  const { activeModal, setActiveModal } = useContext(OpenContext);

  const captureImage = async () => {
    if (!canvas) return;

    const selectedResolution = resolutions.find(
      (res) => res.value === resolution
    );
    const { width: exportWidth } = selectedResolution;

    // Find the artboard rect
    const artboard = canvas.getObjects().find((o) => o.name === "__artboard");
    if (!artboard) return;

    const abW = artboard.width * artboard.scaleX;
    const abH = artboard.height * artboard.scaleY;
    const abLeft = artboard.left - abW / 2;
    const abTop = artboard.top - abH / 2;

    // Temporarily hide artboard shadow for clean export
    const originalShadow = artboard.shadow;
    artboard.shadow = null;

    // Hide workspace background
    const originalBg = canvas.backgroundColor;
    canvas.backgroundColor = "transparent";

    // Temporarily remove clipPaths so objects within artboard export fully
    const clipMap = new Map();
    canvas.getObjects().forEach((obj) => {
      if (obj.name && obj.name.startsWith("__artboard")) return;
      if (obj.clipPath) {
        clipMap.set(obj, obj.clipPath);
        obj.clipPath = null;
      }
    });

    canvas.renderAll();

    const multiplier = exportWidth / abW;

    const dataUrl = canvas.toDataURL({
      format: imageType,
      quality: 1,
      multiplier: multiplier,
      left: abLeft,
      top: abTop,
      width: abW,
      height: abH,
    });

    // Restore everything
    artboard.shadow = originalShadow;
    canvas.backgroundColor = originalBg;
    clipMap.forEach((clip, obj) => {
      obj.clipPath = clip;
    });
    canvas.renderAll();

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `canvas-capture-${resolution}.${imageType}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Dialog
      open={activeModal === "capture"}
      onOpenChange={(open) => setActiveModal(open ? "capture" : null)}
    >
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Export Canvas</DialogTitle>
          <DialogDescription>
            Choose resolution and format for your export.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="resolution">Resolution</Label>
            <Select onValueChange={setResolution} defaultValue={resolution}>
              <SelectTrigger id="resolution">
                <SelectValue placeholder="Select resolution" />
              </SelectTrigger>
              <SelectContent>
                {resolutions.map((res) => (
                  <SelectItem key={res.value} value={res.value}>
                    {res.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageType">Image Type</Label>
            <Select onValueChange={setImageType} defaultValue={imageType}>
              <SelectTrigger id="imageType">
                <SelectValue placeholder="Select image type" />
              </SelectTrigger>
              <SelectContent>
                {imageTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <ShimmerButton
          onClick={captureImage}
          className="w-full"
          shimmerColor="hsl(220, 90%, 70%)"
          shimmerSize="0.05em"
          background="hsl(220, 90%, 56%)"
          borderRadius="8px"
        >
          <span className="text-sm font-medium">Export Canvas</span>
        </ShimmerButton>
      </DialogContent>
    </Dialog>
  );
};

export default CanvasCapture;
