import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { useContext, useEffect, useState } from 'react'
import CollapsibleComponent from './CollapsibleComponent';

const SkewCustomization = () => {
    const { canvas } = useContext(CanvasContext);
    const { activeObject } = useContext(ActiveObjectContext);
    const [skewX, setSkewX] = useState(0);
    const [skewY, setSkewY] = useState(0);

    useEffect(() => {
        if (activeObject) {
            setSkewX(activeObject?.skewX);
            setSkewY(activeObject?.skewY);
        }
    }, [activeObject])

    // Update skewX directly
    const handleSkewXChange = (value) => {
        setSkewX(value[0]);
        if (activeObject && canvas) {
            activeObject.set({ skewX: value[0] });
            canvas.discardActiveObject();
            canvas.setActiveObject(activeObject);
            canvas.renderAll();
        }
    };

    // Update skewY directly
    const handleSkewYChange = (value) => {
        setSkewY(value[0]);
        if (activeObject && canvas) {
            activeObject.set({ skewY: value[0] });
            canvas.discardActiveObject();
            canvas.setActiveObject(activeObject);
            canvas.renderAll();
        }
    };

    const content = () => {
        return (
            <div>
                <div className="w-full">
                    <Label className="mb-2">X: {skewX}°</Label>
                    <Slider
                        min={-90}
                        max={90}
                        step={1}
                        value={[skewX]}
                        onValueChange={(value) => {
                            handleSkewXChange(value)
                        }}
                    />
                </div>

                <div className="w-full">
                    <Label className="mb-2">Y: {skewY}°</Label>
                    <Slider
                        min={-90}
                        max={90}
                        step={1}
                        value={[skewY]}
                        onValueChange={(value) => {
                            handleSkewYChange(value)
                        }}
                    />
                </div>
            </div>
        )
    }

    return (
        <Card className="p-2">
            <CollapsibleComponent text={"Skew Control"}>
                {content()}
            </CollapsibleComponent>
        </Card>
    )
}

export default SkewCustomization