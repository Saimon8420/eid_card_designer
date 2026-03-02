import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronUp, ChevronDown } from "lucide-react";

const CollapsibleComponent = React.memo(({ children, text, defaultOpen }) => {
  const [isOpen, setIsOpen] = useState(
    defaultOpen !== undefined ? defaultOpen : text !== "Canvas Setting"
  );

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <div
          className={`flex items-center justify-between cursor-pointer py-2 ${
            !isOpen ? "my-1" : ""
          }`}
        >
          <h2 className="text-xs font-medium text-muted-foreground">
            {text}
          </h2>
          <Button variant="ghost" size="icon" className="h-6 w-6">
            {isOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </Button>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>{children}</CollapsibleContent>
    </Collapsible>
  );
});

CollapsibleComponent.displayName = 'CollapsibleComponent';

export default CollapsibleComponent;
