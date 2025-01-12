import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronUp, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

const CollapsibleComponent = ({ children, text }) => {
  const [isOpen, setIsOpen] = useState(null);

  useEffect(() => {
    // Check if the text prop is "Canvas Setting" and set isOpen to false
    if (text === "Canvas Setting") {
      setIsOpen(false);
    }
    else {
      setIsOpen(true)
    }
  }, [text])

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen}>
      <CollapsibleTrigger asChild>
        <div className={`flex items-center justify-between cursor-pointer ${!isOpen ? "my-2" : ""}`}>
          <h2 className='font-bold'>{text}</h2>
          <Button variant={"outline"}>
            {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        {children}
      </CollapsibleContent>
    </Collapsible>
  )
}

export default CollapsibleComponent