import React, { useContext } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ScrollArea } from "../ui/scroll-area";
import OpenContext from "../Context/openContext/OpenContext";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import CanvasSetting from "../CanvasSetting";
import CustomizeShape from "../EachComponent/CustomizeShape";
import CollapsibleComponent from "../EachComponent/Customization/CollapsibleComponent";
import LayersPanel from "../Layers/LayersPanel";

const RightPropertiesPanel = React.memo(() => {
  const { rightPanelVisible } = useContext(OpenContext);
  const { activeObject } = useContext(ActiveObjectContext);

  return (
    <AnimatePresence>
      {rightPanelVisible && (
        <motion.div
          key="right-panel"
          initial={{ x: 280, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 280, opacity: 0 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className="w-[280px] parchment-card border-l border-sidebar-border flex flex-col shrink-0 overflow-hidden"
        >
          <ScrollArea className="flex-1">
            <div className="p-3 space-y-1 min-w-0 w-full">
              {/* Layers */}
              <CollapsibleComponent text="Layers" defaultOpen={true}>
                <div className="mt-2">
                  <LayersPanel />
                </div>
              </CollapsibleComponent>

              {/* Gold divider */}
              <div className="flex items-center gap-2 py-1">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />
              </div>

              {/* Canvas Settings */}
              <CollapsibleComponent text="Canvas Setting" defaultOpen={false}>
                <div className="mt-2">
                  <CanvasSetting />
                </div>
              </CollapsibleComponent>

              {/* Gold divider */}
              <div className="flex items-center gap-2 py-1">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-secondary/25 to-transparent" />
              </div>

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
          </ScrollArea>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

RightPropertiesPanel.displayName = "RightPropertiesPanel";

export default RightPropertiesPanel;
