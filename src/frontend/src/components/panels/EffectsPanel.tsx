import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { type LayerState, useAtlas } from "../../context/AtlasContext";

const BLEND_MODES = ["normal", "multiply", "screen", "overlay", "soft-light"];
const EFFECT_TYPES = ["tears", "blush", "sweat"];

export default function EffectsPanel() {
  const { selectedCell, cells, updateCell } = useAtlas();
  const cell = selectedCell
    ? cells.get(`${selectedCell.col},${selectedCell.row}`)
    : null;

  if (!cell) {
    return (
      <div className="flex flex-col h-full">
        <div className="px-3 py-2.5 border-b border-border">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Effects
          </h2>
        </div>
        <div
          className="flex-1 flex items-center justify-center p-4"
          data-ocid="effects.empty_state"
        >
          <p className="text-xs text-muted-foreground text-center">
            Select a filled cell to edit effects.
          </p>
        </div>
      </div>
    );
  }

  const effectLayers = cell.layers.filter((l) =>
    EFFECT_TYPES.includes(l.layerType),
  );

  const updateLayer = (layerType: string, partial: Partial<LayerState>) => {
    updateCell(selectedCell!.col, selectedCell!.row, (c) => ({
      ...c,
      layers: c.layers.map((l) =>
        l.layerType === layerType ? { ...l, ...partial } : l,
      ),
    }));
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2.5 border-b border-border">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Effects
        </h2>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          Cell ({selectedCell!.col}, {selectedCell!.row})
        </p>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-4">
          {effectLayers.map((layer, i) => (
            <div
              key={layer.layerType}
              className="space-y-2"
              data-ocid={`effects.item.${i + 1}`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-foreground capitalize">
                  {layer.name}
                </span>
                <Switch
                  checked={layer.visible}
                  onCheckedChange={(v) =>
                    updateLayer(layer.layerType, { visible: v })
                  }
                  data-ocid={`effects.toggle.${i + 1}`}
                />
              </div>

              {layer.visible && (
                <>
                  <div className="flex items-center gap-2">
                    <Label className="text-[10px] text-muted-foreground w-12">
                      Opacity
                    </Label>
                    <Slider
                      min={0}
                      max={1}
                      step={0.01}
                      value={[layer.opacity]}
                      onValueChange={([v]) =>
                        updateLayer(layer.layerType, { opacity: v })
                      }
                      className="flex-1"
                    />
                    <span className="text-[10px] font-mono text-muted-foreground w-8 text-right">
                      {Math.round(layer.opacity * 100)}%
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Label className="text-[10px] text-muted-foreground w-12">
                      Blend
                    </Label>
                    <Select
                      value={layer.blendMode}
                      onValueChange={(v) =>
                        updateLayer(layer.layerType, { blendMode: v })
                      }
                    >
                      <SelectTrigger className="h-6 text-[10px] bg-secondary border-border flex-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        {BLEND_MODES.map((m) => (
                          <SelectItem
                            key={m}
                            value={m}
                            className="text-xs capitalize"
                          >
                            {m}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-2">
                    <Label className="text-[10px] text-muted-foreground w-12">
                      Color
                    </Label>
                    <div
                      className="w-6 h-5 rounded border border-border cursor-pointer overflow-hidden"
                      style={{ backgroundColor: layer.tintColor }}
                    >
                      <input
                        type="color"
                        value={layer.tintColor}
                        onChange={(e) =>
                          updateLayer(layer.layerType, {
                            tintColor: e.target.value,
                          })
                        }
                        className="opacity-0 w-full h-full cursor-pointer"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
