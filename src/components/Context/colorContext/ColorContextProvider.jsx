import { useState, useMemo } from 'react'
import ColorContext from './ColorContext'

const ColorContextProvider = ({ children }) => {
    const [backgroundType, setBackgroundType] = useState("color");
    const [solidColor, setSolidColor] = useState("#FFA500");
    const [gradientColors, setGradientColors] = useState({
        color1: "#ffffff",
        color2: "#e26286",
    });
    const [gradientDirection, setGradientDirection] = useState("top-to-bottom");
    const [directionCoords, setDirectionCoords] = useState(null);

    const value = useMemo(() => ({
        backgroundType, setBackgroundType,
        solidColor, setSolidColor,
        gradientColors, setGradientColors,
        gradientDirection, setGradientDirection,
        directionCoords, setDirectionCoords,
    }), [backgroundType, solidColor, gradientColors, gradientDirection, directionCoords]);

    return (
        <ColorContext.Provider value={value}>
            {children}
        </ColorContext.Provider>
    )
}

export default ColorContextProvider
