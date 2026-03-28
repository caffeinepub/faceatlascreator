import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useAtlas } from "../../context/AtlasContext";

const ATLAS_SIZES = [16, 32, 64, 128, 256, 512, 1024, 2048, 4096];
const FACE_SIZES = [4, 8, 16, 32, 64, 128, 256, 512, 1024];

export default function AtlasSettingsPanel() {
  const {
    atlasWidth,
    atlasHeight,
    faceSize,
    setAtlasSize,
    setFaceSize,
    snapToGrid,
    setSnapToGrid,
  } = useAtlas();
  const gridCols = Math.floor(atlasWidth / faceSize);
  const gridRows = Math.floor(atlasHeight / faceSize);

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <div className="px-3 py-2.5 border-b border-border">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Atlas Settings
        </h2>
      </div>

      <div className="p-3 space-y-4">
        {/* Atlas Size */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">Atlas Size</Label>
          <Select
            value={`${atlasWidth}`}
            onValueChange={(v) => setAtlasSize(Number(v), Number(v))}
          >
            <SelectTrigger
              className="h-7 text-xs bg-secondary border-border"
              data-ocid="settings.atlas_size.select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {ATLAS_SIZES.map((s) => (
                <SelectItem key={s} value={`${s}`} className="text-xs">
                  {s} × {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Face Texture Size */}
        <div className="space-y-1.5">
          <Label className="text-xs text-muted-foreground">
            Face Texture Size
          </Label>
          <Select
            value={`${faceSize}`}
            onValueChange={(v) => setFaceSize(Number(v))}
          >
            <SelectTrigger
              className="h-7 text-xs bg-secondary border-border"
              data-ocid="settings.face_size.select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border-border">
              {FACE_SIZES.map((s) => (
                <SelectItem key={s} value={`${s}`} className="text-xs">
                  {s} × {s} px
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Computed grid info */}
        <div className="bg-secondary/50 rounded p-2.5 text-xs space-y-1">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Grid size</span>
            <span className="font-mono text-foreground">
              {gridCols} × {gridRows} cells
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total cells</span>
            <span className="font-mono text-foreground">
              {gridCols * gridRows}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Cell pixel size</span>
            <span className="font-mono text-foreground">
              {faceSize} × {faceSize} px
            </span>
          </div>
        </div>

        {/* Snap to grid */}
        <div className="flex items-center justify-between">
          <Label className="text-xs text-foreground">Snap to Grid</Label>
          <Switch
            checked={snapToGrid}
            onCheckedChange={setSnapToGrid}
            data-ocid="settings.snap_to_grid.switch"
          />
        </div>
      </div>
    </div>
  );
}
