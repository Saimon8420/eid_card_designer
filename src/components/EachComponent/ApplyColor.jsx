import { useContext, useEffect, useState } from 'react'
import ActiveObjectContext from '../Context/activeObject/ObjectContext';
import CanvasContext from '../Context/canvasContext/CanvasContext';
import { fabric } from 'fabric';
import { debounce } from "lodash";
import { Separator } from '../ui/separator';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Card } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';
import CollapsibleComponent from './Customization/CollapsibleComponent';

const ApplyColor = () => {
    const [colorField, setColorField] = useState("fill");
    const [fillColor, setFillColor] = useState("");
    const [backgroundColor, setBackgroundColor] = useState("");
    const [gradientFillColors, setGradientFillColors] = useState({
        color1: "#f97316",
        color2: "#e26286",
    });
    const [colorType, setColorType] = useState("color"); // 'color' or 'gradient'
    const [gradientDirection, setGradientDirection] = useState("top-to-bottom");
    // get values from context
    const { activeObject } = useContext(ActiveObjectContext);
    const { canvas } = useContext(CanvasContext);

    // to get previous values from active object
    useEffect(() => {
        const handleObjectStyle = (object) => {
            if (object.fill) {
                if (typeof object.fill === "string") {
                    setColorType("color");
                } else if (object.fill instanceof fabric.Gradient) {
                    setColorType("gradient");
                }
            }

            // Handle solid colors
            if (object.fill && !object.fill.colorStops) {
                setFillColor(object.fill); // Solid fill
            }
            if (object.backgroundColor) {
                setBackgroundColor(object.backgroundColor); // Solid background color
            }

            // Handle gradients
            if (object.fill?.colorStops) {
                setGradientFillColors({
                    color1: object.fill.colorStops[0]?.color || "",
                    color2: object.fill.colorStops[1]?.color || "",
                });
            }
        };

        const processGroupObjects = (group) => {
            group._objects.forEach((obj) => {
                if (obj.type === "group") {
                    processGroupObjects(obj); // Recursively handle nested groups
                } else {
                    handleObjectStyle(obj); // Apply styles to child objects
                }
            });
        };

        if (activeObject) {
            if (activeObject.type === "group") {
                processGroupObjects(activeObject); // Process all objects in the group
            } else {
                handleObjectStyle(activeObject); // Handle single object
            }
        }
    }, [activeObject, colorField]);

    const handleSolidColorChange = debounce((newColor) => {
        if (colorField === "fill") {
            setFillColor(newColor)
        }
        else {
            setBackgroundColor(newColor)
        }
    }, 100);

    // Common debounce handler for updating colors
    const debouncedSetGradientColors = debounce((key, value) => {
        if (colorField === "fill") {
            setGradientFillColors((prev) => ({
                ...prev,
                [key]: value,
            }))
        }
    }, 300); // Adjust debounce delay as needed

    const handleColorChange = (key) => (e) => {
        const newColor = e.target.value;
        debouncedSetGradientColors(key, newColor);
    };

    // Apply color/gradient style to the selected object on the canvas
    const applyColor = () => {
        const applyStyleToObject = (object, style) => {
            if (colorType === "color") {
                if (colorField === "fill" && object.fill !== style.fill) {
                    object.set("fill", style.fill);
                }

                if (colorField === "background" && object.backgroundColor !== style.backgroundColor) {
                    object.set("backgroundColor", style.backgroundColor);
                }
            }

            if (colorType === "gradient" && colorField === "fill") {
                const width = object?.width || 0;
                const height = object?.height || 0;

                const coords = {
                    "top-to-bottom": { x1: 0, y1: 0, x2: 0, y2: height },
                    "bottom-to-top": { x1: 0, y1: height, x2: 0, y2: 0 },
                    "left-to-right": { x1: 0, y1: 0, x2: width, y2: 0 },
                    "right-to-left": { x1: width, y1: 0, x2: 0, y2: 0 },
                };

                const directionCoords = coords[gradientDirection];
                const gradient = new fabric.Gradient({
                    type: "linear",
                    gradientUnits: "pixels",
                    coords: directionCoords,
                    colorStops: [
                        { offset: 0, color: gradientFillColors.color1 },
                        { offset: 1, color: gradientFillColors.color2 },
                    ],
                });

                object.set("fill", gradient);
            }
        };

        const applyStyleRecursively = (object, style) => {
            if (object.type === "group" && object._objects) {
                // If the object is a group, iterate through its children
                object._objects.forEach((child) => applyStyleRecursively(child, style));
            } else {
                // If the object is not a group, apply the style directly
                applyStyleToObject(object, style);
            }
        };

        const style = {
            fill: fillColor,
            backgroundColor: backgroundColor,
        };

        applyStyleRecursively(activeObject, style);

        // Trigger re-render for the canvas
        canvas.renderAll();
    }

    const content = () => {
        return (
            <div>
                <div className="grid">
                    <div className="space-y-2">
                        <div className="space-y-2">
                            <Label htmlFor="colorField">Color Field</Label>
                            <Select value={colorField} onValueChange={(value) => setColorField(value)}>
                                <SelectTrigger id="colorField">
                                    <SelectValue placeholder="Select color field type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="fill">Fill</SelectItem>
                                    <SelectItem value="background">Background</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <Tabs value={colorType} onValueChange={(value) => setColorType(value)}>
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="color">Solid Color</TabsTrigger>
                                <TabsTrigger value="gradient" disabled={colorField === 'background'}>Gradient</TabsTrigger>
                            </TabsList>

                            <TabsContent value="color" className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="solidColor">Color</Label>
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            id="solidColor"
                                            type="color"
                                            value={colorField === "fill" ? fillColor : backgroundColor}
                                            onChange={(e) => handleSolidColorChange(e.target.value)}
                                            className="w-12 h-12 p-1 rounded-md"
                                        />
                                        <Input
                                            type="text"
                                            value={colorField === "fill" ? fillColor : backgroundColor}
                                            onChange={(e) => handleSolidColorChange(e.target.value)}
                                            className="flex-grow"
                                        />
                                    </div>
                                </div>

                                <div className="h-24 rounded-md" style={{
                                    backgroundColor: colorField === "fill" ? fillColor : backgroundColor,
                                }}></div>
                            </TabsContent>

                            <TabsContent value="gradient" className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="gradientDirection">Direction</Label>
                                    <Select value={gradientDirection} onValueChange={setGradientDirection}>
                                        <SelectTrigger id="gradientDirection">
                                            <SelectValue placeholder="Select direction" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="top-to-bottom">Top to Bottom</SelectItem>
                                            <SelectItem value="bottom-to-top">Bottom to Top</SelectItem>
                                            <SelectItem value="left-to-right">Left to Right</SelectItem>
                                            <SelectItem value="right-to-left">Right to Left</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="gradientColor1">Color 1</Label>
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            id="gradientColor1"
                                            type="color"
                                            value={gradientFillColors.color1}
                                            onChange={handleColorChange('color1')}
                                            className="w-12 h-12 p-1 rounded-md"
                                        />
                                        <Input
                                            type="text"
                                            value={gradientFillColors.color1}
                                            onChange={handleColorChange('color1')}
                                            className="flex-grow"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="gradientColor2">Color 2</Label>
                                    <div className="flex items-center space-x-2">
                                        <Input
                                            id="gradientColor2"
                                            type="color"
                                            value={gradientFillColors.color2}
                                            onChange={handleColorChange('color2')}
                                            className="w-12 h-12 p-1 rounded-md"
                                        />
                                        <Input
                                            type="text"
                                            value={gradientFillColors.color2}
                                            onChange={handleColorChange('color2')}
                                            className="flex-grow"
                                        />
                                    </div>
                                </div>
                                <div className="h-24 rounded-md" style={{
                                    background: `linear-gradient(${gradientDirection === 'top-to-bottom' ? 'to bottom' :
                                        gradientDirection === 'bottom-to-top' ? 'to top' :
                                            gradientDirection === 'left-to-right' ? 'to right' :
                                                'to left'
                                        }, ${gradientFillColors.color1}, ${gradientFillColors.color2})`,
                                }}></div>
                            </TabsContent>
                        </Tabs>
                    </div>

                    <Button className="my-2" onClick={() => { applyColor() }}>Apply</Button>
                </div>
            </div>
        )
    }

    return (
        <div>
            <Card className="p-2">
                <CollapsibleComponent text={"Color Control"}>
                    {content()}
                </CollapsibleComponent>
            </Card>
            <Separator className="my-2" />
        </div>
    )
}

export default ApplyColor