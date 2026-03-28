import type React from "react";
import { createContext, useCallback, useContext, useState } from "react";

export interface LayerState {
  name: string;
  layerType: string;
  visible: boolean;
  opacity: number;
  grayscale: boolean;
  tintColor: string;
  blendMode: string;
}

export interface CellState {
  col: number;
  row: number;
  filled: boolean;
  layers: LayerState[];
  settings: {
    xOffset: number;
    yOffset: number;
    rotation: number;
    scale: number;
    snapToGrid: boolean;
  };
  skinOptions: {
    alpha: number;
    color: string;
    presets: string[];
  };
  label?: string;
}

const DEFAULT_LAYERS: LayerState[] = [
  {
    name: "Pupils",
    layerType: "pupil",
    visible: true,
    opacity: 1,
    grayscale: true,
    tintColor: "#1A1A1A",
    blendMode: "normal",
  },
  {
    name: "Iris",
    layerType: "iris",
    visible: true,
    opacity: 1,
    grayscale: true,
    tintColor: "#4A90D9",
    blendMode: "normal",
  },
  {
    name: "Eyebrows",
    layerType: "brow",
    visible: true,
    opacity: 1,
    grayscale: true,
    tintColor: "#4A3728",
    blendMode: "normal",
  },
  {
    name: "Mouth",
    layerType: "mouth",
    visible: true,
    opacity: 1,
    grayscale: true,
    tintColor: "#D0607A",
    blendMode: "normal",
  },
  {
    name: "Tongue",
    layerType: "tongue",
    visible: false,
    opacity: 0.9,
    grayscale: true,
    tintColor: "#E8A0A0",
    blendMode: "normal",
  },
  {
    name: "Teeth",
    layerType: "teeth",
    visible: true,
    opacity: 1,
    grayscale: true,
    tintColor: "#F0EFE8",
    blendMode: "normal",
  },
  {
    name: "Tears",
    layerType: "tears",
    visible: false,
    opacity: 0.8,
    grayscale: true,
    tintColor: "#80B8E8",
    blendMode: "screen",
  },
  {
    name: "Blush",
    layerType: "blush",
    visible: false,
    opacity: 0.5,
    grayscale: true,
    tintColor: "#FFB0B0",
    blendMode: "multiply",
  },
  {
    name: "Sweat",
    layerType: "sweat",
    visible: false,
    opacity: 0.7,
    grayscale: true,
    tintColor: "#C0D8F0",
    blendMode: "screen",
  },
];

const PRESET_SKIN_SWATCHES = [
  "#F4B79A",
  "#E7A98C",
  "#D79273",
  "#C08060",
  "#A06040",
  "#804020",
  "#CCCCCC",
  "#888888",
];

function makeDefaultCell(
  col: number,
  row: number,
  skinColor = "#E7A98C",
): CellState {
  return {
    col,
    row,
    filled: true,
    layers: DEFAULT_LAYERS.map((l) => ({ ...l })),
    settings: {
      xOffset: 0,
      yOffset: 0,
      rotation: 0,
      scale: 1,
      snapToGrid: false,
    },
    skinOptions: {
      alpha: 1,
      color: skinColor,
      presets: [...PRESET_SKIN_SWATCHES],
    },
  };
}

// Pre-populate some sample cells
function makeSampleCells(): Map<string, CellState> {
  const map = new Map<string, CellState>();
  const sampleData: [number, number, string, Partial<LayerState>[]][] = [
    [
      0,
      0,
      "#F4B79A",
      [
        { layerType: "iris", tintColor: "#2A7AB0" },
        { layerType: "blush", visible: true },
      ],
    ],
    [
      1,
      0,
      "#D79273",
      [
        { layerType: "iris", tintColor: "#5A3A1A" },
        { layerType: "mouth", tintColor: "#C05050" },
      ],
    ],
    [
      2,
      0,
      "#E7A98C",
      [
        { layerType: "iris", tintColor: "#3A9A50" },
        { layerType: "tears", visible: true },
      ],
    ],
    [
      3,
      0,
      "#C08060",
      [
        { layerType: "iris", tintColor: "#8B4513" },
        { layerType: "blush", visible: true },
        { layerType: "mouth", tintColor: "#B04040" },
      ],
    ],
    [4, 0, "#A06040", [{ layerType: "iris", tintColor: "#1A5A8A" }]],
    [
      5,
      0,
      "#804020",
      [
        { layerType: "iris", tintColor: "#2A8A60" },
        { layerType: "blush", visible: true },
      ],
    ],
    [
      0,
      1,
      "#CCCCCC",
      [
        { layerType: "iris", tintColor: "#5A5A8A" },
        { layerType: "tongue", visible: true },
      ],
    ],
    [
      1,
      1,
      "#F4B79A",
      [
        { layerType: "iris", tintColor: "#8A4A2A" },
        { layerType: "sweat", visible: true },
      ],
    ],
    [2, 1, "#E7A98C", [{ layerType: "iris", tintColor: "#4A7A2A" }]],
    [
      3,
      1,
      "#D79273",
      [
        { layerType: "iris", tintColor: "#5A2A8A" },
        { layerType: "tears", visible: true },
        { layerType: "blush", visible: true },
      ],
    ],
  ];

  for (const [col, row, skin, overrides] of sampleData) {
    const cell = makeDefaultCell(col, row, skin);
    for (const override of overrides) {
      const layer = cell.layers.find((l) => l.layerType === override.layerType);
      if (layer) Object.assign(layer, override);
    }
    map.set(`${col},${row}`, cell);
  }
  return map;
}

export type NavTab =
  | "project"
  | "settings"
  | "canvas"
  | "components"
  | "skin"
  | "effects"
  | "drawing";

interface AtlasContextType {
  // Atlas settings
  atlasWidth: number;
  atlasHeight: number;
  faceSize: number;
  setAtlasSize: (w: number, h: number) => void;
  setFaceSize: (s: number) => void;
  snapToGrid: boolean;
  setSnapToGrid: (v: boolean) => void;

  // Cells
  cells: Map<string, CellState>;
  addCell: (col: number, row: number) => void;
  removeCell: (col: number, row: number) => void;
  duplicateCellLocal: (
    fromCol: number,
    fromRow: number,
    toCol: number,
    toRow: number,
  ) => void;
  updateCell: (
    col: number,
    row: number,
    updater: (cell: CellState) => CellState,
  ) => void;

  // Selection
  selectedCell: { col: number; row: number } | null;
  selectCell: (col: number, row: number) => void;
  clearSelection: () => void;
  getSelectedCellState: () => CellState | null;

  // View
  zoom: number;
  setZoom: (z: number) => void;
  cursorPos: { col: number; row: number } | null;
  setCursorPos: (pos: { col: number; row: number } | null) => void;

  // Nav
  activeNav: NavTab;
  setActiveNav: (tab: NavTab) => void;

  // Export modal
  showExport: boolean;
  setShowExport: (v: boolean) => void;

  // Drawing tool
  activeTool: string;
  setActiveTool: (t: string) => void;

  // Active project name
  currentProject: string;
  setCurrentProject: (n: string) => void;
}

const AtlasContext = createContext<AtlasContextType | null>(null);

export function AtlasProvider({ children }: { children: React.ReactNode }) {
  const [atlasWidth, setAtlasWidth] = useState(1024);
  const [atlasHeight, setAtlasHeight] = useState(1024);
  const [faceSize, setFaceSizeState] = useState(32);
  const [snapToGrid, setSnapToGrid] = useState(false);
  const [cells, setCells] = useState<Map<string, CellState>>(makeSampleCells);
  const [selectedCell, setSelectedCell] = useState<{
    col: number;
    row: number;
  } | null>(null);
  const [zoom, setZoomState] = useState(1.0);
  const [cursorPos, setCursorPos] = useState<{
    col: number;
    row: number;
  } | null>(null);
  const [activeNav, setActiveNav] = useState<NavTab>("canvas");
  const [showExport, setShowExport] = useState(false);
  const [activeTool, setActiveTool] = useState("move");
  const [currentProject, setCurrentProject] = useState("My Atlas");

  const setAtlasSize = useCallback((w: number, h: number) => {
    setAtlasWidth(w);
    setAtlasHeight(h);
  }, []);

  const setFaceSize = useCallback((s: number) => {
    setFaceSizeState(s);
  }, []);

  const addCell = useCallback((col: number, row: number) => {
    setCells((prev) => {
      const next = new Map(prev);
      const key = `${col},${row}`;
      if (!next.has(key)) {
        next.set(key, makeDefaultCell(col, row));
      }
      return next;
    });
    setSelectedCell({ col, row });
    setActiveNav("components");
  }, []);

  const removeCell = useCallback((col: number, row: number) => {
    setCells((prev) => {
      const next = new Map(prev);
      next.delete(`${col},${row}`);
      return next;
    });
    setSelectedCell((sc) => {
      if (sc?.col === col && sc?.row === row) return null;
      return sc;
    });
  }, []);

  const duplicateCellLocal = useCallback(
    (fromCol: number, fromRow: number, toCol: number, toRow: number) => {
      setCells((prev) => {
        const next = new Map(prev);
        const src = next.get(`${fromCol},${fromRow}`);
        if (!src) return prev;
        const toKey = `${toCol},${toRow}`;
        if (next.has(toKey)) return prev;
        next.set(toKey, {
          ...src,
          col: toCol,
          row: toRow,
          layers: src.layers.map((l) => ({ ...l })),
          settings: { ...src.settings },
          skinOptions: {
            ...src.skinOptions,
            presets: [...src.skinOptions.presets],
          },
        });
        return next;
      });
    },
    [],
  );

  const updateCell = useCallback(
    (col: number, row: number, updater: (cell: CellState) => CellState) => {
      setCells((prev) => {
        const next = new Map(prev);
        const key = `${col},${row}`;
        const cell = next.get(key);
        if (cell) next.set(key, updater(cell));
        return next;
      });
    },
    [],
  );

  const selectCell = useCallback((col: number, row: number) => {
    setSelectedCell({ col, row });
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedCell(null);
  }, []);

  const getSelectedCellState = useCallback(() => {
    if (!selectedCell) return null;
    return cells.get(`${selectedCell.col},${selectedCell.row}`) ?? null;
  }, [cells, selectedCell]);

  const setZoom = useCallback((z: number) => {
    setZoomState(Math.max(0.25, Math.min(8, z)));
  }, []);

  return (
    <AtlasContext.Provider
      value={{
        atlasWidth,
        atlasHeight,
        faceSize,
        setAtlasSize,
        setFaceSize,
        snapToGrid,
        setSnapToGrid,
        cells,
        addCell,
        removeCell,
        duplicateCellLocal,
        updateCell,
        selectedCell,
        selectCell,
        clearSelection,
        getSelectedCellState,
        zoom,
        setZoom,
        cursorPos,
        setCursorPos,
        activeNav,
        setActiveNav,
        showExport,
        setShowExport,
        activeTool,
        setActiveTool,
        currentProject,
        setCurrentProject,
      }}
    >
      {children}
    </AtlasContext.Provider>
  );
}

export function useAtlas() {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error("useAtlas must be used within AtlasProvider");
  return ctx;
}
