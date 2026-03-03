import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import CanvasContextProvider from "./components/Context/canvasContext/CanvasContextProvider";
import ColorContextProvider from "./components/Context/colorContext/ColorContextProvider";
import { ObjectProvider } from "./components/Context/activeObject/ObjectProvider";
import OpenContextProvider from "./components/Context/openContext/OpenContextProvider";
import { ThemeProvider } from "./hooks/useTheme";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark">
      <BrowserRouter>
        <CanvasContextProvider>
          <ColorContextProvider>
            <ObjectProvider>
              <OpenContextProvider>
                <App />
              </OpenContextProvider>
            </ObjectProvider>
          </ColorContextProvider>
        </CanvasContextProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);
