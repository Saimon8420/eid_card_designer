import React, { useContext, useEffect, useState, useCallback } from "react";
import ActiveObjectContext from "@/components/Context/activeObject/ObjectContext";
import CanvasContext from "@/components/Context/canvasContext/CanvasContext";
import { Input } from "@/components/ui/input";

const ScaleObjects = React.memo(() => {
    const { canvas } = useContext(CanvasContext);
    const { activeObject } = useContext(ActiveObjectContext);
    const [scaleX, setScaleX] = useState(1);
    const [scaleY, setScaleY] = useState(1);

    useEffect(() => {
        if (activeObject) {
            setScaleX(activeObject?.scaleX || 1);
            setScaleY(activeObject?.scaleY || 1);
        }
    }, [activeObject])

    const handleScaleXChange = useCallback((value) => {
        const newScaleX = Math.max(0.001, value);
        setScaleX(newScaleX);
        if (canvas && activeObject) {
            activeObject.scaleX = newScaleX;
            activeObject.setCoords();
            canvas.renderAll();
        }
    }, [canvas, activeObject]);

    const handleScaleYChange = useCallback((value) => {
        const newScaleY = Math.max(0.001, value);
        setScaleY(newScaleY);
        if (canvas && activeObject) {
            activeObject.scaleY = newScaleY;
            activeObject.setCoords();
            canvas.renderAll();
        }
    }, [canvas, activeObject]);

    return (
        <div className="grid grid-cols-2 items-center gap-1">
            <div className="flex flex-col space-y-1">
                <label className="text-xs font-medium">X: {scaleX.toFixed(3)}</label>
                <Input
                    type="number"
                    step="0.010"
                    min="0.001"
                    value={scaleX}
                    onChange={(e) => {
                        const inputValue = parseFloat(e.target.value);
                        if (!isNaN(inputValue)) handleScaleXChange(inputValue);
                    }}
                />
            </div>
            <div className="flex flex-col space-y-1">
                <label className="text-xs font-medium">Y: {scaleY.toFixed(3)}</label>
                <Input
                    type="number"
                    step="0.010"
                    min="0.001"
                    value={scaleY}
                    onChange={(e) => {
                        const inputValue = parseFloat(e.target.value);
                        if (!isNaN(inputValue)) handleScaleYChange(inputValue);
                    }}
                />
            </div>
        </div>
    );
});

ScaleObjects.displayName = 'ScaleObjects';

export default ScaleObjects;
