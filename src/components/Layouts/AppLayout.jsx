import { useState } from "react";
import { TooltipProvider } from "../ui/tooltip";
import HeaderToolbar from "./HeaderToolbar";
import LeftSidebar from "./LeftSidebar";
import RightPropertiesPanel from "./RightPropertiesPanel";
import CanvasWorkspace from "./CanvasWorkspace";
import CanvasCapture from "../CanvasCapture";

const AppLayout = () => {
  const [selectedRatio, setSelectedRatio] = useState("4:3");

  return (
    <TooltipProvider delayDuration={200}>
      <div className="flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <HeaderToolbar
          selectedRatio={selectedRatio}
          onRatioChange={setSelectedRatio}
        />

        {/* Main Area */}
        <div className="flex flex-1 overflow-hidden">
          {/* Left Sidebar */}
          <LeftSidebar />

          {/* Canvas Workspace */}
          <CanvasWorkspace selectedRatio={selectedRatio} />

          {/* Right Properties Panel */}
          <RightPropertiesPanel />
        </div>

        {/* Capture Dialog */}
        <CanvasCapture />
      </div>
    </TooltipProvider>
  );
};

export default AppLayout;
