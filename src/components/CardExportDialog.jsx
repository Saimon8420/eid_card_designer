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
import { ShimmerButton } from "@/components/ui/shimmer-button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { CARD_SIZES } from "@/data/constants";

const imageTypes = [
  { value: "png", label: "PNG" },
  { value: "jpeg", label: "JPEG" },
  { value: "webp", label: "WebP" },
];

const CardExportDialog = ({ cardName = "my-eid-card" }) => {
  const [selectedSize, setSelectedSize] = useState(CARD_SIZES[0].id);
  const [imageType, setImageType] = useState(imageTypes[0].value);

  const { canvas } = useContext(CanvasContext);
  const { activeModal, setActiveModal } = useContext(OpenContext);

  const captureImage = async () => {
    if (!canvas) return;

    const size = CARD_SIZES.find((s) => s.id === selectedSize);
    if (!size) return;

    const artboard = canvas.getObjects().find((o) => o.name === "__artboard");
    if (!artboard) return;

    const abW = artboard.width * artboard.scaleX;
    const abH = artboard.height * artboard.scaleY;
    const abLeft = artboard.left - abW / 2;
    const abTop = artboard.top - abH / 2;

    // Temporarily hide artboard shadow
    const originalShadow = artboard.shadow;
    artboard.shadow = null;

    // Hide workspace background
    const originalBg = canvas.backgroundColor;
    canvas.backgroundColor = "transparent";

    // Temporarily remove clipPaths
    const clipMap = new Map();
    canvas.getObjects().forEach((obj) => {
      if (obj.name && obj.name.startsWith("__artboard")) return;
      if (obj.clipPath) {
        clipMap.set(obj, obj.clipPath);
        obj.clipPath = null;
      }
    });

    canvas.renderAll();

    const multiplier = size.width / abW;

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

    // Sanitize card name for filename
    const safeName = cardName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${safeName || "eid-card"}.${imageType}`;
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
          <DialogTitle>Download Card</DialogTitle>
          <DialogDescription>
            Choose export size and format for your greeting card.
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="cardSize">Card Size</Label>
            <Select onValueChange={setSelectedSize} defaultValue={selectedSize}>
              <SelectTrigger id="cardSize">
                <SelectValue placeholder="Select size" />
              </SelectTrigger>
              <SelectContent>
                {CARD_SIZES.map((size) => (
                  <SelectItem key={size.id} value={size.id}>
                    {size.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="imageType">Format</Label>
            <Select onValueChange={setImageType} defaultValue={imageType}>
              <SelectTrigger id="imageType">
                <SelectValue placeholder="Select format" />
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
          shimmerColor="hsl(45, 90%, 70%)"
          shimmerSize="0.05em"
          background="hsl(45, 90%, 50%)"
          borderRadius="8px"
        >
          <span className="text-sm font-medium">Download Card</span>
        </ShimmerButton>
      </DialogContent>
    </Dialog>
  );
};

export default CardExportDialog;
