import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useContext, useState, useEffect, useCallback } from 'react'

const RotateCustomization = () => {
    const { canvas } = useContext(CanvasContext);
    const { activeObject } = useContext(ActiveObjectContext);

    const [rotationAngle, setRotationAngle] = useState(0);

    useEffect(() => {
        if (activeObject) {
            setRotationAngle(activeObject?.angle || 0)
        }
    }, [activeObject])

    const handleRotation = useCallback((angle) => {
        if (!activeObject || !canvas) return;
        activeObject.set({ angle });
        activeObject.setCoords();
        setRotationAngle(angle);
        canvas.renderAll();
    }, [activeObject, canvas]);

    const handleSliderChange = useCallback((value) => {
        handleRotation(value[0]);
    }, [handleRotation]);

    return (
        <div className="grid gap-2 pb-1 min-w-0">
            <Label>Rotation Angle: {rotationAngle}°</Label>
            <Slider
                min={0}
                max={360}
                step={1}
                value={[rotationAngle]}
                onValueChange={handleSliderChange}
            />
        </div>
    );
};

export default RotateCustomization
