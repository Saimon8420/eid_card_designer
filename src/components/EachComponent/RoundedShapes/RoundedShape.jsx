import React, { useContext } from 'react'
import { ArrowBigRight, Diamond, Hexagon, Octagon, Pentagon, Sparkle, Square, Star, Triangle } from 'lucide-react'
import ReactDOMServer from "react-dom/server";
import { fabric } from 'fabric';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const RoundedShape = () => {
    const { canvas } = useContext(CanvasContext);
    const { setActiveObject } = useContext(ActiveObjectContext);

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

    const addObject = (icon) => {
        if (!canvas) {
            console.error("Canvas is not initialized.");
            return;
        }
        const svgString = ReactDOMServer.renderToStaticMarkup(icon);

        if (!svgString) {
            console.error("Failed to retrieve SVG string from icon.");
            return;
        }
        // Load SVG onto the Fabric.js canvas
        fabric.loadSVGFromString(svgString, (objects, options) => {
            if (!objects || !options) {
                console.error("Failed to parse SVG.");
                return;
            }

            const iconGroup = fabric.util.groupSVGElements(objects, options);
            iconGroup.set({
                left: canvas.width / 2,
                top: canvas.height / 2,
                originX: 'center',
                originY: 'center',
                fill: "#f09b0a",
                scaleX: 6,
                scaleY: 6,
                strokeWidth: 0,
                // rx: 0,
                // x: 0,
                // y: 0,
            });
            canvas.add(iconGroup);
            canvas.setActiveObject(iconGroup);
            setActiveObject(iconGroup)
            canvas.renderAll();
        });
    };

    return (
        <Card className="p-2 bg-gradient-to-br from-white to-gray-100 rounded-xl shadow-lg">
            <h2 className="font-semibold text-sm mb-1">Rounded Shapes</h2>
            <Separator className="my-2" />
            <div className="grid grid-cols-3 gap-y-4 gap-x-2">
                {shapes.map((shape, index) => (
                    <button
                        key={index}
                        className="group flex flex-col items-center justify-center p-1 bg-secondary rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                        onClick={() => addObject(shape.icon)}
                    >
                        <div className="text-orange-600 group-hover:text-orange-500 transition-colors duration-300">
                            {React.cloneElement(shape.icon, { size: 36 })}
                        </div>
                        {/* <span className="text-xs font-bold text-gray-700 group-hover:text-blue-600 transition-colors duration-300">{shape.name}</span> */}
                    </button>
                ))}
            </div>
        </Card>
    )
}

export default RoundedShape