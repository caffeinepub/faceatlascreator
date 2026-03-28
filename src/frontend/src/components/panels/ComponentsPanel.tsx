import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Eye, EyeOff } from "lucide-react";
import { type LayerState, useAtlas } from "../../context/AtlasContext";

interface LayerRowProps {
  layer: LayerState;
  onChange: (updated: Partial<LayerState>) => void;
  index: number;
}

function LayerRow({ layer, onChange, index }: LayerRowProps) {
  return (
    <div
      className="space-y-1.5 pb-2.5 border-b border-border/50 last:border-0"
      data-ocid={`components.item.${index + 1}`}
    >
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange({ visible: !layer.visible })}
          className="text-muted-foreground hover:text-foreground transition-colors"
          data-ocid={`components.toggle.${index + 1}`}
        >
          {layer.visible ? (
            <Eye className="w-3.5 h-3.5" />
          ) : (
            <EyeOff className="w-3.5 h-3.5 opacity-40" />
          )}
        </button>
        <span className="text-xs text-foreground flex-1">{layer.name}</span>
        <div
          className="w-4 h-4 rounded border border-border cursor-pointer"
          style={{ backgroundColor: layer.tintColor }}
          title={layer.tintColor}
        >
          <input
            type="color"
            value={layer.tintColor}
            onChange={(e) => onChange({ tintColor: e.target.value })}
            className="opacity-0 w-full h-full cursor-pointer"
          />
        </div>
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-muted-foreground">GS</span>
          <Switch
            checked={layer.grayscale}
            onCheckedChange={(v) => onChange({ grayscale: v })}
            className="scale-75"
          />
        </div>
      </div>
      {layer.visible && (
        <div className="flex items-center gap-2 pl-5">
          <span className="text-[10px] text-muted-foreground w-12">
            Opacity
          </span>
          <Slider
            min={0}
            max={1}
            step={0.01}
            value={[layer.opacity]}
            onValueChange={([v]) => onChange({ opacity: v })}
            className="flex-1"
          />
          <span className="text-[10px] font-mono text-muted-foreground w-8 text-right">
            {Math.round(layer.opacity * 100)}%
          </span>
        </div>
      )}
    </div>
  );
}

const GROUP_DEFS = [
  { label: "Eye Group", types: ["pupil", "iris", "brow"] },
  { label: "Mouth Group", types: ["mouth", "teeth", "tongue"] },
  { label: "Effects", types: ["tears", "blush", "sweat"] },
];

export default function ComponentsPanel() {
  const { selectedCell, cells, updateCell } = useAtlas();
  const cell = selectedCell
    ? cells.get(`${selectedCell.col},${selectedCell.row}`)
    : null;

  if (!cell) {
    return (
      <div className="flex flex-col h-full">
        <div className="px-3 py-2.5 border-b border-border">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Components
          </h2>
        </div>
        <div
          className="flex-1 flex items-center justify-center p-4"
          data-ocid="components.empty_state"
        >
          <p className="text-xs text-muted-foreground text-center">
            Select a filled cell on the canvas to edit its layers.
          </p>
        </div>
      </div>
    );
  }

  const handleLayerChange = (
    layerType: string,
    updated: Partial<LayerState>,
  ) => {
    updateCell(selectedCell!.col, selectedCell!.row, (c) => ({
      ...c,
      layers: c.layers.map((l) =>
        l.layerType === layerType ? { ...l, ...updated } : l,
      ),
    }));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2.5 border-b border-border">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Components
        </h2>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          Cell ({selectedCell!.col}, {selectedCell!.row})
        </p>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-3">
          {GROUP_DEFS.map((group) => {
            const groupLayers = cell.layers.filter((l) =>
              group.types.includes(l.layerType),
            );
            const layerIndex = cell.layers.findIndex(
              (l) => l.layerType === group.types[0],
            );
            return (
              <div key={group.label}>
                <Label className="text-[10px] font-semibold text-accent uppercase tracking-wider block mb-2">
                  {group.label}
                </Label>
                <div className="space-y-2">
                  {groupLayers.map((layer, i) => (
                    <LayerRow
                      key={layer.layerType}
                      layer={layer}
                      index={layerIndex + i}
                      onChange={(updated) =>
                        handleLayerChange(layer.layerType, updated)
                      }
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
