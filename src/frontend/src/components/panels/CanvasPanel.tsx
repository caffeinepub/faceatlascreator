import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ZoomIn, ZoomOut } from "lucide-react";
import { useAtlas } from "../../context/AtlasContext";

const ZOOM_PRESETS = [0.25, 0.5, 1, 2, 4];

export default function CanvasPanel() {
  const { zoom, setZoom, cells, atlasWidth, atlasHeight, faceSize } =
    useAtlas();
  const gridCols = Math.floor(atlasWidth / faceSize);
  const gridRows = Math.floor(atlasHeight / faceSize);
  const filledCount = cells.size;
  const totalCells = gridCols * gridRows;

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-3 py-2.5 border-b border-border">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Canvas
        </h2>
      </div>

      <div className="p-3 space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">Zoom</Label>
            <span className="text-xs font-mono text-foreground">
              {Math.round(zoom * 100)}%
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="w-6 h-6"
              onClick={() => setZoom(zoom / 1.2)}
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </Button>
            <Slider
              min={25}
              max={400}
              step={5}
              value={[Math.round(zoom * 100)]}
              onValueChange={([v]) => setZoom(v / 100)}
              className="flex-1"
              data-ocid="canvas.zoom.input"
            />
            <Button
              variant="ghost"
              size="icon"
              className="w-6 h-6"
              onClick={() => setZoom(zoom * 1.2)}
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </Button>
          </div>
          <div className="flex gap-1 flex-wrap">
            {ZOOM_PRESETS.map((p) => (
              <button
                type="button"
                key={p}
                onClick={() => setZoom(p)}
                className={`text-xs px-2 py-0.5 rounded border transition-colors ${
                  Math.abs(zoom - p) < 0.01
                    ? "border-accent text-accent"
                    : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                }`}
              >
                {p * 100}%
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">
            Atlas Overview
          </Label>
          <div className="bg-secondary/50 rounded p-2.5 text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Filled cells</span>
              <span className="font-mono text-foreground">
                {filledCount} / {totalCells}
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-1.5">
              <div
                className="bg-primary h-1.5 rounded-full transition-all"
                style={{ width: `${(filledCount / totalCells) * 100}%` }}
              />
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Empty cells</span>
              <span className="font-mono text-foreground">
                {totalCells - filledCount}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded border border-border p-2.5 text-xs text-muted-foreground space-y-1">
          <p className="font-medium text-foreground">Tips</p>
          <p>• Click empty cell to add texture</p>
          <p>• Hover filled cell, click ✕ to remove</p>
          <p>• Drag to move textures between cells</p>
          <p>• Right-click to duplicate</p>
          <p>• Scroll to zoom in/out</p>
        </div>
      </div>
    </div>
  );
}
