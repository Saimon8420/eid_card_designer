import { useContext, useEffect, useState, useCallback, useRef } from 'react'
import ActiveObjectContext from '../Context/activeObject/ObjectContext';
import CanvasContext from '../Context/canvasContext/CanvasContext';
// fabric is loaded dynamically via window.fabric
import { getGradientCoords, applyToObjectRecursively } from '@/lib/canvas-utils';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';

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
        if (!activeObject) return;

        const handleObjectStyle = (object) => {
            if (object.fill) {
                if (typeof object.fill === "string") {
                    setColorType("color");
                } else if (object.fill instanceof window.fabric.Gradient) {
                    setColorType("gradient");
                }
            }
            if (object.fill && !object.fill.colorStops) {
                setFillColor(object.fill);
            }
            if (object.backgroundColor) {
                setBackgroundColor(object.backgroundColor);
            }
            if (object.fill?.colorStops) {
                setGradientFillColors({
                    color1: object.fill.colorStops[0]?.color || "",
                    color2: object.fill.colorStops[1]?.color || "",
                });
            }
        };

        applyToObjectRecursively(activeObject, handleObjectStyle);
    }, [activeObject, colorField]);

    const handleSolidColorChange = useCallback((newColor) => {
        if (colorField === "fill") {
            setFillColor(newColor);
        } else {
            setBackgroundColor(newColor);
        }
    }, [colorField]);

    const handleGradientColorChange = useCallback((key, value) => {
        if (colorField === "fill") {
            setGradientFillColors((prev) => ({
                ...prev,
                [key]: value,
            }));
        }
    }, [colorField]);

    const applyColor = useCallback(() => {
        if (!activeObject || !canvas) return;

        applyToObjectRecursively(activeObject, (object) => {
            if (colorType === "color") {
                if (colorField === "fill") object.set("fill", fillColor);
                if (colorField === "background") object.set("backgroundColor", backgroundColor);
            }

            if (colorType === "gradient" && colorField === "fill") {
                const width = object?.width || 0;
                const height = object?.height || 0;
                const directionCoords = getGradientCoords(gradientDirection, width, height);

                const gradient = new window.fabric.Gradient({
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
        });

        canvas.renderAll();
    }, [activeObject, canvas, colorType, colorField, fillColor, backgroundColor, gradientDirection, gradientFillColors]);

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
                                <div className="space-y-2 min-w-0">
                                    <Label htmlFor="solidColor">Color</Label>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <Input
                                            id="solidColor"
                                            type="color"
                                            value={colorField === "fill" ? fillColor : backgroundColor}
                                            onChange={(e) => handleSolidColorChange(e.target.value)}
                                            className="w-10 h-10 p-1 rounded-md shrink-0"
                                        />
                                        <Input
                                            type="text"
                                            value={colorField === "fill" ? fillColor : backgroundColor}
                                            onChange={(e) => handleSolidColorChange(e.target.value)}
                                            className="min-w-0 flex-1"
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
                                <div className="space-y-2 min-w-0">
                                    <Label htmlFor="gradientColor1">Color 1</Label>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <Input
                                            id="gradientColor1"
                                            type="color"
                                            value={gradientFillColors.color1}
                                            onChange={(e) => handleGradientColorChange('color1', e.target.value)}
                                            className="w-10 h-10 p-1 rounded-md shrink-0"
                                        />
                                        <Input
                                            type="text"
                                            value={gradientFillColors.color1}
                                            onChange={(e) => handleGradientColorChange('color1', e.target.value)}
                                            className="min-w-0 flex-1"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2 min-w-0">
                                    <Label htmlFor="gradientColor2">Color 2</Label>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <Input
                                            id="gradientColor2"
                                            type="color"
                                            value={gradientFillColors.color2}
                                            onChange={(e) => handleGradientColorChange('color2', e.target.value)}
                                            className="w-10 h-10 p-1 rounded-md shrink-0"
                                        />
                                        <Input
                                            type="text"
                                            value={gradientFillColors.color2}
                                            onChange={(e) => handleGradientColorChange('color2', e.target.value)}
                                            className="min-w-0 flex-1"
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

                    <Button className="my-2" onClick={applyColor}>Apply</Button>
                </div>
            </div>
        )
    }

    return content();
}

export default ApplyColor