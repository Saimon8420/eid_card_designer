import { useContext, useRef, useState } from 'react'
import CanvasContext from '../Context/canvasContext/CanvasContext'
import { Button } from '@/components/ui/button'
// fabric is loaded dynamically via window.fabric
import { getArtboardCenter } from '@/lib/canvas-utils'
import { ImageIcon, Trash2 } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import Resizer from "react-image-file-resizer"
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useDropzone } from 'react-dropzone'
import ImageCustomization from './Customization/ImageCustomization'
import { Separator } from '../ui/separator'
import ActiveObjectContext from '../Context/activeObject/ObjectContext'

const UploadImage = () => {
    const { canvas } = useContext(CanvasContext);
    const [width, setWidth] = useState(1080);
    const [height, setHeight] = useState(1080);
    const [quality, setQuality] = useState(100);
    const [rotation, setRotation] = useState("0");
    const [format, setFormat] = useState('JPEG');
    const fileInputRef = useRef(null);

    const { activeObject, setActiveObject } = useContext(ActiveObjectContext);

    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        accept: {
            'image/*': ['.jpeg', '.png', '.gif', '.jpg', '.webp', '.svg']
        },
        // maxSize: 5 * 1024 * 1024, // 5MB max file size
        multiple: false,
        onDrop: (acceptedFiles) => {
            if (!acceptedFiles.length) {
                console.error("No files were dropped.");
                return;
            }
            const selectedFile = acceptedFiles[0];
            // Create a preview URL
            const blobUrl = URL.createObjectURL(selectedFile);
            setFile(selectedFile);
            setPreview(blobUrl);

            if (selectedFile.type === "image/svg+xml") {
                addImageToCanvas(selectedFile);
                URL.revokeObjectURL(blobUrl);
            } else {
                const imgElement = new Image();
                imgElement.src = blobUrl;

                imgElement.onload = () => {
                    if (imgElement.width > 1080) {
                        handleResize(selectedFile, (compressedFile) => {
                            addImageToCanvas(compressedFile);
                        });
                    } else {
                        addImageToCanvas(selectedFile);
                    }
                    URL.revokeObjectURL(blobUrl); // Clean up
                };

                imgElement.onerror = () => {
                    console.error("Failed to load image.");
                    URL.revokeObjectURL(blobUrl); // Clean up
                };
            }
        }
    });

    const removeFile = () => {
        // Revoke the object URL to free up memory
        if (preview) {
            URL.revokeObjectURL(preview)
        }
        setFile(null)
        setPreview(null)
        if (fileInputRef.current) {
            fileInputRef.current.value = ""
        }
        if (activeObject?.type === "image") {
            canvas.remove(activeObject);
            setActiveObject(null);
            canvas.renderAll();
        }
    }

    const handleResize = (file, callback) => {
        Resizer.imageFileResizer(
            file,
            width,
            height,
            format,
            quality,
            parseInt(rotation),
            (resizedFile) => {
                callback(resizedFile)
            },
            'file',
        )
    }

    const addImageToCanvas = (file) => {
        const blobUrl = URL.createObjectURL(file)
        const center = getArtboardCenter(canvas)
        window.fabric.Image.fromURL(blobUrl, (img) => {
            img.set({
                left: center.left,
                top: center.top,
                originX: "center",
                originY: "center",
                scaleX: 0.5,
                scaleY: 0.5,
            })
            canvas.add(img)
            canvas.setActiveObject(img);
            setActiveObject(img);
            canvas.renderAll();
            URL.revokeObjectURL(blobUrl);
        })
    }

    return (
        <div className="w-full space-y-3">
            <Tabs defaultValue="upload">
                <TabsList className="grid w-full grid-cols-2 h-8">
                    <TabsTrigger value="upload" className="text-xs">Upload</TabsTrigger>
                    <TabsTrigger value="effects" className="text-xs">Effects</TabsTrigger>
                </TabsList>

                    {/* Uploads */}
                    <TabsContent value="upload">
                        <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Width: {width}px</Label>
                                    <Slider
                                        value={[width]}
                                        max={2000}
                                        min={300}
                                        step={10}
                                        onValueChange={(value) => setWidth(value[0])}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Height: {height}px</Label>
                                    <Slider
                                        value={[height]}
                                        max={2000}
                                        min={300}
                                        step={10}
                                        onValueChange={(value) => setHeight(value[0])}
                                    />
                                </div>
                            </div>
                            {format === "JPEG" && (
                                <div className="space-y-2">
                                    <Label>Quality: {quality}%</Label>
                                    <Slider
                                        value={[quality]}
                                        max={100}
                                        step={1}
                                        onValueChange={(value) => setQuality(value[0])}
                                    />
                                </div>
                            )}

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Format</Label>
                                    <Select value={format} onValueChange={setFormat}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="JPEG">JPEG</SelectItem>
                                            <SelectItem value="PNG">PNG</SelectItem>
                                            <SelectItem value="WEBP">WEBP</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Rotation</Label>
                                    <Select value={rotation} onValueChange={setRotation}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="0">0°</SelectItem>
                                            <SelectItem value="45">45°</SelectItem>
                                            <SelectItem value="90">90°</SelectItem>
                                            <SelectItem value="180">180°</SelectItem>
                                            <SelectItem value="270">270°</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* upload image */}
                            {
                                !preview &&
                                <div className="mx-auto">
                                    <div
                                        {...getRootProps()}
                                        className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors duration-200 ${isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary'} ${preview ? 'hidden' : ''}`}
                                        ref={fileInputRef}
                                    >
                                        <input {...getInputProps()} />
                                        <div className="flex flex-col items-center justify-center space-y-3">
                                            <ImageIcon
                                                className={`h-10 w-10 ${isDragActive ? 'text-primary' : 'text-muted-foreground'}`}
                                            />
                                            <p className="text-sm text-muted-foreground">
                                                {isDragActive
                                                    ? 'Drop file here'
                                                    : 'Drag \'n\' drop an image, or click to select'
                                                }
                                            </p>
                                            <p className="text-xs text-muted-foreground/70">
                                                (Max 5MB, image files only)
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            }

                            {preview && (
                                <div className="rounded-lg overflow-hidden">
                                    <div className="w-full relative">
                                        {
                                            file?.type === "image/svg+xml" ? <object
                                                data={preview}
                                                type="image/svg+xml"
                                                className="object-cover rounded-lg"
                                                style={{ width: '100%', height: '100%' }}
                                            >
                                                No SVG preview available.
                                            </object> :
                                                <img
                                                    src={preview}
                                                    alt="Uploaded image"
                                                    className="object-cover rounded-lg overflow-hidden w-full"
                                                />
                                        }

                                        <Separator className="my-3" />
                                        <div className="flex items-center gap-2">
                                            <p className="text-xs text-muted-foreground truncate flex-1">{file?.name}</p>
                                            <Button
                                                variant="destructive"
                                                size="sm"
                                                onClick={removeFile}
                                            >
                                                <Trash2 className="mr-1 h-3.5 w-3.5" />
                                                Remove
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </TabsContent>

                    {/* Effects */}
                    <TabsContent value="effects">
                        <ImageCustomization />
                    </TabsContent>
                </Tabs>
        </div>
    )
}
export default UploadImage


