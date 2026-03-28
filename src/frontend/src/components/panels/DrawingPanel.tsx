import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Eraser, Paintbrush, Pipette, Square } from "lucide-react";
import { useAtlas } from "../../context/AtlasContext";

const TOOLS = [
  { id: "brush", icon: <Paintbrush className="w-4 h-4" />, label: "Brush" },
  { id: "eraser", icon: <Eraser className="w-4 h-4" />, label: "Eraser" },
  {
    id: "eyedropper",
    icon: <Pipette className="w-4 h-4" />,
    label: "Eyedropper",
  },
  { id: "shape", icon: <Square className="w-4 h-4" />, label: "Shape" },
];

export default function DrawingPanel() {
  const { activeTool, setActiveTool } = useAtlas();

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-3 py-2.5 border-b border-border">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Drawing
        </h2>
      </div>
      <div className="p-3 space-y-4">
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Tool</Label>
          <div className="grid grid-cols-2 gap-1.5">
            {TOOLS.map((tool) => (
              <button
                type="button"
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`flex flex-col items-center gap-1 py-2.5 rounded border transition-colors ${
                  activeTool === tool.id
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
                data-ocid={`drawing.${tool.id}.button`}
              >
                {tool.icon}
                <span className="text-[10px]">{tool.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between">
            <Label className="text-xs text-muted-foreground">Brush Size</Label>
            <span className="text-xs font-mono text-foreground">4px</span>
          </div>
          <Slider
            min={1}
            max={32}
            step={1}
            defaultValue={[4]}
            data-ocid="drawing.brush_size.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Color</Label>
          <div className="flex gap-2">
            <div className="w-8 h-7 rounded border border-border overflow-hidden cursor-pointer bg-red-400">
              <input
                type="color"
                defaultValue="#FF6B6B"
                className="opacity-0 w-full h-full cursor-pointer"
                data-ocid="drawing.color.input"
              />
            </div>
            <span className="text-xs font-mono text-muted-foreground self-center">
              #FF6B6B
            </span>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Cell Preview</Label>
          <div
            className="w-full aspect-square rounded border border-border bg-secondary flex items-center justify-center"
            data-ocid="drawing.canvas_target"
          >
            <p className="text-[10px] text-muted-foreground text-center px-2">
              Select a cell to
              <br />
              draw on it
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
