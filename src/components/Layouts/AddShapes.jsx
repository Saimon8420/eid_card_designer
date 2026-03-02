import RoundedShape from "../EachComponent/RoundedShapes/RoundedShape";
import PlainShapes from "../EachComponent/Shapes/PlainShapes";
import { Separator } from "../ui/separator";
import CustomShape from "../EachComponent/CustomShape/CustomShape";
import { useContext } from "react";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import { Button } from "../ui/button";
import { Type } from "lucide-react";
import { getArtboardCenter } from "@/lib/canvas-utils";

const AddShapes = () => {
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject } = useContext(ActiveObjectContext);

  const addText = () => {
    if (canvas && window.fabric) {
      const center = getArtboardCenter(canvas);
      const text = new window.fabric.IText("Editable Text", {
        left: center.left,
        top: center.top,
        originX: "center",
        originY: "center",
        fontFamily: "Poppins",
        fontSize: 16,
      });
      canvas.add(text);
      canvas.setActiveObject(text);
      setActiveObject(text);
      canvas.renderAll();
    }
  };

  return (
    <div className="flex gap-3 flex-col">
      <div>
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Add Text
        </h2>
        <Button
          variant="secondary"
          size="sm"
          className="w-full justify-start gap-2"
          onClick={addText}
        >
          <Type className="h-4 w-4" />
          Editable text
        </Button>
      </div>

      <Separator />

      <div>
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Custom Shapes
        </h2>
        <CustomShape />
      </div>

      <Separator />

      <RoundedShape />

      <Separator />

      <PlainShapes />
    </div>
  );
};

export default AddShapes;
