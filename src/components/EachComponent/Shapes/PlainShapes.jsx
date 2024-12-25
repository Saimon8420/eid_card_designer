import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import React, { useContext } from 'react'
import ReactDOMServer from "react-dom/server";
import { fabric } from 'fabric';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge, Circle, Heart, Shield } from 'lucide-react';

const PlainShapes = () => {
    const { canvas } = useContext(CanvasContext);
    const { setActiveObject } = useContext(ActiveObjectContext);

    const shapes = [
        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" className="lucide lucide-arrow-big-left" fill='orange'>
                <path d="M18 15H12v4L5 12l7-7v4h6v6z" />
            </svg>, name: 'Arrow'
        },

        { icon: <Badge />, name: 'Badge' },
        { icon: <Circle />, name: 'Circle' },

        { icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill='orange' className="lucide lucide-club"><path d="M17.28 9.05a5.5 5.5 0 1 0-10.56 0A5.5 5.5 0 1 0 12 17.66a5.5 5.5 0 1 0 5.28-8.6Z" /></svg>, name: 'Club' },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" className="lucide lucide-cross">
                <path d="M4 12h16M12 4v16" />
            </svg>, name: 'Cross'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" className="lucide lucide-diamond">
                <path d="M12 2L22 12L12 22L2 12Z" />
            </svg>, name: 'Diamond'
        },

        { icon: <Heart />, name: 'Heart' },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" className="lucide lucide-hexagon">
                <path d="M12 2L21 8v8l-9 6-9-6V8L12 2z" />
            </svg>, name: 'Hexagon'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="white" stroke="#ea580c" strokeWidth="2" strokeLinecap="butt" strokeLinejoin="miter" className="lucide lucide-arrow-right">
                <path d="M5 12h14" />
            </svg>, name: 'Line'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" stroke="#ec7e7e" strokeWidth="0" className="lucide lucide-octagon">
                <path d="M4 8 L8 4 H16 L20 8 V16 L16 20 H8 L4 16 Z" />
            </svg>, name: 'Octagon'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" className="lucide lucide-pentagon">
                <path d="M2 11 L12 2 L22 11 L19 21 L5 21 Z" />
            </svg>, name: 'Pentagon'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill='orange' className="lucide lucide-rectangle-horizontal">
                <path d="M2 6h20v12H2z" />
            </svg>, name: 'Rectangle'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" className="lucide lucide-triangle-right">
                <path d="M2 4 L22 20 L2 20 Z" />
            </svg>, name: 'Right Triangle'
        },


        {
            icon: <Shield fill="orange" stroke="0" />, name: 'Shield'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" className="lucide lucide-square">
                <path d="M3 3h18v18H3z" />
            </svg>, name: 'Rectangle Square'
        },


        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" className="lucide lucide-star">
                <path d="M12 2 L14.85 8.9 L22 10 L16.5 14.5 L18 21 L12 17.5 L6 21 L7.5 14.5 L2 10 L9.15 8.9 Z" />
            </svg>, name: 'Star'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" className="lucide lucide-triangle">
                <path d="M12 4L4 20h16L12 4Z" />
            </svg>, name: 'Triangle'
        },

        {
            icon: <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="orange" className="lucide lucide-rectangle-vertical scale-125">
                <path d="M6 2h12v20H6z" />
            </svg>, name: 'Rectangle Vertical'
        },

    ];

    const addObject = (icon, name) => {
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
            if (name === "Line") {
                iconGroup.set({
                    strokeWidth: 2,
                })
            }
            canvas.add(iconGroup);
            canvas.setActiveObject(iconGroup);
            setActiveObject(iconGroup)
            canvas.renderAll();
        });
    };

    return (
        <Card className="p-2 bg-gradient-to-br from-white to-gray-100 rounded-xl shadow-lg">
            <h2 className="font-semibold text-sm mb-1">Plain Shapes</h2>
            <Separator className="my-2" />
            <div className="grid grid-cols-3 gap-y-4 gap-x-2">
                {shapes.map((shape, index) => (
                    <button
                        key={index}
                        className="group flex flex-col items-center justify-center p-1 bg-secondary rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
                        onClick={() => addObject(shape.icon, shape.name)}
                    >
                        <div className="text-orange-600 group-hover:text-orange-500 transition-colors duration-300">
                            {React.cloneElement(shape.icon, { size: 36, fill: "#ea580c" })}
                        </div>
                        {/* <span className="text-xs font-bold text-gray-700 group-hover:text-blue-600 transition-colors duration-300">{shape.name}</span> */}
                    </button>
                ))}
            </div>
        </Card>
    )
}

export default PlainShapes