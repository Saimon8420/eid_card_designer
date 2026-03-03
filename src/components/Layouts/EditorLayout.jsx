import { useState } from "react";
import { TooltipProvider } from "../ui/tooltip";
import EditorHeader from "./EditorHeader";
import EditorLeftSidebar from "./EditorLeftSidebar";
import RightPropertiesPanel from "./RightPropertiesPanel";
import EditorCanvasWorkspace from "./EditorCanvasWorkspace";
import CardExportDialog from "../CardExportDialog";

const EditorLayout = ({ templateId }) => {
  const [cardSize, setCardSize] = useState("square");
  const [cardName, setCardName] = useState("My Eid Card");

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex flex-col h-screen overflow-hidden">
        <EditorHeader
          cardSize={cardSize}
          onCardSizeChange={setCardSize}
          cardName={cardName}
          onCardNameChange={setCardName}
        />

        <div className="flex flex-1 overflow-hidden">
          <EditorLeftSidebar />
          <EditorCanvasWorkspace cardSize={cardSize} templateId={templateId} />
          <RightPropertiesPanel />
        </div>

        <CardExportDialog cardName={cardName} />
      </div>
    </TooltipProvider>
  );
};

export default EditorLayout;
