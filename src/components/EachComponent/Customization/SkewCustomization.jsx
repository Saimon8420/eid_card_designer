import React, { useContext, useEffect, useState, useCallback } from 'react'
import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';

const SkewCustomization = React.memo(() => {
    const { canvas } = useContext(CanvasContext);
    const { activeObject } = useContext(ActiveObjectContext);
    const [skewX, setSkewX] = useState(0);
    const [skewY, setSkewY] = useState(0);

    useEffect(() => {
        if (activeObject) {
            setSkewX(activeObject?.skewX || 0);
            setSkewY(activeObject?.skewY || 0);
        }
    }, [activeObject])

    const handleSkewXChange = useCallback((value) => {
        setSkewX(value[0]);
        if (activeObject && canvas) {
            activeObject.set({ skewX: value[0] });
            activeObject.setCoords();
            canvas.renderAll();
        }
    }, [activeObject, canvas]);

    const handleSkewYChange = useCallback((value) => {
        setSkewY(value[0]);
        if (activeObject && canvas) {
            activeObject.set({ skewY: value[0] });
            activeObject.setCoords();
            canvas.renderAll();
        }
    }, [activeObject, canvas]);

    return (
        <div className="min-w-0">
            <div className="w-full min-w-0">
                <Label className="mb-2">X: {skewX}°</Label>
                <Slider
                    min={-90}
                    max={90}
                    step={1}
                    value={[skewX]}
                    onValueChange={handleSkewXChange}
                />
            </div>
            <div className="w-full min-w-0">
                <Label className="mb-2">Y: {skewY}°</Label>
                <Slider
                    min={-90}
                    max={90}
                    step={1}
                    value={[skewY]}
                    onValueChange={handleSkewYChange}
                />
            </div>
        </div>
    )
});

SkewCustomization.displayName = 'SkewCustomization';

export default SkewCustomization
