import React, { useContext } from "react";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { BlurFade } from "../ui/blur-fade";
import OpenContext from "../Context/openContext/OpenContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import CanvasSetting from "../CanvasSetting";
import CustomizeShape from "../EachComponent/CustomizeShape";
import CollapsibleComponent from "../EachComponent/Customization/CollapsibleComponent";
import LayersPanel from "../Layers/LayersPanel";

const RightPropertiesPanel = React.memo(() => {
  const { rightPanelVisible } = useContext(OpenContext);
  const { activeObject } = useContext(ActiveObjectContext);

  if (!rightPanelVisible) return null;

  return (
    <div className="w-[280px] bg-card border-l border-sidebar-border flex flex-col shrink-0 animate-slide-in-right">
      <ScrollArea className="flex-1">
        <BlurFade duration={0.3} delay={0.05} direction="up">
          <div className="p-3 space-y-1">
            {/* Layers */}
            <CollapsibleComponent text="Layers" defaultOpen={true}>
              <div className="mt-2">
                <LayersPanel />
              </div>
            </CollapsibleComponent>

            <Separator />

            {/* Canvas Settings */}
            <CollapsibleComponent text="Canvas Setting" defaultOpen={false}>
              <div className="mt-2">
                <CanvasSetting />
              </div>
            </CollapsibleComponent>

            <Separator />

            {/* Object Customization */}
            {activeObject ? (
              <CustomizeShape />
            ) : (
              <div className="py-8 text-center">
                <p className="text-sm text-muted-foreground">
                  Select an object to edit its properties
                </p>
              </div>
            )}
          </div>
        </BlurFade>
      </ScrollArea>
    </div>
  );
});

RightPropertiesPanel.displayName = 'RightPropertiesPanel';

export default RightPropertiesPanel;
