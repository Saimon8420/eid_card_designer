const loadCanvasState = (state) => {
    if (!canvas2) {
        console.error('Canvas2 is not initialized!');
        return;
    }
    try {
        const canvasData = typeof state === 'string' ? JSON.parse(state) : state;

        // Clear the existing canvas
        canvas2.clear();

        // Set the background color if it exists
        if (canvasData.backgroundColor) {
            canvas2.set({ backgroundColor: canvasData.backgroundColor });
        }

        // Function to load background image
        const loadBackgroundImage = () => {
            return new Promise((resolve) => {
                if (!canvasData.background) {
                    resolve();
                    return;
                }

                const imgElement = new Image();
                imgElement.crossOrigin = 'anonymous'; // Handle CORS if needed

                imgElement.onload = () => {
                    const imgInstance = new fabric.Image(imgElement, {
                        originX: canvasData.background.originX || 'left',
                        originY: canvasData.background.originY || 'top',
                        scaleX: canvasData.background.scaleX || canvas2.width / imgElement.width,
                        scaleY: canvasData.background.scaleY || canvas2.height / imgElement.height,
                        opacity: canvasData.background.opacity || 1,
                    });

                    // Set background image using the set method
                    canvas2.set({ backgroundImage: imgInstance });
                    resolve();
                };

                imgElement.onerror = () => {
                    console.error("Failed to load the background image");
                    resolve(); // Resolve anyway to continue loading objects
                };

                imgElement.src = canvasData.background.src;
            });
        };

        // Function to load objects
        const loadObjects = () => {
            return new Promise((resolve) => {
                canvas2.loadFromJSON({ objects: canvasData.objects }, () => {
                    resolve();
                }, (obj, element) => {
                    return obj;
                });
            });
        };

        // Load background image and objects if they exist
        const loadTasks = [];
        if (canvasData.background || canvasData.objects?.length) {
            if (canvasData.background) {
                loadTasks.push(loadBackgroundImage());
            }
            if (canvasData.objects?.length) {
                loadTasks.push(loadObjects());
            }

            Promise.all(loadTasks)
                .then(() => {
                    canvas2.requestRenderAll(); // Ensure re-rendering
                })
                .catch((error) => {
                    console.error('Error during canvas loading:', error);
                });
        } else {
            // If only background color exists
            if (canvasData.backgroundColor) {
                canvas2.requestRenderAll(); // Apply background color and render
            }
        }

    } catch (error) {
        console.error('Error loading canvas state:', error);
    }
};


// for download image/canvas
const exportScaledCanvasImage = (scale = 2) => {
    if (canvas) {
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
    }
};