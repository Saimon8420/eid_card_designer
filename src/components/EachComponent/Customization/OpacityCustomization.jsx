import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useContext, useEffect, useState, useCallback } from 'react'

const OpacityCustomization = () => {
    const { activeObject } = useContext(ActiveObjectContext);
    const { canvas } = useContext(CanvasContext);

    const [opacity, setOpacity] = useState(1);

    useEffect(() => {
        if (activeObject) {
            setOpacity(activeObject?.opacity ?? 1);
        }
    }, [activeObject])

    const adjustBackgroundOpacity = useCallback((value) => {
        setOpacity(value);
        if (activeObject && canvas) {
            activeObject.set("opacity", value);
            canvas.renderAll();
        }
    }, [activeObject, canvas]);

    const handleSliderChange = useCallback((value) => {
        adjustBackgroundOpacity(value[0]);
    }, [adjustBackgroundOpacity]);

    return (
        <div className='grid gap-2 pt-1 min-w-0'>
            <Label>
                Adjust Opacity:
            </Label>
            <Slider
                value={[opacity]}
                min={0.0}
                max={1.0}
                step={0.01}
                onValueChange={handleSliderChange}
            />
        </div>
    )
}

export default OpacityCustomization
