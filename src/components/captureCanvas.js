const exportScaledCanvasImage = (scale = 2, clipRect = null) => {
    if (canvas) {
        // If a clipPath is provided, apply it to the canvas
        if (clipRect) {
            canvas.set("clipPath", clipRect);
        }

        // Export the image with the scale
        const imageBase64 = canvas.toDataURL({
            format: 'png', // or 'jpeg'
            quality: 1,    // (0 to 1) for JPEG compression, ignored for PNG
            multiplier: scale, // Scale the canvas size
        });

        // Download the scaled image
        const link = document.createElement('a');
        link.href = imageBase64;
        link.download = `canvas-image-${scale}x.png`;
        link.click();

        // After downloading, clear the clipping (optional)
        if (clipRect) {
            canvas.setClipPath(null);
        }
    }
};

// Example: Crop area and then export
const clipRect = new fabric.Rect({
    left: canvas?.getWidth() / 2,
    top: canvas?.getHeight() / 2,
    originX: 'center', // Use center origin
    originY: 'center',
    width: 200,   // Size of the clip area
    height: 200,  // Size of the clip area
    absolutePositioned: true, // Ensure clipping path stays in place
});