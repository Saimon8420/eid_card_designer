import { useContext, useState } from "react";
import { FixedSizeGrid as Grid } from "react-window";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import * as lucideIcons from "lucide-react";
import CanvasContext from "@/components/Context/canvasContext/CanvasContext";
import { fabric } from 'fabric';
import ActiveObjectContext from "@/components/Context/activeObject/ObjectContext";
import { useToast } from "@/hooks/use-toast";

const AllIconsPage = () => {
    const [search, setSearch] = useState("");
    const { canvas } = useContext(CanvasContext);
    const { setActiveObject } = useContext(ActiveObjectContext);

    const { toast } = useToast();

    // Assume icons is already defined as shown previously, and filtered is created based on the search query
    const icons = Object.entries(lucideIcons)?.filter(([name, Icon]) =>
        !name.includes("Icon") && Icon?.$$typeof
    );

    const filtered = icons.filter(([name, Icon]) =>
        name.toLowerCase().includes(search.toLowerCase())
    );

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const handleIcon = (e) => {
        // Check if the target is an SVG or path
        if (e.target.tagName.toLowerCase() === 'svg') {
            // Serialize the SVG element to a string and pass it
            const svgString = new XMLSerializer().serializeToString(e.target);
            handleAddIcon(svgString);
        } else {
            toast({
                title: "Invalid Choice",
                description: "The target is a path element! Select the full icon.",
                variant: "destructive",
            })
        }
    };

    const handleAddIcon = (svgString) => {
        if (!canvas) {
            console.error("Canvas is not initialized.");
            return;
        }

        if (!svgString) {
            console.error("Failed to retrieve SVG string from the icon.");
            return;
        }

        fabric.loadSVGFromString(svgString, (objects, options) => {
            if (!objects || !options) {
                console.error("Failed to parse SVG.");
                return;
            }

            // Recursively set fill color for all objects
            const setFillColor = (obj, color) => {
                if (obj.type === 'group' && obj._objects) {
                    obj._objects.forEach((child) => setFillColor(child, color));
                } else {
                    obj.set('stroke', color);
                }
            };

            objects.forEach((obj) => setFillColor(obj, '#FFA500')); // Set fill color to orange

            const iconGroup = fabric.util.groupSVGElements(objects, options);
            iconGroup.set({
                left: canvas.width / 2,
                top: canvas.height / 2,
                originX: 'center',
                originY: 'center',
                scaleX: 6,
                scaleY: 6,
            });

            canvas.add(iconGroup);
            canvas.setActiveObject(iconGroup);
            setActiveObject(iconGroup);
            canvas.renderAll();
        });
    };

    // Cell component for rendering each icon
    const Cell = ({ columnIndex, rowIndex, style }) => {
        const index = rowIndex * 3 + columnIndex; // Adjust columns as needed (3 columns in this case)
        if (index >= filtered.length) return null; // Handle out-of-bounds index
        const [name, Icon] = filtered[index];
        // Define cell-specific styles
        return (
            <div style={style}>
                <div className="bg-red-50 rounded-md ml-1 p-1">
                    <Icon size={32} className="cursor-pointer bg-primary rounded-md text-white p-1" onClick={handleIcon} />
                    <p className="text-xs truncate w-full overflow-hidden whitespace-nowrap">{name}</p>
                </div>
            </div>
        );
    };

    return (
        <Card className="flex flex-col px-2 py-2 gap-1 scrollbar-thin scrollbar-thumb-secondary scrollbar-track-white">
            <CardTitle className="flex items-center flex-wrap my-1">All Icons</CardTitle>
            <CardDescription className="text-xs">All copyright (c) for Lucide are held by Lucide Contributors 2022.</CardDescription>
            <Input
                type="text"
                placeholder="Search icons..."
                onChange={handleSearch}
                className="border p-2 mb-0 w-full"
            />
            <Card className="flex items-center justify-center rounded-none p-1">
                <Grid
                    columnCount={4}
                    columnWidth={50}
                    height={330}
                    rowCount={Math.ceil(filtered.length / 4)}
                    rowHeight={70}
                    width={240}
                    className="scrollbar-thin scrollbar-thumb-secondary scrollbar-track-white"
                >
                    {Cell}
                </Grid>
            </Card>
        </Card>
    )
};

export default AllIconsPage;


