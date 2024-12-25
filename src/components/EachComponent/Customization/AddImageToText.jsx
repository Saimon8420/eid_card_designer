import { useContext } from 'react';
import * as fabric from 'fabric'; // v6
import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Input } from '@/components/ui/input';

const AddImageText = () => {
    const { activeObject } = useContext(ActiveObjectContext);
    const { canvas } = useContext(CanvasContext);

    // Handle user image upload
    const handleImageUpload = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();

            reader.onload = (e) => {
                const imgElement = new Image();
                imgElement.src = e.target.result;

                imgElement.onload = () => {
                    // Check if the active object is an instance of 'i-text'
                    if (activeObject && activeObject.type === 'i-text') {
                        // Create a Fabric BaseImage object from the uploaded image
                        const image = new fabric.BaseImage(imgElement, {
                            left: 0, // Set the left position as needed
                            top: 0,  // Set the top position as needed
                            width: activeObject.width, // Scale the image width to match text
                            height: activeObject.height, // Scale the image height to match text
                        });

                        // Set the text object as the clipping path for the image
                        image.clipPath = activeObject;

                        // Set the fill of the text to be transparent to only show the clipped path
                        activeObject.set({ fill: 'rgba(255, 255, 255, 0)' });

                        // Add the image to the canvas
                        canvas.add(image);

                        // Render the canvas
                        canvas.requestAll();
                    } else {
                        console.warn('No active text object found or active object is not of type i-text.');
                    }
                };

                imgElement.onerror = () => {
                    console.error('Failed to load the image.');
                };
            };

            reader.readAsDataURL(file); // Convert image file to base64
        }
    };

    return (
        <div>
            <div>
                <Input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    style={{ marginBottom: '10px' }}
                />
            </div>
        </div>
    );
};

export default AddImageText;
