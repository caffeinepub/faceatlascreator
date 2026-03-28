import { useAtlas } from "../context/AtlasContext";
import AtlasSettingsPanel from "./panels/AtlasSettingsPanel";
import CanvasPanel from "./panels/CanvasPanel";
import ComponentsPanel from "./panels/ComponentsPanel";
import DrawingPanel from "./panels/DrawingPanel";
import EffectsPanel from "./panels/EffectsPanel";
import ProjectPanel from "./panels/ProjectPanel";
import SkinPanel from "./panels/SkinPanel";

export default function SidePanel() {
  const { activeNav } = useAtlas();

  const panels: Record<string, React.ReactNode> = {
    project: <ProjectPanel />,
    settings: <AtlasSettingsPanel />,
    canvas: <CanvasPanel />,
    components: <ComponentsPanel />,
    skin: <SkinPanel />,
    effects: <EffectsPanel />,
    drawing: <DrawingPanel />,
  };

  return (
    <aside className="w-64 border-r border-border bg-card flex-shrink-0 flex flex-col overflow-hidden">
      {panels[activeNav]}
    </aside>
  );
}
