import { useRef, useState, useMemo } from 'react'
import CanvasContext from './CanvasContext';

const CanvasContextProvider = ({ children }) => {
    const canvasRef = useRef(null);
    const [canvas, setCanvas] = useState(null);
    const [canvasHeight, setCanvasHeight] = useState(0);
    const [canvasWidth, setCanvasWidth] = useState(0);
    const [screenWidth, setScreenWidth] = useState(0);
    const fabricCanvasRef = useRef(null);

    // Artboard state (the design surface within the larger workspace canvas)
    const artboardRef = useRef(null);
    const [artboardWidth, setArtboardWidth] = useState(0);
    const [artboardHeight, setArtboardHeight] = useState(0);

    // Zoom level
    const [zoomLevel, setZoomLevel] = useState(1);

    // Undo/Redo refs (populated by CanvasWorkspace)
    const undoRef = useRef(null);
    const redoRef = useRef(null);
    const [canUndoState, setCanUndoState] = useState(false);
    const [canRedoState, setCanRedoState] = useState(false);

    const value = useMemo(() => ({
        canvasRef, canvas, setCanvas, fabricCanvasRef,
        canvasHeight, setCanvasHeight, canvasWidth, setCanvasWidth,
        screenWidth, setScreenWidth,
        artboardRef, artboardWidth, setArtboardWidth, artboardHeight, setArtboardHeight,
        zoomLevel, setZoomLevel,
        undoRef, redoRef, canUndoState, setCanUndoState, canRedoState, setCanRedoState,
    }), [canvas, canvasHeight, canvasWidth, screenWidth, artboardWidth, artboardHeight, zoomLevel, canUndoState, canRedoState]);

    return (
        <CanvasContext.Provider value={value}>
            {children}
        </CanvasContext.Provider>
    )
}

export default CanvasContextProvider
