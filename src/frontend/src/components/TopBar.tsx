import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Download,
  Layers,
  RotateCcw,
  RotateCw,
  Settings,
  User,
} from "lucide-react";
import { useAtlas } from "../context/AtlasContext";

export default function TopBar() {
  const { setShowExport, currentProject } = useAtlas();

  return (
    <header className="flex items-center h-11 px-3 gap-3 border-b border-border bg-card flex-shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-2 mr-3">
        <div className="w-7 h-7 rounded bg-accent flex items-center justify-center flex-shrink-0">
          <Layers className="w-4 h-4 text-accent-foreground" />
        </div>
        <span className="text-sm font-semibold text-foreground hidden sm:block">
          FaceAtlasCreator
        </span>
      </div>

      <div className="w-px h-5 bg-border" />

      {/* Project name */}
      <span className="text-sm text-muted-foreground truncate max-w-[180px]">
        {currentProject}
      </span>

      {/* Tool strip */}
      <div className="flex items-center gap-1 ml-4">
        <TooltipProvider delayDuration={400}>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7"
                data-ocid="toolbar.undo_button"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Undo</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7"
                data-ocid="toolbar.redo_button"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Redo</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>

      <div className="flex-1" />

      {/* Right actions */}
      <TooltipProvider delayDuration={400}>
        <div className="flex items-center gap-1.5">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7 rounded-full"
              >
                <User className="w-3.5 h-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Account</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="w-7 h-7 rounded-full"
              >
                <Settings className="w-3.5 h-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Settings</TooltipContent>
          </Tooltip>
          <Button
            size="sm"
            className="h-7 px-3 text-xs font-semibold bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
            onClick={() => setShowExport(true)}
            data-ocid="toolbar.export_button"
          >
            <Download className="w-3.5 h-3.5" />
            Export
          </Button>
        </div>
      </TooltipProvider>
    </header>
  );
}
