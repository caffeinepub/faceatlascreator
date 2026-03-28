import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Texture {
    id: string;
    height: bigint;
    name: string;
    layers: Array<Layer>;
    width: bigint;
}
export type Time = bigint;
export interface TextureSettings {
    rotation: bigint;
    xOffset: bigint;
    yOffset: bigint;
    scale: number;
    snapToGrid: boolean;
}
export interface CellPosition {
    col: bigint;
    row: bigint;
}
export interface Cell {
    settings: TextureSettings;
    texture?: Texture;
    position: CellPosition;
}
export interface Project {
    height: bigint;
    skinOptions: Array<SkinOptions>;
    created: Time;
    cells: Array<Cell>;
    name: string;
    lastModified: Time;
    faceSize: bigint;
    width: bigint;
}
export interface Layer {
    blendMode: string;
    tintColor: string;
    name: string;
    layerType: string;
    visible: boolean;
    opacity: number;
    grayscale: boolean;
}
export interface SkinOptions {
    alpha: number;
    presetSwatches: Array<string>;
    color: string;
}
export interface backendInterface {
    createProject(name: string, width: bigint, height: bigint, faceSize: bigint): Promise<boolean>;
    deleteProject(name: string): Promise<boolean>;
    duplicateCell(projectName: string, fromCol: bigint, fromRow: bigint, toCol: bigint, toRow: bigint): Promise<void>;
    getAtlasForExport(projectName: string): Promise<Project | null>;
    listProjects(): Promise<Array<Project>>;
    updateCell(projectName: string, cell: Cell): Promise<void>;
}
