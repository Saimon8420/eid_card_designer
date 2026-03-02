import React, { useContext, useEffect, useState, useCallback } from 'react'
import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { FlipHorizontal, FlipVertical } from 'lucide-react';

const FlipCustomization = React.memo(() => {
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
        if (activeObject && canvas) {
            activeObject.set({
                flipX: isFlippedHorizontal,
                flipY: isFlippedVertical,
            });
            canvas.renderAll();
        }
    }, [isFlippedHorizontal, isFlippedVertical, activeObject, canvas]);

    const handleFlipHorizontal = useCallback(() => {
        setIsFlippedHorizontal((prev) => !prev);
    }, []);

    const handleFlipVertical = useCallback(() => {
        setIsFlippedVertical((prev) => !prev);
    }, []);

    return (
        <div className="space-y-1">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1">
                    <FlipHorizontal className="h-4 w-4" />
                    <Label htmlFor="flip-horizontal">Horizontal</Label>
                </div>
                <Switch
                    id="flip-horizontal"
                    checked={isFlippedHorizontal}
                    onCheckedChange={handleFlipHorizontal}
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
                    onCheckedChange={handleFlipVertical}
                />
            </div>
        </div>
    )
});

FlipCustomization.displayName = 'FlipCustomization';

export default FlipCustomization
