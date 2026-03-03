import { useContext, useState, useRef, useEffect, useCallback } from 'react'
// fabric is loaded dynamically via window.fabric
import { getGradientCoords, applyToObjectRecursively } from '@/lib/canvas-utils'
import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext'
import CanvasContext from '@/components/Context/canvasContext/CanvasContext'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { Paintbrush, ContrastIcon as Gradient } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const StrokeCustomization = () => {
    const { activeObject } = useContext(ActiveObjectContext);
    const { canvas } = useContext(CanvasContext);
    const previewRef = useRef(null);

    const [strokeWidth, setStrokeWidth] = useState(0);
    const [strokeColor, setStrokeColor] = useState("#000000");
    const [gradientStrokeColors, setGradientStrokeColors] = useState({
        color1: "#f97316",
        color2: "#e26286",
    });
    const [colorType, setColorType] = useState("color");
    const [gradientDirection, setGradientDirection] = useState("to bottom");


    // Effect to get previous values from active object
    useEffect(() => {
        if (!activeObject) return;

        applyToObjectRecursively(activeObject, (object) => {
            if (object.stroke) {
                if (typeof object.stroke === "string") {
                    setColorType("color");
                    setStrokeColor(object.stroke);
                } else if (object.stroke.colorStops) {
                    setColorType("gradient");
                    setGradientStrokeColors({
                        color1: object.stroke.colorStops[0]?.color || "#f97316",
                        color2: object.stroke.colorStops[1]?.color || "#e26286",
                    });
                }
            }
            if (object.strokeWidth) {
                setStrokeWidth(object.strokeWidth || 0);
            }
        });
    }, [activeObject]);

    const updatePreview = () => {
        if (!previewRef.current) return;

        const previewStyle = {
            width: '80px',
            height: '80px',
            border: `${strokeWidth}px solid`,
            borderRadius: '4px',
        };

        if (colorType === "color") {
            previewStyle.borderColor = strokeColor;
        } else {
            previewStyle.borderImage = `linear-gradient(${gradientDirection}, ${gradientStrokeColors.color1}, ${gradientStrokeColors.color2}) 1`;
        }

        Object.assign(previewRef.current.style, previewStyle);
    };

    useEffect(() => {
        updatePreview();
    }, [strokeWidth, strokeColor, gradientStrokeColors, colorType, gradientDirection]);

    const handleStrokeWidthChange = (value) => {
        setStrokeWidth(value);
    };

    const handleColorTypeChange = (type) => {
        setColorType(type);
    };

    const handleStrokeColorChange = (e) => {
        setStrokeColor(e.target.value);
    };

    const handleGradientColorChange = (key, e) => {
        setGradientStrokeColors(prev => ({ ...prev, [key]: e.target.value }));
    };

    const applyStrokeStyle = useCallback(() => {
        if (!activeObject || !canvas || activeObject.type === "line") return;

        applyToObjectRecursively(activeObject, (object) => {
            object.set("strokeWidth", strokeWidth);

            if (colorType === "color") {
                object.set("stroke", strokeColor);
            } else if (colorType === "gradient") {
                const w = object?.width || 0;
                const h = object?.height || 0;
                const directionCoords = getGradientCoords(gradientDirection, w, h);

                const gradient = new window.fabric.Gradient({
                    type: "linear",
                    gradientUnits: "pixels",
                    coords: directionCoords,
                    colorStops: [
                        { offset: 0, color: gradientStrokeColors.color1 },
                        { offset: 1, color: gradientStrokeColors.color2 },
                    ],
                });
                object.set("stroke", gradient);
            }
        });

        canvas.renderAll();
    }, [activeObject, canvas, strokeWidth, colorType, strokeColor, gradientDirection, gradientStrokeColors]);

    const revertStroke = useCallback(() => {
        if (!activeObject || !canvas) return;

        applyToObjectRecursively(activeObject, (object) => {
            object.set("strokeWidth", 0);
            object.set("stroke", null);
        });

        canvas.renderAll();
    }, [activeObject, canvas]);

    const content = () => {
        return (
            <div className="min-w-0">
                <div className="space-y-2 min-w-0">
                    <div className="min-w-0">
                        <Label htmlFor="stroke-width">Stroke Width</Label>
                        <div className="flex items-center gap-2 min-w-0">
                            <Slider
                                id="stroke-width"
                                min={0}
                                max={50}
                                step={1}
                                value={[strokeWidth]}
                                onValueChange={([value]) => handleStrokeWidthChange(value)}
                                className="min-w-0 flex-1"
                            />
                            <Input
                                type="number"
                                min={0}
                                max={50}
                                value={strokeWidth}
                                onChange={(e) => handleStrokeWidthChange(Number(e.target.value))}
                                className="w-16 shrink-0"
                            />
                        </div>
                    </div>

                    <div>
                        <Tabs value={colorType} onValueChange={(value) => handleColorTypeChange(value)}>
                            <TabsList className="grid w-full grid-cols-2">
                                <TabsTrigger value="color">
                                    <Paintbrush className="w-4 h-4 mr-2" />
                                    Solid
                                </TabsTrigger>
                                <TabsTrigger value="gradient">
                                    <Gradient className="w-4 h-4 mr-2" />
                                    Gradient
                                </TabsTrigger>
                            </TabsList>
                            <TabsContent value="color" className="space-y-4">
                                <div className="space-y-1 min-w-0">
                                    <Label htmlFor="stroke-color">Stroke Color</Label>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <div className="relative shrink-0">
                                            <Input
                                                id="stroke-color"
                                                type="color"
                                                value={strokeColor}
                                                onChange={handleStrokeColorChange}
                                                className="w-10 h-10 p-1 rounded-md cursor-pointer"
                                            />
                                            <div
                                                className="absolute inset-0 pointer-events-none"
                                                style={{ backgroundColor: strokeColor, borderRadius: '0.375rem' }}
                                            ></div>
                                        </div>
                                        <Input
                                            type="text"
                                            value={strokeColor}
                                            onChange={handleStrokeColorChange}
                                            className="min-w-0 flex-1"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                            <TabsContent value="gradient" className="space-y-4">
                                <div className="space-y-1">
                                    <Label htmlFor="gradient-direction">Gradient Direction</Label>
                                    <Select value={gradientDirection} onValueChange={setGradientDirection}>
                                        <SelectTrigger id="gradient-direction">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="to bottom">Top to Bottom</SelectItem>
                                            <SelectItem value="to top">Bottom to Top</SelectItem>
                                            <SelectItem value="to right">Left to Right</SelectItem>
                                            <SelectItem value="to left">Right to Left</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                <div className="space-y-1 min-w-0">
                                    <Label htmlFor="gradient-color-1">Gradient Color 1</Label>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <div className="relative shrink-0">
                                            <Input
                                                id="gradient-color-1"
                                                type="color"
                                                value={gradientStrokeColors.color1}
                                                onChange={(e) => handleGradientColorChange('color1', e)}
                                                className="w-10 h-10 p-1 rounded-md cursor-pointer"
                                            />
                                            <div
                                                className="absolute inset-0 pointer-events-none"
                                                style={{ backgroundColor: gradientStrokeColors.color1, borderRadius: '0.375rem' }}
                                            ></div>
                                        </div>
                                        <Input
                                            type="text"
                                            value={gradientStrokeColors.color1}
                                            onChange={(e) => handleGradientColorChange('color1', e)}
                                            className="min-w-0 flex-1"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1 min-w-0">
                                    <Label htmlFor="gradient-color-2">Gradient Color 2</Label>
                                    <div className="flex items-center gap-2 min-w-0">
                                        <div className="relative shrink-0">
                                            <Input
                                                id="gradient-color-2"
                                                type="color"
                                                value={gradientStrokeColors.color2}
                                                onChange={(e) => handleGradientColorChange('color2', e)}
                                                className="w-10 h-10 p-1 rounded-md cursor-pointer"
                                            />
                                            <div
                                                className="absolute inset-0 pointer-events-none"
                                                style={{ backgroundColor: gradientStrokeColors.color2, borderRadius: '0.375rem' }}
                                            ></div>
                                        </div>
                                        <Input
                                            type="text"
                                            value={gradientStrokeColors.color2}
                                            onChange={(e) => handleGradientColorChange('color2', e)}
                                            className="min-w-0 flex-1"
                                        />
                                    </div>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </div>

                    <div className="space-y-1">
                        <Label>Preview</Label>
                        <div className="border rounded-md p-2 flex items-center justify-center" style={{ height: '120px' }}>
                            <div ref={previewRef} style={{ width: '80px', height: '80px' }}></div>
                        </div>
                    </div>

                    <div className="grid gap-1">
                        <Button onClick={applyStrokeStyle}>
                            Apply Stroke
                        </Button>
                        <Button onClick={revertStroke} variant="outline">
                            Revert Stroke
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    return content();
};

export default StrokeCustomization;









