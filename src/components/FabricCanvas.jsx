import React, { useEffect, useRef, useState } from 'react';
import { fabric } from 'fabric';

const FabricCanvas = () => {
    const canvasRef = useRef(null);
    const [canvas, setCanvas] = useState(null);

    // Canvas settings
    const canvasSettings = {
        width: 800,
        height: 600,
    };

    useEffect(() => {
        // Initialize the canvas
        const newCanvas = new fabric.Canvas(canvasRef.current, {
            backgroundColor: 'black',
            selection: true,
            height: canvasSettings.height,
            width: canvasSettings.width,
            controlsAboveOverlay: true,
            preserveObjectStacking: true,
        });

        // Create the clipping path (rectangle)
        const clipPath = new fabric.Rect({
            width: 300,
            height: 300,
            left: (canvasSettings.width - 300) / 2,  // Center horizontally
            top: (canvasSettings.height - 300) / 2, // Center vertically
            fill: 'transparent',                     // Transparent fill
            stroke: 'red',                         // White outline
            strokeWidth: 2,
            absolutePositioned: true,                // Important for clipping path
        });

        // Apply the clipPath to the canvas
        newCanvas.clipPath = clipPath;

        // Add the clipping path to visualize it
        newCanvas.add(clipPath);

        // Add a sample object to the canvas
        const rect = new fabric.Rect({
            width: 100,
            height: 100,
            fill: 'orange',
            left: 200,
            top: 150,
        });
        newCanvas.add(rect);

        // Save the canvas instance
        setCanvas(newCanvas);

        // Clean up on unmount
        return () => {
            newCanvas.dispose();
        };
    }, []);

    return (
        <div>
            <canvas ref={canvasRef} />
        </div>
    );
};

export default FabricCanvas;
