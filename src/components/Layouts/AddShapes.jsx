import RoundedShape from '../EachComponent/RoundedShapes/RoundedShape'
import PlainShapes from '../EachComponent/Shapes/PlainShapes'
import { Card } from '../ui/card'
import { Separator } from '../ui/separator'
import CustomShape from '../EachComponent/CustomShape/CustomShape'
import { useContext } from 'react'
import CanvasContext from '../Context/canvasContext/CanvasContext'
import ActiveObjectContext from '../Context/activeObject/ObjectContext'
import { fabric } from 'fabric'
import { Button } from '../ui/button'
import { Type } from "lucide-react";

const AddShapes = () => {
    const { canvas } = useContext(CanvasContext);
    const { setActiveObject } = useContext(ActiveObjectContext);

    const addText = () => {
        if (canvas) {
            const text = new fabric.IText('Editable Text', {
                left: 100,
                top: 100,
                fontFamily: 'Poppins',
                fontSize: 16,
            });
            // Add the text to the canvas and re-render
            canvas.add(text);
            // canvas.clipPath = text;
            canvas.setActiveObject(text);
            setActiveObject(text);
            canvas.renderAll();
        }
    };

    return (
        <div className='flex gap-2 item-center flex-col justify-center p-1 overflow-hidden'>
            <Card className="p-2">
                <h2 className="font-semibold text-sm text-left">Add Text</h2>
                <Separator className="my-2" />
                <div>
                    <Button
                        onClick={() => {
                            addText();
                        }}
                    >
                        <Type className="h-4 w-4" />
                        Editable text
                    </Button>
                </div>
            </Card>

            <Card className='grid gap-0 p-2'>
                <h2 className="font-semibold text-sm">Custom Shapes</h2>
                <Separator className="my-2" />
                <div>
                    <CustomShape />
                </div>
            </Card>
            <div>
                <RoundedShape />
            </div>

            <div>
                <PlainShapes />
            </div>
        </div>
    )
}

export default AddShapes