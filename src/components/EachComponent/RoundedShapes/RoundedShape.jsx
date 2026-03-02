import React, { useContext, useCallback } from 'react'
import { ArrowBigRight, Diamond, Hexagon, Octagon, Pentagon, Sparkle, Square, Star, Triangle } from 'lucide-react'
import ReactDOMServer from "react-dom/server";
import { addSvgStringToCanvas } from '@/lib/canvas-utils';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';

const shapes = [
    { icon: <ArrowBigRight />, name: 'Arrow' },
    { icon: <Diamond />, name: 'Diamond' },
    { icon: <Hexagon />, name: 'Hexagon' },
    { icon: <Octagon />, name: 'Octagon' },
    { icon: <Pentagon />, name: 'Pentagon' },
    { icon: <Sparkle />, name: 'Sparkle' },
    { icon: <Square />, name: 'Square' },
    { icon: <Star />, name: 'Star' },
    { icon: <Triangle />, name: 'Triangle' },
];

const RoundedShape = React.memo(() => {
    const { canvas } = useContext(CanvasContext);
    const { setActiveObject } = useContext(ActiveObjectContext);

    const addObject = useCallback((icon) => {
        if (!canvas) return;
        const svgString = ReactDOMServer.renderToStaticMarkup(icon);
        if (!svgString) return;

        addSvgStringToCanvas(canvas, svgString, { stroke: "#ffffff" }, setActiveObject);
    }, [canvas, setActiveObject]);

    return (
        <div>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Rounded Shapes</h2>
            <div className="grid grid-cols-3 gap-2">
                {shapes.map((shape, index) => (
                    <button
                        key={index}
                        className="group flex flex-col items-center justify-center p-2 bg-secondary/50 rounded-lg hover:bg-accent hover:shadow-md transition-all duration-150"
                        onClick={() => addObject(shape.icon)}
                    >
                        <div className="text-orange-500 transition-colors duration-150">
                            {React.cloneElement(shape.icon, { size: 28 })}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    )
});

RoundedShape.displayName = 'RoundedShape';

export default RoundedShape
