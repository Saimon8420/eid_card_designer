import { Separator } from '../ui/separator';
import FlipCustomization from './Customization/FlipCustomization';
import RotateCustomization from './Customization/RotateCustomization';
import SkewCustomization from './Customization/SkewCustomization';
import ShadowCustomization from './Customization/ShadowCustomization';
import TextCustomization from './Customization/TextCustomization';
import AddImageIntoShape from './Customization/AddImageIntoShape';
import ScaleObjects from './Customization/ScaleObjects';
import ApplyColor from './ApplyColor';
import OpacityCustomization from './Customization/OpacityCustomization';
import StrokeCustomization from './Customization/StrokeCustomization';
import { useContext } from 'react';
import CanvasContext from '../Context/canvasContext/CanvasContext';
import { Card } from '../ui/card';
import PositionCustomization from './Customization/PositionCustomization';
import CollapsibleComponent from './Customization/CollapsibleComponent';
import ImageCustomization from './Customization/ImageCustomization';
import SelectObjectFromGroup from './Customization/SelectObjectFromGroup';
import LockObject from './Customization/LockObject';

const CustomizeShape = () => {
    const { canvas } = useContext(CanvasContext);
    const activeObject = canvas?.getActiveObject();
    const activeObjectType = activeObject?.type;
    const hasClipPath = !!activeObject?.clipPath;
    const customClipPath = activeObject?.isClipPath;

    // Return message if no active object is selected
    if (!activeObject) {
        return <p className='text-sm font-semibold'>No active object found</p>;
    }

    // console.log(activeObject?.type);

    return (
        <div className='p-1'>

            <LockObject />
            <Separator className="my-2" />

            <SelectObjectFromGroup />

            {/* Apply fill and background color */}
            {(activeObjectType !== 'image' && !hasClipPath && !customClipPath) && <ApplyColor />}

            {/* Apply stroke and stroke color */}
            {(!customClipPath) && <><StrokeCustomization /><Separator className="my-2" /></>}

            {
                activeObject?.type !== "group" &&
                <><PositionCustomization /><Separator className="my-2" />
                </>
            }

            {/* Controls for opacity, flip, and rotation */}
            <Card className="p-2">
                <CollapsibleComponent text={"Opacity, Flip, Rotate Control"}>
                    <div className="space-y-2">
                        <OpacityCustomization />
                        <FlipCustomization />
                        <RotateCustomization />
                    </div>
                </CollapsibleComponent>
            </Card>
            <Separator className="my-2" />

            {/* Skew Customization */}
            <SkewCustomization />
            <Separator className="my-2" />

            {/* Scale Objects */}
            <ScaleObjects />
            <Separator className="my-2" />

            {/* Shadow Customization */}
            <ShadowCustomization />
            <Separator className="my-2" />

            {/* Text Customization */}
            {activeObjectType === 'text' && <TextCustomization />}
            <Separator className="my-2" />

            {/* Add image into shape */}
            <AddImageIntoShape />
            <Separator className="my-2" />

            {/* Image Customization */}
            {(activeObjectType === 'image' || hasClipPath) && (
                <Card className="p-2">
                    <CollapsibleComponent text={"Image Customization"}>
                        <ImageCustomization />
                    </CollapsibleComponent>
                </Card>
            )}
        </div>
    )
}

export default CustomizeShape