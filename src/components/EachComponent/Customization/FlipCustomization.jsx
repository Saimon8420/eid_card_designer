import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { FlipHorizontal, FlipVertical } from 'lucide-react';
import { useContext, useEffect, useState } from 'react'

const FlipCustomization = () => {
    const { canvas } = useContext(CanvasContext);
    const { activeObject } = useContext(ActiveObjectContext);

    const [isFlippedHorizontal, setIsFlippedHorizontal] = useState(false);
    const [isFlippedVertical, setIsFlippedVertical] = useState(false);

    useEffect(() => {
        if (activeObject) {
            setIsFlippedHorizontal(activeObject.flipX || false);
            setIsFlippedVertical(activeObject.flipY || false);
        }
    }, [activeObject])

    useEffect(() => {
        if (activeObject) {
            activeObject.set({
                flipX: isFlippedHorizontal,
                flipY: isFlippedVertical,
            });
            canvas.renderAll();
        }
    }, [isFlippedHorizontal, isFlippedVertical, activeObject, canvas]);

    const handleFlip = (direction) => {
        if (direction === 'horizontal') {
            setIsFlippedHorizontal(!isFlippedHorizontal);
        } else {
            setIsFlippedVertical(!isFlippedVertical);
        }
    }

    return (
        <div>
            <Separator className="my-2" />
            <div className="space-y-1">
                <h2 className='font-bold'>Flip:</h2>
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                        <FlipHorizontal className="h-4 w-4" />
                        <Label htmlFor="flip-horizontal">Horizontal</Label>
                    </div>
                    <Switch
                        id="flip-horizontal"
                        checked={isFlippedHorizontal}
                        onCheckedChange={() => handleFlip('horizontal')}
                    />
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1">
                        <FlipVertical className="h-4 w-4" />
                        <Label htmlFor="flip-vertical">Vertical</Label>
                    </div>
                    <Switch
                        id="flip-vertical"
                        checked={isFlippedVertical}
                        onCheckedChange={() => handleFlip('vertical')}
                    />
                </div>
            </div>
            <Separator className="my-2" />
        </div>
    )
}

export default FlipCustomization