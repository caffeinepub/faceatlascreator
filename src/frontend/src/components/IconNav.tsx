import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  FolderOpen,
  Grid3X3,
  Layers,
  Palette,
  PenTool,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import { type NavTab, useAtlas } from "../context/AtlasContext";

const NAV_ITEMS: { id: NavTab; icon: React.ReactNode; label: string }[] = [
  { id: "project", icon: <FolderOpen className="w-5 h-5" />, label: "Project" },
  {
    id: "settings",
    icon: <SlidersHorizontal className="w-5 h-5" />,
    label: "Settings",
  },
  { id: "canvas", icon: <Grid3X3 className="w-5 h-5" />, label: "Canvas" },
  {
    id: "components",
    icon: <Layers className="w-5 h-5" />,
    label: "Components",
  },
  { id: "skin", icon: <Palette className="w-5 h-5" />, label: "Skin & Tone" },
  { id: "effects", icon: <Sparkles className="w-5 h-5" />, label: "Effects" },
  { id: "drawing", icon: <PenTool className="w-5 h-5" />, label: "Drawing" },
];

export default function IconNav() {
  const { activeNav, setActiveNav } = useAtlas();

  return (
    <nav className="flex flex-col items-center w-14 border-r border-border bg-card flex-shrink-0 py-2 gap-1">
      <TooltipProvider delayDuration={300}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <Tooltip key={item.id}>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={() => setActiveNav(item.id)}
                  className={`w-10 h-10 flex flex-col items-center justify-center rounded gap-0.5 transition-colors ${
                    isActive
                      ? "bg-accent/20 text-accent"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  }`}
                  data-ocid={`nav.${item.id}.tab`}
                >
                  {item.icon}
                </button>
              </TooltipTrigger>
              <TooltipContent side="right">{item.label}</TooltipContent>
            </Tooltip>
          );
        })}
      </TooltipProvider>
    </nav>
  );
}
