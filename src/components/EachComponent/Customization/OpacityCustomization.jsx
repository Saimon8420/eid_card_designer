import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useContext, useEffect, useState } from 'react'

const OpacityCustomization = () => {
    const { activeObject } = useContext(ActiveObjectContext);
    const { canvas } = useContext(CanvasContext);

    const [opacity, setOpacity] = useState(0);

    useEffect(() => {
        if (activeObject) {
            setOpacity(activeObject?.opacity);
        }
    }, [activeObject])

    const adjustBackgroundOpacity = (value) => {
        setOpacity(value);
        if (activeObject) {
            activeObject.set("opacity", opacity); // Update the opacity
            canvas.renderAll(); // Re-render the canvas
        }
    };

    return (
        <div className='grid gap-2 pt-1'>
            <Label>
                Adjust Opacity:
            </Label>
            <Slider
                value={[opacity]}
                min={0.0}
                max={1.0}
                step={0.01} // Step size for fine control
                onValueChange={(value) => {
                    const newOpacity = value[0]; // Extract slider value
                    adjustBackgroundOpacity(newOpacity); // Adjust Fabric.js background opacity
                }}
            />
        </div>
    )
}

export default OpacityCustomization