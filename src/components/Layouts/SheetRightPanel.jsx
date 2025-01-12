import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet"
import CustomizeShape from "../EachComponent/CustomizeShape";
import { Separator } from "../ui/separator";
import { Button } from "../ui/button";
import { X } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import ActiveObjectContext from "../Context/activeObject/ObjectContext";
import OpenContext from "../Context/openContext/OpenContext";
import CanvasSetting from "../CanvasSetting";
import CollapsibleComponent from "../EachComponent/Customization/CollapsibleComponent";
import { Card } from "../ui/card";

const SheetRightPanel = () => {
    const { rightPanelOpen, setRightPanelOpen } = useContext(OpenContext)

    const { activeObject } = useContext(ActiveObjectContext);

    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (activeObject) {
            setOpen(true);
        }
    }, [activeObject])

    // Prevent closing on outside clicks
    const handleOpenChange = (isOpen) => {
        if (!isOpen) {

            // Do nothing when clicking outside
            return; // Sheet won't close
        }
        setRightPanelOpen(isOpen); // Update only 
    };

    // Function to handle closing the sheet
    const handleClose = () => {
        setRightPanelOpen(false); // Close when button is clicked
    };

    return (
        <Sheet onOpenChange={handleOpenChange} open={rightPanelOpen} modal={false}>
            <SheetContent className="w-[300px] top-[60px]">
                <SheetHeader>
                    <SheetTitle className="text-left flex items-center gap-1 flex-wrap justify-between">
                        <SheetDescription>Edit Customization</SheetDescription>
                        <Button variant={"outline"} onClick={handleClose}>
                            <X />
                        </Button>
                    </SheetTitle>

                    <SheetDescription className="text-left text-xs">
                        Customize each shapes, and text as per your choice.
                    </SheetDescription>

                </SheetHeader>

                <Separator className="my-2" />

                <div className="h-[500px] overflow-y-scroll scrollbar-thin scrollbar-thumb-secondary scrollbar-track-white">
                    <div>
                        <Card className="p-2 mx-1">
                            <CollapsibleComponent text={"Canvas Setting"}>
                                <div className="mt-2">
                                    <CanvasSetting />
                                </div>
                            </CollapsibleComponent>
                        </Card>
                    </div>
                    <div className="my-2">
                        <Separator className="my-2" />
                        {
                            open ? <CustomizeShape /> : <p className='text-sm font-semibold'>No active object found</p>
                        }
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    )
}

export default SheetRightPanel;
