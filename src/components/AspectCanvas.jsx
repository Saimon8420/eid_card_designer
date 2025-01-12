import { useState, useEffect, useContext } from 'react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import CanvasContext from './Context/canvasContext/CanvasContext'
import OpenContext from './Context/openContext/OpenContext';
import { Settings, Download, Share2, Settings2 } from "lucide-react";
import { Card, CardContent } from './ui/card';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { ObjectShortcut } from './ObjectShortcut';

const aspectRatios = [
    { value: "1:1", label: "Square (1:1)" },
    { value: "4:3", label: "Standard (4:3)" },
    { value: "3:2", label: "Classic (3:2)" },
    { value: "16:9", label: "Widescreen (16:9)" },
    { value: "9:16", label: "Portrait (9:16)" },
    { value: "21:9", label: "Ultrawide (21:9)" },
    { value: "32:9", label: "Super Ultrawide (32:9)" },
    { value: "1.85:1", label: "Cinema Standard (1.85:1)" },
    { value: "2.39:1", label: "Anamorphic Widescreen (2.39:1)" },
    { value: "2.76:1", label: "Ultra Panavision 70 (2.76:1)" },
    { value: "5:4", label: "Large Format (5:4)" },
    { value: "7:5", label: "Artistic Format (7:5)" },
    { value: "11:8.5", label: "Letter Size (11:8.5)" },
    { value: "3:4", label: "Portrait (3:4)" },
    { value: "1.91:1", label: "Facebook Ads (1.91:1)" }
];

export function AspectCanvas() {
    const { setLeftPanelOpen, setRightPanelOpen, setOpenPanel, setCaptureOpen, setOpenSetting, setOpenObjectPanel, rightPanelOpen } = useContext(OpenContext);
    const [selectedRatio, setSelectedRatio] = useState("4:3");

    const { canvasRef, canvas, setCanvas, fabricCanvasRef, setCanvasHeight, setCanvasWidth, setScreenWidth } = useContext(CanvasContext);

    useEffect(() => {
        import('fabric').then((fabricModule) => {
            window.fabric = fabricModule.fabric;
        });
    }, []);

    const getRatioValue = (ratio) => {
        const [width, height] = ratio.split(':').map(Number)
        return width / height
    }

    useEffect(() => {
        const updateCanvasSize = () => {
            if (canvasRef.current && canvas) {
                // Update canvas dimensions
                const newWidth = canvasRef?.current?.offsetWidth;
                const newHeight = canvasRef?.current?.offsetHeight;

                canvas.setWidth(newWidth);
                canvas.setHeight(newHeight);
                setCanvasWidth(newWidth);
                setCanvasHeight(newHeight);

                // Adjust the background image to fit the updated canvas size
                const bgImage = canvas.backgroundImage;
                if (bgImage) {
                    // Calculate scaling factors for width and height
                    const scaleX = newWidth / bgImage.width;
                    const scaleY = newHeight / bgImage.height;

                    // Use the larger scale to cover the entire canvas
                    const scale = Math.max(scaleX, scaleY);

                    // Apply scale and position the image
                    bgImage.scaleX = scale;
                    bgImage.scaleY = scale;
                    bgImage.left = 0; // Align left
                    bgImage.top = 0;  // Align top

                    // Update the background image
                    canvas.setBackgroundImage(bgImage, canvas.renderAll.bind(canvas));
                } else {
                    // Render the canvas if no background image
                    canvas.renderAll();
                }
            }

            setScreenWidth(document.getElementById("root").offsetWidth);

            // Handle responsive behavior for panels
            if (document.getElementById("root").offsetWidth <= 640) {
                setLeftPanelOpen(false);
                setRightPanelOpen(false);
            }
            if (document.getElementById("root").offsetWidth > 640) {
                setOpenObjectPanel(false);
                setOpenSetting(false);
            }
        };
        // Initial setup
        updateCanvasSize();

        // Listen for window resize
        window.addEventListener('resize', updateCanvasSize);

        // Cleanup listener on unmount
        return () => window.removeEventListener('resize', updateCanvasSize);
    }, [setCanvasWidth, setCanvasHeight, selectedRatio, canvasRef, canvas, setLeftPanelOpen, setOpenObjectPanel, setRightPanelOpen, rightPanelOpen, setScreenWidth, setOpenSetting]);

    useEffect(() => {
        if (window.fabric) {
            if (fabricCanvasRef?.current) {
                fabricCanvasRef?.current.dispose()
            }
            // Set styles directly on the canvas element
            const canvasElement = document.getElementById('fabric-canvas')
            if (canvasElement) {
                canvasElement.classList.add('fabric-canvas-container') // Add the CSS class
            }

            fabricCanvasRef.current = new window.fabric.Canvas('fabric-canvas', {
                width: canvasRef?.current?.offsetWidth,
                height: canvasRef?.current?.offsetWidth,
                backgroundColor: "#ffffff",
            })

            setCanvas(fabricCanvasRef?.current);
        }
    }, [])

    const handleRatioChange = (newRatio) => {
        setSelectedRatio(newRatio)
    }

    return (
        <Card className="w-full max-w-3xl p-2 my-4 overflow-y-scroll scrollbar-thin scrollbar-thumb-secondary scrollbar-track-background rounded-none">
            <CardContent className="p-0 space-y-2">
                <div className='flex w-full flex-wrap items-center justify-between mx-auto'>

                    <div className='flex gap-1'>
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <Button variant="outline" size="icon" onClick={() => setOpenPanel(true)}>
                                        <Settings2 className="h-5 w-5" />
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>Open Panel</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>

                        <div className="flex justify-between gap-1 items-center">
                            <div className="block xl:hidden lg:hidden md:hidden">
                                <TooltipProvider>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <Button variant="outline" size="icon" onClick={() => setOpenSetting(true)}>
                                                <Settings className="h-4 w-4" />
                                            </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Open Settings</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </TooltipProvider>
                            </div>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="outline" size="icon" onClick={() => { setCaptureOpen(true) }}>
                                            <Download className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Download</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>

                            <TooltipProvider>
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <Button variant="outline" size="icon">
                                            <Share2 className="h-4 w-4" />
                                        </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                        <p>Share (Coming soon)</p>
                                    </TooltipContent>
                                </Tooltip>
                            </TooltipProvider>
                        </div>
                    </div>

                    <div>
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger asChild>
                                    <div className="w-full">
                                        <Select onValueChange={handleRatioChange} value={selectedRatio}>
                                            <SelectTrigger className="w-full text-xs font-bold">
                                                <SelectValue placeholder="Select aspect ratio" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {aspectRatios.map((ratio) => (
                                                    <SelectItem key={ratio.value} value={ratio.value} className="text-xs font-bold">
                                                        {ratio.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent side="bottom" className="max-w-xs">
                                    <p>Changing the canvas size.</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </div>

                </div>

                <div>
                    <ObjectShortcut value={"default"} />
                </div>

                <Separator />

                <AspectRatio ratio={getRatioValue(selectedRatio)} className="overflow-y-scroll shadow-red-200 overflow-x-hidden shadow-lg rounded-lg border-2 border-primary/10 transition-all duration-300 ease-in-out hover:shadow-xl scrollbar-hide">
                    <div ref={canvasRef} className="w-full h-full flex items-center justify-center bg-white rounded-md shadow-lg" id='canvas-ref'>
                        <canvas id="fabric-canvas" />
                    </div>
                </AspectRatio>

            </CardContent>
        </Card>
    )
}



