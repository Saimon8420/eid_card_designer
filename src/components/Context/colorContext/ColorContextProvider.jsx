import { useState } from 'react'
import ColorContext from './ColorContext'

const ColorContextProvider = ({ children }) => {
    const [backgroundType, setBackgroundType] = useState("color"); // 'color' or 'gradient'
    const [solidColor, setSolidColor] = useState("#FFA500");
    const [gradientColors, setGradientColors] = useState({
        color1: "#ffffff",
        color2: "#e26286",
    });
    const [gradientDirection, setGradientDirection] = useState("top-to-bottom");

    const [directionCoords, setDirectionCoords] = useState(null);

    return (
        <ColorContext.Provider value={{ backgroundType, setBackgroundType, solidColor, setSolidColor, gradientColors, setGradientColors, gradientDirection, setGradientDirection, directionCoords, setDirectionCoords }}>
            {children}
        </ColorContext.Provider>
    )
}

export default ColorContextProvider