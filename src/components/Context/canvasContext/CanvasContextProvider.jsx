import { useRef, useState } from 'react'
import CanvasContext from './CanvasContext';

const CanvasContextProvider = ({ children }) => {
    const canvasRef = useRef(null);
    const [canvas, setCanvas] = useState(null);
    const fabricCanvasRef = useRef(null);

    return (
        <CanvasContext.Provider value={{ canvasRef, canvas, setCanvas, fabricCanvasRef }}>
            {children}
        </CanvasContext.Provider>
    )
}

export default CanvasContextProvider