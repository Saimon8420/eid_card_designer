import "./App.css";
import AppLayout from "./components/Layouts/AppLayout";
import { Toaster } from "./components/ui/toaster";
import { useFontLoader } from "./hooks/useFontLoader";

function App() {
  useFontLoader();

  return (
    <div className="h-screen overflow-hidden bg-background text-foreground">
      <Toaster />
      <AppLayout />
    </div>
  );
}

export default App;
