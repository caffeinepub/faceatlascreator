import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Project } from "../backend.d";
import { useActor } from "./useActor";

export function useListProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      width,
      height,
      faceSize,
    }: { name: string; width: number; height: number; faceSize: number }) => {
      if (!actor) return;
      await actor.createProject(
        name,
        BigInt(width),
        BigInt(height),
        BigInt(faceSize),
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}

export function useDeleteProject() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) return;
      await actor.deleteProject(name);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}
