import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useContext, useEffect, useState } from 'react'
import { Card, } from '@/components/ui/card';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Separator } from '@/components/ui/separator';

const SelectObjectFromGroup = () => {
    const [groupObjects, setGroupObjects] = useState([]);
    const [selectedObject, setSelectedObject] = useState(null);
    const { setActiveObject } = useContext(ActiveObjectContext);
    const { canvas } = useContext(CanvasContext);

    const activeObject = canvas?.getActiveObject();

    // Update group objects when the active object changes
    useEffect(() => {
        if (activeObject?.type === 'group') {
            setGroupObjects(activeObject._objects || []);
            setSelectedObject(null); // Reset selection when group changes
        } else {
            setGroupObjects([]);
            setSelectedObject(null);
        }
    }, [activeObject]);

    // Handle object selection from dropdown
    const handleSelectObject = (value) => {
        const selected = groupObjects[parseInt(value)];
        setSelectedObject(selected);
        setActiveObject(selected);
    };

    // Don't render if there's no active group
    if (!activeObject || activeObject.type !== 'group') {
        return null;
    }

    console.log(selectedObject);
    console.log(selectedObject?.group);
    console.log(selectedObject?.fill);

    return (
        <div>
            <Card className="p-2">
                <h2 className='font-bold mb-2'>Group Objects</h2>
                <div className='flex flex-col items-center justify-center'>
                    <Select
                        onValueChange={handleSelectObject}
                        value={selectedObject ? groupObjects.indexOf(selectedObject).toString() : undefined}
                    >
                        <SelectTrigger className="w-[200px]">
                            <SelectValue placeholder="Select object" />
                        </SelectTrigger>
                        <SelectContent>
                            {groupObjects.map((object, index) => (
                                <SelectItem key={index} value={index.toString()}>
                                    {object.name || `Object ${index + 1}`}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {selectedObject && (
                    <div className='flex items-center justify-center bg-muted rounded-md my-2 mx-auto'>
                        <svg viewBox='0 0 24 24'>
                            {selectedObject?.fill?.coords && selectedObject?.fill?.colorStops && (
                                <defs>
                                    <linearGradient id="gradient1"
                                        x1={selectedObject.fill.coords.x1 || 0}
                                        y1={selectedObject.fill.coords.y1 || 0}
                                        x2={selectedObject.fill.coords.x2 || 1}
                                        y2={selectedObject.fill.coords.y2 || 1}>
                                        {selectedObject.fill.colorStops.map((stop, index) => (
                                            <stop key={index}
                                                offset={`${(stop.offset || 0) * 100}%`}
                                                stopColor={stop.color || 'black'} />
                                        ))}
                                    </linearGradient>
                                </defs>
                            )}
                            <path
                                d={selectedObject?.d}
                                fill={selectedObject?.fill?.coords ? 'url(#gradient1)' : selectedObject?.fill}
                                stroke={selectedObject?.stroke}
                            ></path>
                        </svg>
                    </div>
                )}
            </Card>
            <Separator className="my-2" />
        </div>
    );
};
export default SelectObjectFromGroup;