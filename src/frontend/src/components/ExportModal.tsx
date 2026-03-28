import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Switch } from "@/components/ui/switch";
import { Download, FileJson } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { exportAtlasAsPng } from "../canvas/canvasRenderer";
import { useAtlas } from "../context/AtlasContext";

export default function ExportModal() {
  const {
    showExport,
    setShowExport,
    cells,
    atlasWidth,
    atlasHeight,
    faceSize,
    currentProject,
  } = useAtlas();
  const [scope, setScope] = useState<"all" | "filled">("all");

  const handleExportPng = () => {
    const dataUrl = exportAtlasAsPng(cells, atlasWidth, atlasHeight, faceSize);
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${currentProject.replace(/\s+/g, "_")}_atlas.png`;
    a.click();
    toast.success("Atlas exported as PNG");
    setShowExport(false);
  };

  const handleExportJson = () => {
    const data = {
      project: currentProject,
      atlasWidth,
      atlasHeight,
      faceSize,
      cells: Array.from(cells.values()),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentProject.replace(/\s+/g, "_")}_metadata.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Metadata exported as JSON");
    setShowExport(false);
  };

  const filledCount = cells.size;

  return (
    <Dialog open={showExport} onOpenChange={setShowExport}>
      <DialogContent
        className="bg-card border-border max-w-sm"
        data-ocid="export.dialog"
      >
        <DialogHeader>
          <DialogTitle className="text-foreground text-sm">
            Export Atlas
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Stats */}
          <div className="bg-secondary/50 rounded p-3 text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Atlas size</span>
              <span className="font-mono text-foreground">
                {atlasWidth} × {atlasHeight} px
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Face size</span>
              <span className="font-mono text-foreground">
                {faceSize} × {faceSize} px
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Filled cells</span>
              <span className="font-mono text-foreground">{filledCount}</span>
            </div>
          </div>

          {/* Scope */}
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">
              Export Scope
            </Label>
            <RadioGroup
              value={scope}
              onValueChange={(v: "all" | "filled") => setScope(v)}
              className="space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem
                  value="all"
                  id="scope-all"
                  data-ocid="export.scope_all.radio"
                />
                <Label
                  htmlFor="scope-all"
                  className="text-xs text-foreground cursor-pointer"
                >
                  Entire Atlas (transparent where empty)
                </Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem
                  value="filled"
                  id="scope-filled"
                  data-ocid="export.scope_filled.radio"
                />
                <Label
                  htmlFor="scope-filled"
                  className="text-xs text-foreground cursor-pointer"
                >
                  Filled Cells Only
                </Label>
              </div>
            </RadioGroup>
          </div>

          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Note</Label>
            <p className="text-[10px] text-muted-foreground">
              Grid lines are not included in the exported PNG. Transparent
              background is preserved.
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button
              className="flex-1 h-8 text-xs bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
              onClick={handleExportPng}
              data-ocid="export.png.button"
            >
              <Download className="w-3.5 h-3.5" />
              Export PNG
            </Button>
            <Button
              variant="outline"
              className="flex-1 h-8 text-xs border-border gap-1.5"
              onClick={handleExportJson}
              data-ocid="export.json.button"
            >
              <FileJson className="w-3.5 h-3.5" />
              Export JSON
            </Button>
          </div>

          <Button
            variant="ghost"
            className="w-full h-7 text-xs text-muted-foreground"
            onClick={() => setShowExport(false)}
            data-ocid="export.cancel_button"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
