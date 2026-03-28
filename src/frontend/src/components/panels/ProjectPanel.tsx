import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { FolderOpen, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useAtlas } from "../../context/AtlasContext";
import {
  useCreateProject,
  useDeleteProject,
  useListProjects,
} from "../../hooks/useQueries";

export default function ProjectPanel() {
  const { currentProject, setCurrentProject } = useAtlas();
  const [newName, setNewName] = useState("");
  const { data: projects = [], isLoading } = useListProjects();
  const createMutation = useCreateProject();
  const deleteMutation = useDeleteProject();

  const handleCreate = () => {
    const name = newName.trim();
    if (!name) return;
    createMutation.mutate({ name, width: 1024, height: 1024, faceSize: 32 });
    setCurrentProject(name);
    setNewName("");
  };

  return (
    <div className="flex flex-col h-full">
      <div className="px-3 py-2.5 border-b border-border">
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Project
        </h2>
      </div>
      <div className="p-3 border-b border-border">
        <div className="flex gap-2">
          <Input
            placeholder="Project name…"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleCreate()}
            className="h-7 text-xs bg-secondary border-border"
            data-ocid="project.input"
          />
          <Button
            size="sm"
            className="h-7 w-7 p-0 flex-shrink-0"
            onClick={handleCreate}
            disabled={!newName.trim() || createMutation.isPending}
            data-ocid="project.submit_button"
          >
            <Plus className="w-3.5 h-3.5" />
          </Button>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="p-2">
          {isLoading && (
            <div
              className="text-xs text-muted-foreground px-2 py-4 text-center"
              data-ocid="project.loading_state"
            >
              Loading…
            </div>
          )}
          {!isLoading && projects.length === 0 && (
            <div
              className="text-xs text-muted-foreground px-2 py-6 text-center"
              data-ocid="project.empty_state"
            >
              No projects yet.
              <br />
              Create one above.
            </div>
          )}
          {projects.map((p, i) => (
            <div
              key={p.name}
              className="flex items-center group"
              data-ocid={`project.item.${i + 1}`}
            >
              <button
                type="button"
                className={`flex-1 flex items-center gap-2 px-2 py-1.5 rounded-l cursor-pointer transition-colors text-left ${
                  currentProject === p.name
                    ? "bg-accent/15 text-accent"
                    : "hover:bg-secondary text-foreground"
                }`}
                onClick={() => setCurrentProject(p.name)}
              >
                <FolderOpen className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="text-xs flex-1 truncate">{p.name}</span>
              </button>
              <button
                type="button"
                className="opacity-0 group-hover:opacity-100 transition-opacity px-1.5 py-1.5 rounded-r hover:bg-secondary"
                onClick={() => deleteMutation.mutate(p.name)}
                data-ocid={`project.delete_button.${i + 1}`}
              >
                <Trash2 className="w-3 h-3 text-destructive" />
              </button>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
