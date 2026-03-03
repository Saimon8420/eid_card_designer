import "./App.css";
import { Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import { useFontLoader } from "./hooks/useFontLoader";
import LandingPage from "./pages/LandingPage";
import EditorPage from "./pages/EditorPage";

function App() {
  useFontLoader();

  return (
    <div className="h-screen overflow-hidden bg-background text-foreground">
      <Toaster />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="/editor/:templateId" element={<EditorPage />} />
      </Routes>
    </div>
  );
}

export default App;
