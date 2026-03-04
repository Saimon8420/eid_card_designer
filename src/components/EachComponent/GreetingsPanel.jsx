import { useState, useContext, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CanvasContext from "../Context/canvasContext/CanvasContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import { getArtboardCenter } from "@/lib/canvas-utils";
import { OCCASIONS } from "@/data/constants";
import { greetings } from "@/data/greetings";

const LANGUAGES = [
  { id: "english", label: "English" },
  { id: "bangla", label: "Bangla" },
  { id: "arabic", label: "Arabic" },
  { id: "urdu", label: "Urdu" },
  { id: "hindi", label: "Hindi" },
];

const GreetingsPanel = () => {
  const [occasion, setOccasion] = useState("eid-ul-fitr");
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject } = useContext(ActiveObjectContext);

  const addGreetingToCanvas = useCallback(
    (text, lang) => {
      if (!canvas || !window.fabric) return;

      const center = getArtboardCenter(canvas);
      const fontFamily =
        lang === "arabic" || lang === "urdu"
          ? "Amiri"
          : lang === "bangla"
          ? "Noto Sans Bengali"
          : lang === "hindi"
          ? "Noto Sans Devanagari"
          : "Playfair Display";
      const fontSize = lang === "arabic" || lang === "urdu" ? 36 : 28;

      const itext = new window.fabric.IText(text, {
        left: center.left,
        top: center.top,
        originX: "center",
        originY: "center",
        fontFamily,
        fontSize,
        fill: "#d4a843",
        textAlign: "center",
      });

      canvas.add(itext);
      canvas.setActiveObject(itext);
      setActiveObject(itext);
      canvas.renderAll();
    },
    [canvas, setActiveObject]
  );

  const addCustomText = useCallback(() => {
    if (!canvas || !window.fabric) return;

    const center = getArtboardCenter(canvas);
    const itext = new window.fabric.IText("Your text here", {
      left: center.left,
      top: center.top,
      originX: "center",
      originY: "center",
      fontFamily: "Poppins",
      fontSize: 24,
      fill: "#d4a843",
      textAlign: "center",
    });

    canvas.add(itext);
    canvas.setActiveObject(itext);
    setActiveObject(itext);
    canvas.renderAll();
  }, [canvas, setActiveObject]);

  const occasionGreetings = greetings[occasion] || {};

  return (
    <div className="space-y-3">
      {/* Occasion selector */}
      <Select onValueChange={setOccasion} value={occasion}>
        <SelectTrigger className="h-8 text-xs">
          <SelectValue placeholder="Select occasion" />
        </SelectTrigger>
        <SelectContent>
          {OCCASIONS.map((o) => (
            <SelectItem key={o.id} value={o.id} className="text-xs">
              {o.emoji} {o.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Language tabs */}
      <Tabs defaultValue="english">
        <TabsList className="w-full flex-wrap h-auto gap-0.5 p-1">
          {LANGUAGES.map((lang) => (
            <TabsTrigger
              key={lang.id}
              value={lang.id}
              className="flex-1 text-[10px] px-1.5 py-1 min-w-0"
            >
              {lang.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {LANGUAGES.map((lang) => (
          <TabsContent key={lang.id} value={lang.id} className="mt-2 space-y-1.5">
            {(occasionGreetings[lang.id] || []).map((text, idx) => (
              <button
                key={idx}
                onClick={() => addGreetingToCanvas(text, lang.id)}
                className="w-full text-left text-xs p-2 rounded-md border border-border hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer leading-relaxed"
                dir={lang.id === "arabic" || lang.id === "urdu" ? "rtl" : "ltr"}
              >
                {text}
              </button>
            ))}
            {(!occasionGreetings[lang.id] ||
              occasionGreetings[lang.id].length === 0) && (
              <p className="text-xs text-muted-foreground text-center py-3">
                No greetings available
              </p>
            )}
          </TabsContent>
        ))}
      </Tabs>

      {/* Custom text button */}
      <Button
        variant="outline"
        size="sm"
        className="w-full text-xs"
        onClick={addCustomText}
      >
        Add Custom Text
      </Button>
    </div>
  );
};

export default GreetingsPanel;
