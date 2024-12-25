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
            <SheetContent className="w-[300px] top-[60px] overflow-y-scroll scrollbar-thin scrollbar-thumb-secondary scrollbar-track-white">
                <SheetHeader>
                    <SheetTitle className="text-left flex items-center gap-1 flex-wrap justify-between">
                        <SheetDescription>Edit Customization</SheetDescription>
                        <Button variant={"outline"} onClick={handleClose}>
                            <X />
                        </Button>
                    </SheetTitle>

                    <SheetDescription className="text-left">
                        Customize each shapes, and text as per your choice.
                    </SheetDescription>

                </SheetHeader>
                <div className="my-2 mb-14">
                    <Separator className="my-2" />
                    {
                        open ? <CustomizeShape /> : <p className='text-sm font-semibold text-primary'>No active object found</p>
                    }
                </div>
            </SheetContent>
        </Sheet>
    )
}

export default SheetRightPanel;
