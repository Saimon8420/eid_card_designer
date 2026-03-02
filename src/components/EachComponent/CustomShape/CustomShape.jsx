import React, { useContext, useCallback } from 'react'
import { addSvgUrlToCanvas } from '@/lib/canvas-utils';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import { shapes } from './shapes';

const CustomShape = React.memo(() => {
    const { canvas } = useContext(CanvasContext);
    const { setActiveObject } = useContext(ActiveObjectContext);

    const addShape = useCallback((source) => {
        if (!canvas || !source) return;
        addSvgUrlToCanvas(canvas, source, {}, setActiveObject);
    }, [canvas, setActiveObject]);

    return (
        <div className="rounded-md grid grid-cols-3 gap-2 p-2">
            {shapes.map((each) => (
                <div
                    key={each.shape}
                    className="relative aspect-square flex items-center justify-center bg-secondary rounded-md cursor-pointer"
                    onClick={() => addShape(each.source)}
                >
                    <img
                        src={each.source}
                        alt={`Shape ${each.shape}`}
                        className="max-w-full max-h-full p-1 object-contain hover:bg-accent rounded-md transition-colors duration-150"
                    />
                </div>
            ))}
        </div>
    )
});

CustomShape.displayName = 'CustomShape';

export default CustomShape
