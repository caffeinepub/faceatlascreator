import { Toaster } from "@/components/ui/sonner";
import AtlasCanvas from "./canvas/AtlasCanvas";
import ExportModal from "./components/ExportModal";
import IconNav from "./components/IconNav";
import SidePanel from "./components/SidePanel";
import StatusBar from "./components/StatusBar";
import TopBar from "./components/TopBar";
import { AtlasProvider } from "./context/AtlasContext";

export default function App() {
  return (
    <AtlasProvider>
      <div className="flex flex-col h-screen overflow-hidden bg-background dark">
        <TopBar />
        <div className="flex flex-1 min-h-0">
          <IconNav />
          <SidePanel />
          <main className="flex-1 flex flex-col min-w-0">
            <AtlasCanvas />
          </main>
        </div>
        <StatusBar />
        <ExportModal />
        <Toaster />
      </div>
    </AtlasProvider>
  );
}
