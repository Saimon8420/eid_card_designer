import React, { useContext, useEffect, useState, useCallback } from 'react';
import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const PositionCustomization = React.memo(() => {
    const { canvas } = useContext(CanvasContext)
    const { activeObject } = useContext(ActiveObjectContext)

    const [objectPosition, setObjectPosition] = useState({ left: 50, top: 50 })

    useEffect(() => {
        if (activeObject) {
            setObjectPosition({
                left: Math.round(activeObject.left || 0),
                top: Math.round(activeObject.top || 0),
            })
        }
    }, [activeObject])

    const updateObjectPosition = useCallback((key, value) => {
        setObjectPosition((prev) => {
            const updated = { ...prev, [key]: value };
            if (canvas && activeObject) {
                activeObject.set(updated);
                activeObject.setCoords();
                canvas.renderAll();
            }
            return updated;
        });
    }, [canvas, activeObject]);

    const handleInputChange = useCallback((key, value) => {
        const numValue = parseInt(value, 10)
        if (!isNaN(numValue)) {
            updateObjectPosition(key, numValue)
        }
    }, [updateObjectPosition]);

    const handleSliderChange = useCallback((key, value) => {
        updateObjectPosition(key, value[0])
    }, [updateObjectPosition]);

    const adjustPosition = useCallback((key, delta) => {
        setObjectPosition((prev) => {
            const newValue = prev[key] + delta;
            const updated = { ...prev, [key]: newValue };
            if (canvas && activeObject) {
                activeObject.set(updated);
                activeObject.setCoords();
                canvas.renderAll();
            }
            return updated;
        });
    }, [canvas, activeObject]);

    return (
        <div className="space-y-4 min-w-0">
            <div className="space-y-3 min-w-0">
                        <div className="space-y-1 min-w-0">
                            <Label htmlFor="position-left">Left</Label>
                            <div className="flex items-center gap-2 min-w-0">
                                <Input
                                    id="position-left"
                                    type="number"
                                    value={objectPosition.left}
                                    onChange={(e) => handleInputChange('left', e.target.value)}
                                    className="w-16 shrink-0"
                                />
                                <Slider
                                    min={0}
                                    max={canvas ? canvas.width : 1000}
                                    step={1}
                                    value={[objectPosition.left]}
                                    onValueChange={(value) => handleSliderChange('left', value)}
                                    className="min-w-0 flex-1"
                                />
                            </div>
                        </div>
                        <div className="space-y-1 min-w-0">
                            <Label htmlFor="position-top">Top</Label>
                            <div className="flex items-center gap-2 min-w-0">
                                <Input
                                    id="position-top"
                                    type="number"
                                    value={objectPosition.top}
                                    onChange={(e) => handleInputChange('top', e.target.value)}
                                    className="w-16 shrink-0"
                                />
                                <Slider
                                    min={0}
                                    max={canvas ? canvas.height : 1000}
                                    step={1}
                                    value={[objectPosition.top]}
                                    onValueChange={(value) => handleSliderChange('top', value)}
                                    className="min-w-0 flex-1"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="w-32 h-32 grid grid-cols-3 gap-1 p-2 mx-auto">
                        <div className="col-start-2">
                            <Button
                                onClick={() => adjustPosition('top', -1)}
                                aria-label="Move up"
                                variant="outline"
                                size="icon"
                                className="w-full h-full"
                            >
                                <ArrowUp className="w-4 h-4" />
                            </Button>
                        </div>
                        <div className="col-start-1 row-start-2">
                            <Button
                                onClick={() => adjustPosition('left', -1)}
                                aria-label="Move left"
                                variant="outline"
                                size="icon"
                                className="w-full h-full"
                            >
                                <ArrowLeft className="w-4 h-4" />
                            </Button>
                        </div>
                        <div className="col-start-3 row-start-2">
                            <Button
                                onClick={() => adjustPosition('left', 1)}
                                aria-label="Move right"
                                variant="outline"
                                size="icon"
                                className="w-full h-full"
                            >
                                <ArrowRight className="w-4 h-4" />
                            </Button>
                        </div>
                        <div className="col-start-2 row-start-3">
                            <Button
                                onClick={() => adjustPosition('top', 1)}
                                aria-label="Move down"
                                variant="outline"
                                size="icon"
                                className="w-full h-full"
                            >
                                <ArrowDown className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
        </div>
    )
});

PositionCustomization.displayName = 'PositionCustomization';

export default PositionCustomization
