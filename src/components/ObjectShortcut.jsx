import { useCallback, useContext } from 'react'
import CanvasContext from './Context/canvasContext/CanvasContext';
import ActiveObjectContext from './Context/activeObject/ObjectContext';
import { fabric } from 'fabric';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Button } from './ui/button';
import { BringToFront, CopyPlus, GroupIcon, SquareX, Trash2, UngroupIcon } from 'lucide-react';

export const ObjectShortcut = ({ value }) => {
  const { canvas } = useContext(CanvasContext);
  const { setActiveObject, activeObject } = useContext(ActiveObjectContext);

  const groupSelectedObjects = () => {
    const activeObjects = canvas.getActiveObjects(); // Get selected objects
    if (activeObjects.length > 1) {

      canvas.discardActiveObject();

      const group = new fabric.Group(activeObjects, {
        left: canvas?.width / 2,
        top: canvas?.height / 2,
        originX: "center",
        originY: "center",
        selectable: true,      // Allow group selection
        subTargetCheck: true,  // Allow individual object selection
        hasControls: true,     // Enable resizing/movement of the group
      })
      canvas.remove(...activeObjects);
      canvas.add(group);
      canvas.setActiveObject(group);
      setActiveObject(group);
      canvas.renderAll();
    } else {
      console.log("Select at least two objects")
    }
  };

  const ungroupSelectedObjects = () => {
    const activeObject = canvas.getActiveObject();
    if (activeObject && activeObject.type === "group") {
      // Get the group
      const group = activeObject;
      canvas.discardActiveObject();
      // Remove the group from the canvas
      canvas.remove(group);
      setActiveObject(null);

      // Iterate through each object in the group
      group._objects.forEach((object) => {
        // Calculate the absolute position based on the group's transformation
        const objLeft = object.left * group.scaleX + group.left;
        const objTop = object.top * group.scaleY + group.top;

        // Reset transformations and positions
        object.set({
          left: objLeft,
          top: objTop,
          scaleX: object.scaleX * group.scaleX, // Adjust scale based on group
          scaleY: object.scaleY * group.scaleY, // Adjust scale based on group
          angle: object.angle + group.angle,    // Adjust rotation
          hasControls: true,                    // Allow resizing
          selectable: true,                     // Make selectable
          group: null,                          // Remove group reference
          originX: "center",
          originY: "center",
        });

        // Update coordinates
        object.setCoords();

        // Add the object back to the canvas
        canvas.add(object);
      });

      // Clear the selection
      canvas.discardActiveObject();

      // Render the canvas to reflect changes
      canvas.renderAll();
    }
  };

  // Bring Selected Object to Front
  const bringToFront = () => {
    if (activeObject) {
      activeObject.bringToFront();
      canvas.renderAll();
    }
  };

  // Remove Selected Element
  const removeSelected = useCallback(() => {
    const activeObject = canvas?.getActiveObject();

    const allObjects = canvas?.getObjects();

    const textObjects = allObjects.filter((obj) => obj.type === 'textbox' || obj.type === 'text' ||
      obj.type === 'i-text');

    if (activeObject) {
      canvas.remove(activeObject);
      setActiveObject(null);
    }
    if (activeObject && textObjects?.length === 1) {
      canvas.remove(activeObject);
      setActiveObject(null);
    }
    if (activeObject.length > 1) {
      canvas.remove(...activeObject);
      setActiveObject(null);
    }
  }, [canvas, setActiveObject]);

  // duplicating current objects
  const duplicating = () => {
    // Clone the active object to create a true deep copy
    activeObject.clone((clonedObject) => {
      // Add the cloned object to the canvas
      clonedObject.set("left", clonedObject?.left + 30)
      canvas.add(clonedObject);
      canvas.renderAll();
    });
  }

  // for clear canvas
  const clearCanvas = () => {
    canvas.clear();
    canvas.renderAll();
    setActiveObject(null);
  }

  return (
    <div>
      <TooltipProvider>
        <div className={`grid grid-cols-3 gap-2 ${value === "default" ? "xl:grid-cols-6 lg:grid-cols-6 md:grid-cols-6" : "xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-3"}`}>
          <ActionButton
            icon={<GroupIcon className="h-4 w-4" />}
            label="Group"
            onClick={groupSelectedObjects}
            tooltipContent={
              <div className="text-sm">
                <p className="font-semibold mb-1">Group selected objects</p>
                <p>To select multiple objects:</p>
                <ol className="list-decimal list-inside mt-1">
                  <li>Hold down the Shift key</li>
                  <li>Click and drag with the left mouse button to select objects</li>
                  <li>Release the Shift key and mouse button</li>
                </ol>
                <p className="mt-1">Then click this button to group the selected objects.</p>
              </div>
            }
          />

          <ActionButton
            icon={<UngroupIcon className="h-4 w-4" />}
            label="Ungroup"
            onClick={ungroupSelectedObjects}
            tooltipContent="Ungroup selected objects"
          />

          <ActionButton
            icon={<CopyPlus className="h-4 w-4" />}
            label="Duplicate"
            onClick={duplicating}
            tooltipContent="Duplicate selected objects"
          />

          <ActionButton
            icon={<BringToFront className="h-4 w-4" />}
            label="To Front"
            onClick={bringToFront}
            tooltipContent="Bring selected objects to front"
          />

          <ActionButton
            icon={<Trash2 className="h-4 w-4" />}
            label="Remove"
            onClick={removeSelected}
            tooltipContent="Remove selected objects"
          />

          <ActionButton
            icon={<SquareX className="h-4 w-4" />}
            label="Clear"
            onClick={clearCanvas}
            tooltipContent="Clear entire canvas"
          />
        </div>
      </TooltipProvider>
    </div>
  )
}


function ActionButton({ icon, label, onClick, tooltipContent }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="md" className="w-full" onClick={onClick}>
          <div className="flex items-center gap-1 p-1">
            {icon}
            <span className="text-[10px] font-bold">{label}</span>
          </div>
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom" align="center" className="max-w-xs">
        <p>{tooltipContent}</p>
      </TooltipContent>
    </Tooltip>
  )
}
