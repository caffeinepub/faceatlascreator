import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useAtlas } from "../../context/AtlasContext";

const SKIN_PRESETS = [
  "#F4B79A",
  "#E7A98C",
  "#D79273",
  "#C08060",
  "#A06040",
  "#804020",
  "#CCCCCC",
  "#888888",
];

export default function SkinPanel() {
  const { selectedCell, cells, updateCell } = useAtlas();
  const cell = selectedCell
    ? cells.get(`${selectedCell.col},${selectedCell.row}`)
    : null;

  if (!cell) {
    return (
      <div className="flex flex-col h-full">
        <div className="px-3 py-2.5 border-b border-border">
          <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Skin & Tone
          </h2>
        </div>
        <div
          className="flex-1 flex items-center justify-center p-4"
          data-ocid="skin.empty_state"
        >
          <p className="text-xs text-muted-foreground text-center">
            Select a filled cell to edit skin options.
          </p>
        </div>
      </div>
    );
  }

  const update = (partial: Partial<typeof cell.skinOptions>) => {
    updateCell(selectedCell!.col, selectedCell!.row, (c) => ({
      ...c,
      skinOptions: { ...c.skinOptions, ...partial },
    }));
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-3 py-2.5 border-b border-border">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Skin & Tone
        </h2>
        <p className="text-[10px] text-muted-foreground mt-0.5">
          Cell ({selectedCell!.col}, {selectedCell!.row})
        </p>
      </div>
      <div className="p-3 space-y-4">
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Skin Color</Label>
          <div className="flex gap-2 items-center">
            <div
              className="w-8 h-7 rounded border border-border flex-shrink-0 overflow-hidden cursor-pointer"
              style={{ backgroundColor: cell.skinOptions.color }}
            >
              <input
                type="color"
                value={cell.skinOptions.color}
                onChange={(e) => update({ color: e.target.value })}
                className="opacity-0 w-full h-full cursor-pointer"
                data-ocid="skin.color.input"
              />
            </div>
            <Input
              value={cell.skinOptions.color}
              onChange={(e) => {
                const v = e.target.value;
                if (/^#[0-9a-fA-F]{0,6}$/.test(v)) update({ color: v });
              }}
              className="h-7 text-xs font-mono bg-secondary border-border flex-1"
              data-ocid="skin.hex.input"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Presets</Label>
          <div className="flex gap-1.5 flex-wrap">
            {SKIN_PRESETS.map((color, i) => (
              <button
                type="button"
                key={color}
                className={`w-6 h-6 rounded border-2 transition-all ${
                  cell.skinOptions.color === color
                    ? "border-accent scale-110"
                    : "border-transparent hover:border-foreground/30"
                }`}
                style={{ backgroundColor: color }}
                onClick={() => update({ color })}
                title={color}
                data-ocid={`skin.preset.${i + 1}`}
              />
            ))}
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label className="text-xs text-muted-foreground">
              Transparency
            </Label>
            <span className="text-xs font-mono text-foreground">
              {Math.round(cell.skinOptions.alpha * 100)}%
            </span>
          </div>
          <Slider
            min={0}
            max={1}
            step={0.01}
            value={[cell.skinOptions.alpha]}
            onValueChange={([v]) => update({ alpha: v })}
            data-ocid="skin.alpha.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Preview</Label>
          <div
            className="w-full h-14 rounded border border-border"
            style={{
              backgroundColor: cell.skinOptions.color,
              opacity: cell.skinOptions.alpha,
            }}
          />
        </div>
      </div>
    </div>
  );
}
