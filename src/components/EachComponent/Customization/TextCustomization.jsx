import ActiveObjectContext from '@/components/Context/activeObject/ObjectContext';
import CanvasContext from '@/components/Context/canvasContext/CanvasContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useContext, useEffect, useState } from 'react'
import { AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline, Strikethrough } from 'lucide-react';
import CollapsibleComponent from './CollapsibleComponent';

const fonts = [
    'Roboto', 'Open Sans', 'Lato', 'Montserrat', 'Raleway', 'Poppins', 'Merriweather',
    'Playfair Display', 'Nunito', 'Oswald', 'Source Sans Pro', 'Ubuntu', 'Noto Sans',
    'Work Sans', 'Bebas Neue', 'Arimo', 'PT Sans', 'PT Serif', 'Titillium Web',
    'Fira Sans', 'Karla', 'Josefin Sans', 'Cairo', 'Rubik', 'Mulish', 'IBM Plex Sans',
    'Quicksand', 'Cabin', 'Heebo', 'Exo 2', 'Manrope', 'Jost', 'Anton', 'Asap',
    'Baloo 2', 'Barlow', 'Cantarell', 'Chivo', 'Inter', 'Dosis', 'Crimson Text',
    'Amatic SC', 'ABeeZee', 'Raleway Dots', 'Pacifico', 'Orbitron', 'Varela Round',
    'Acme', 'Teko',
];

const TextCustomization = () => {
    // get values from context
    const { activeObject } = useContext(ActiveObjectContext);
    const { canvas } = useContext(CanvasContext);

    const [text, setText] = useState('');
    const [fontFamily, setFontFamily] = useState('Arial');
    const [fontSize, setFontSize] = useState(20);
    const [fontStyle, setFontStyle] = useState('normal');
    const [fontWeight, setFontWeight] = useState('normal');
    const [lineHeight, setLineHeight] = useState(1.16);
    const [charSpacing, setCharSpacing] = useState(0);
    const [underline, setUnderline] = useState(false);
    const [linethrough, setLinethrough] = useState(false);
    const [textAlign, setTextAlign] = useState('left');
    const [previewText, setPreviewText] = useState('');

    useEffect(() => {
        if (activeObject?.type === "i-text") {
            setText(activeObject?.text || '');
            setFontFamily(activeObject?.fontFamily || 'Arial');
            setFontSize(activeObject?.fontSize || 20);
            setFontStyle(activeObject?.fontStyle || 'normal');
            setFontWeight(activeObject?.fontWeight || 'normal');
            setLineHeight(activeObject?.lineHeight || 1.16);
            setCharSpacing(activeObject?.charSpacing || 0);
            setUnderline(activeObject?.underline || false);
            setLinethrough(activeObject?.linethrough || false);
            setTextAlign(activeObject?.textAlign || 'left');
            setPreviewText(activeObject?.text || '');
        }
    }, [activeObject])

    const updateActiveObject = (properties) => {
        if (activeObject?.type === "i-text") {
            activeObject.set(properties)
            canvas?.renderAll()
        }
    }

    const updatePreview = (properties) => {
        setPreviewText(text);
    }

    const applyChanges = () => {
        updateActiveObject({
            text,
            fontFamily,
            fontSize,
            fontStyle,
            fontWeight,
            lineHeight,
            charSpacing,
            underline,
            linethrough,
            textAlign
        });
    }

    const handleTextChange = (newText) => {
        setText(newText);
        updatePreview({ text: newText });
        setPreviewText(newText);
    }

    const handleFontFamilyChange = (newFontFamily) => {
        setFontFamily(newFontFamily);
        updatePreview({ fontFamily: newFontFamily });
    }

    const handleFontSizeChange = (newFontSize) => {
        setFontSize(newFontSize)
        updatePreview({ fontSize: newFontSize })
    }

    const handleTextAlignChange = (newTextAlign) => {
        setTextAlign(newTextAlign)
        updatePreview({ textAlign: newTextAlign })
    }

    const handleFontStyleChange = () => {
        const newFontStyle = fontStyle === 'normal' ? 'italic' : 'normal'
        setFontStyle(newFontStyle)
        updatePreview({ fontStyle: newFontStyle })
    }

    const handleFontWeightChange = () => {
        const newFontWeight = fontWeight === 'normal' ? 'bold' : 'normal'
        setFontWeight(newFontWeight)
        updatePreview({ fontWeight: newFontWeight })
    }

    const handleLineHeightChange = (newLineHeight) => {
        setLineHeight(newLineHeight)
        updatePreview({ lineHeight: newLineHeight })
    }

    const handleCharSpacingChange = (newCharSpacing) => {
        setCharSpacing(newCharSpacing)
        updatePreview({ charSpacing: newCharSpacing })
    }

    const handleUnderlineChange = () => {
        const newUnderline = !underline
        setUnderline(newUnderline)
        updatePreview({ underline: newUnderline })
    }

    const handleLinethroughChange = () => {
        const newLinethrough = !linethrough
        setLinethrough(newLinethrough)
        updatePreview({ linethrough: newLinethrough })
    }

    const content = () => {
        if (!(activeObject?.type === "i-text")) {
            return (
                <div className='mt-2'>
                    <Card>
                        <CardContent className="p-4">
                            <p className="text-center text-gray-500">Select a text object to customize</p>
                        </CardContent>
                    </Card>
                </div>
            )
        }

        else {
            return (
                <CardContent className="p-2">
                    <Tabs defaultValue="text" className="w-full">
                        <TabsList className="grid w-full grid-cols-2">
                            <TabsTrigger value="text">Text</TabsTrigger>
                            <TabsTrigger value="style">Style</TabsTrigger>
                        </TabsList>

                        <TabsContent value="text" className="space-y-1">
                            <div className="space-y-1">
                                <Label htmlFor="text-content">Text Content</Label>
                                <Input
                                    id="text-content"
                                    value={text}
                                    onChange={(e) => handleTextChange(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1">
                                <Label>Font Family</Label>
                                <Select value={fontFamily} onValueChange={handleFontFamilyChange}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a font" />
                                    </SelectTrigger>
                                    <SelectContent className="h-[250px]">
                                        <SelectGroup>
                                            {fonts.map((font) => (
                                                <SelectItem style={{ fontFamily: font }} key={font} value={font}>
                                                    {font}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-1">
                                <Label>Font Size</Label>
                                <div className="flex items-center space-x-2">
                                    <Slider
                                        value={[fontSize]}
                                        onValueChange={([value]) => handleFontSizeChange(value)}
                                        min={8}
                                        max={72}
                                        step={1}
                                        className="flex-grow"
                                    />
                                    <Input
                                        type="number"
                                        value={fontSize}
                                        onChange={(e) => handleFontSizeChange(parseInt(e.target.value, 10) || 16)}
                                        className="w-16"
                                    />
                                </div>
                            </div>
                        </TabsContent>
                        <TabsContent value="style" className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label>Text Alignment</Label>
                                <div className="flex space-x-1">
                                    <Button
                                        variant={textAlign === 'left' ? 'default' : 'outline'}
                                        size="icon"
                                        onClick={() => handleTextAlignChange('left')}
                                    >
                                        <AlignLeft className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant={textAlign === 'center' ? 'default' : 'outline'}
                                        size="icon"
                                        onClick={() => handleTextAlignChange('center')}
                                    >
                                        <AlignCenter className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant={textAlign === 'right' ? 'default' : 'outline'}
                                        size="icon"
                                        onClick={() => handleTextAlignChange('right')}
                                    >
                                        <AlignRight className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                            <div className="flex items-center justify-between">
                                <Label>Text Style</Label>
                                <div className="flex space-x-1">
                                    <Button
                                        variant={fontWeight === 'bold' ? 'default' : 'outline'}
                                        size="icon"
                                        onClick={handleFontWeightChange}
                                    >
                                        <Bold className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant={fontStyle === 'italic' ? 'default' : 'outline'}
                                        size="icon"
                                        onClick={handleFontStyleChange}
                                    >
                                        <Italic className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant={underline ? 'default' : 'outline'}
                                        size="icon"
                                        onClick={handleUnderlineChange}
                                    >
                                        <Underline className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant={linethrough ? 'default' : 'outline'}
                                        size="icon"
                                        onClick={handleLinethroughChange}
                                    >
                                        <Strikethrough className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Line Height</Label>
                                <Slider
                                    value={[lineHeight]}
                                    onValueChange={([value]) => handleLineHeightChange(value)}
                                    min={0.5}
                                    max={3}
                                    step={0.1}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Character Spacing</Label>
                                <Slider
                                    value={[charSpacing]}
                                    onValueChange={([value]) => handleCharSpacingChange(value)}
                                    min={-20}
                                    max={100}
                                    step={1}
                                />
                            </div>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            )
        }
    }

    return (
        <Card className="p-2">
            <CollapsibleComponent text={"Text Control"}>
                {content()}
            </CollapsibleComponent>
            <div className="mt-4 space-y-4">
                {
                    previewText &&
                    <div className="p-4 border rounded-md overflow-hidden">
                        <p className="font-bold mb-2">Preview:</p>
                        <p style={{
                            fontFamily,
                            fontSize: `${fontSize}px`,
                            fontStyle,
                            fontWeight,
                            lineHeight,
                            letterSpacing: `${charSpacing}px`,
                            textDecoration: `${underline ? 'underline' : ''} ${linethrough ? 'line-through' : ''}`,
                            textAlign
                        }} className='truncate'>
                            {previewText}
                        </p>
                    </div>
                }

                <Button onClick={applyChanges} className="w-full">
                    Apply Changes
                </Button>
            </div>
        </Card>
    )
}

export default TextCustomization

