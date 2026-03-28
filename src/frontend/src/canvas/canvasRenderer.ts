import type { CellState, LayerState } from "../context/AtlasContext";

const EMPTY_BG = "#1E242D";
const BORDER_COLOR = "#252B33";
const HOVER_BORDER = "#F2A65A";
const SELECT_BORDER = "#F2A65A";

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace("#", "");
  const r = Number.parseInt(clean.slice(0, 2), 16) || 0;
  const g = Number.parseInt(clean.slice(2, 4), 16) || 0;
  const b = Number.parseInt(clean.slice(4, 6), 16) || 0;
  return { r, g, b };
}

function toGrayscale(hex: string): string {
  const { r, g, b } = hexToRgb(hex);
  const gray = Math.round(0.299 * r + 0.587 * g + 0.114 * b);
  return `rgb(${gray},${gray},${gray})`;
}

function drawFaceComponents(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  s: number,
  layers: LayerState[],
) {
  const cx = x + s / 2;
  const cy = y + s / 2;

  // Iris
  const irisLayer = layers.find((l) => l.layerType === "iris" && l.visible);
  if (irisLayer) {
    ctx.globalAlpha = irisLayer.opacity;
    ctx.fillStyle = irisLayer.grayscale
      ? toGrayscale(irisLayer.tintColor)
      : irisLayer.tintColor;
    const r = s * 0.13;
    ctx.beginPath();
    ctx.arc(cx - s * 0.19, cy - s * 0.05, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + s * 0.19, cy - s * 0.05, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pupil
  const pupilLayer = layers.find((l) => l.layerType === "pupil" && l.visible);
  if (pupilLayer) {
    ctx.globalAlpha = pupilLayer.opacity;
    ctx.fillStyle = pupilLayer.grayscale ? "#1a1a1a" : pupilLayer.tintColor;
    const r = s * 0.065;
    ctx.beginPath();
    ctx.arc(cx - s * 0.19, cy - s * 0.05, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + s * 0.19, cy - s * 0.05, r, 0, Math.PI * 2);
    ctx.fill();
    // Specular
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = "#ffffff";
    const sr = s * 0.025;
    ctx.beginPath();
    ctx.arc(
      cx - s * 0.19 + s * 0.04,
      cy - s * 0.05 - s * 0.03,
      sr,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.beginPath();
    ctx.arc(
      cx + s * 0.19 + s * 0.04,
      cy - s * 0.05 - s * 0.03,
      sr,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  // Eyebrows
  const browLayer = layers.find((l) => l.layerType === "brow" && l.visible);
  if (browLayer) {
    ctx.globalAlpha = browLayer.opacity;
    ctx.strokeStyle = browLayer.grayscale ? "#606060" : browLayer.tintColor;
    ctx.lineWidth = Math.max(0.5, s * 0.045);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.3, cy - s * 0.22);
    ctx.quadraticCurveTo(
      cx - s * 0.19,
      cy - s * 0.29,
      cx - s * 0.08,
      cy - s * 0.22,
    );
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + s * 0.08, cy - s * 0.22);
    ctx.quadraticCurveTo(
      cx + s * 0.19,
      cy - s * 0.29,
      cx + s * 0.3,
      cy - s * 0.22,
    );
    ctx.stroke();
  }

  // Mouth cavity (dark inside)
  const mouthLayer = layers.find((l) => l.layerType === "mouth" && l.visible);
  if (mouthLayer) {
    ctx.globalAlpha = mouthLayer.opacity;
    // Mouth outline
    ctx.strokeStyle = mouthLayer.grayscale ? "#808080" : mouthLayer.tintColor;
    ctx.lineWidth = Math.max(0.5, s * 0.04);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(cx - s * 0.22, cy + s * 0.15);
    ctx.quadraticCurveTo(cx, cy + s * 0.32, cx + s * 0.22, cy + s * 0.15);
    ctx.stroke();

    // Teeth
    const teethLayer = layers.find((l) => l.layerType === "teeth" && l.visible);
    if (teethLayer) {
      ctx.globalAlpha = teethLayer.opacity;
      ctx.fillStyle = teethLayer.grayscale ? "#e8e8e8" : teethLayer.tintColor;
      ctx.beginPath();
      ctx.roundRect(cx - s * 0.16, cy + s * 0.155, s * 0.32, s * 0.075, 1);
      ctx.fill();
    }

    // Tongue
    const tongueLayer = layers.find(
      (l) => l.layerType === "tongue" && l.visible,
    );
    if (tongueLayer) {
      ctx.globalAlpha = tongueLayer.opacity;
      ctx.fillStyle = tongueLayer.grayscale ? "#c0c0c0" : tongueLayer.tintColor;
      ctx.beginPath();
      ctx.ellipse(cx, cy + s * 0.25, s * 0.12, s * 0.065, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Tears
  const tearsLayer = layers.find((l) => l.layerType === "tears" && l.visible);
  if (tearsLayer) {
    ctx.globalAlpha = tearsLayer.opacity * 0.7;
    ctx.fillStyle = tearsLayer.grayscale ? "#b0c8e0" : tearsLayer.tintColor;
    ctx.beginPath();
    ctx.ellipse(
      cx - s * 0.19,
      cy + s * 0.1,
      s * 0.04,
      s * 0.065,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(
      cx + s * 0.19,
      cy + s * 0.1,
      s * 0.04,
      s * 0.065,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  // Blush
  const blushLayer = layers.find((l) => l.layerType === "blush" && l.visible);
  if (blushLayer) {
    ctx.globalAlpha = blushLayer.opacity * 0.55;
    ctx.fillStyle = blushLayer.grayscale ? "#c0c0c0" : blushLayer.tintColor;
    ctx.beginPath();
    ctx.ellipse(
      cx - s * 0.33,
      cy + s * 0.06,
      s * 0.1,
      s * 0.065,
      -0.2,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(
      cx + s * 0.33,
      cy + s * 0.06,
      s * 0.1,
      s * 0.065,
      0.2,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  // Sweat
  const sweatLayer = layers.find((l) => l.layerType === "sweat" && l.visible);
  if (sweatLayer) {
    ctx.globalAlpha = sweatLayer.opacity * 0.7;
    ctx.fillStyle = sweatLayer.grayscale ? "#c0d8f0" : sweatLayer.tintColor;
    ctx.beginPath();
    ctx.ellipse(
      cx + s * 0.3,
      cy - s * 0.2,
      s * 0.035,
      s * 0.055,
      0.3,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }

  ctx.globalAlpha = 1;
}

export function drawCell(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  cellPx: number,
  cell: CellState | null,
  isHovered: boolean,
  isSelected: boolean,
  isDragFrom: boolean,
) {
  // Background
  if (!cell) {
    ctx.fillStyle = EMPTY_BG;
    ctx.fillRect(x, y, cellPx, cellPx);
  } else {
    // Skin base
    ctx.globalAlpha = cell.skinOptions.alpha;
    ctx.fillStyle = cell.skinOptions.color;
    ctx.fillRect(x, y, cellPx, cellPx);
    ctx.globalAlpha = 1;
    if (cellPx >= 10) {
      drawFaceComponents(ctx, x, y, cellPx, cell.layers);
    }
  }

  // Drag source overlay
  if (isDragFrom) {
    ctx.fillStyle = "rgba(242,166,90,0.25)";
    ctx.fillRect(x, y, cellPx, cellPx);
  }

  // Borders
  if (isSelected) {
    ctx.save();
    ctx.shadowColor = SELECT_BORDER;
    ctx.shadowBlur = 8;
    ctx.strokeStyle = SELECT_BORDER;
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 1, y + 1, cellPx - 2, cellPx - 2);
    ctx.restore();
  } else if (isHovered) {
    ctx.strokeStyle = HOVER_BORDER;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x + 0.75, y + 0.75, cellPx - 1.5, cellPx - 1.5);
  }

  // + icon (empty cell)
  if (!cell) {
    const alpha = isHovered ? 0.85 : 0.3;
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#A9B1BC";
    const fontSize = Math.max(8, cellPx * 0.45);
    ctx.font = `${fontSize}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("+", x + cellPx / 2, y + cellPx / 2);
    ctx.globalAlpha = 1;
  }

  // X badge (filled cell, hovered)
  if (cell && isHovered) {
    const badgeSize = Math.max(10, cellPx * 0.28);
    const bx = x + cellPx - badgeSize - 1;
    const by = y + 1;
    ctx.fillStyle = "rgba(15,18,22,0.9)";
    ctx.beginPath();
    ctx.roundRect(bx, by, badgeSize, badgeSize, 2);
    ctx.fill();
    ctx.fillStyle = "#E6EAF0";
    ctx.font = `${badgeSize * 0.65}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("\u00d7", bx + badgeSize / 2, by + badgeSize / 2);
  }
}

export function drawAtlas(
  canvas: HTMLCanvasElement,
  cells: Map<string, CellState>,
  gridCols: number,
  gridRows: number,
  cellPx: number,
  hoveredCell: { col: number; row: number } | null,
  selectedCell: { col: number; row: number } | null,
  dragFromCell: { col: number; row: number } | null,
  dragToCell: { col: number; row: number } | null,
) {
  const dpr = window.devicePixelRatio || 1;
  const logicalW = gridCols * cellPx;
  const logicalH = gridRows * cellPx;

  if (
    canvas.width !== Math.round(logicalW * dpr) ||
    canvas.height !== Math.round(logicalH * dpr)
  ) {
    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
    canvas.style.width = `${logicalW}px`;
    canvas.style.height = `${logicalH}px`;
  }

  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, logicalW, logicalH);

  // Draw cells
  for (let row = 0; row < gridRows; row++) {
    for (let col = 0; col < gridCols; col++) {
      const key = `${col},${row}`;
      const cell = cells.get(key) ?? null;
      const isHovered = !!(
        hoveredCell &&
        hoveredCell.col === col &&
        hoveredCell.row === row
      );
      const isSelected = !!(
        selectedCell &&
        selectedCell.col === col &&
        selectedCell.row === row
      );
      const isDragFrom = !!(
        dragFromCell &&
        dragFromCell.col === col &&
        dragFromCell.row === row
      );
      drawCell(
        ctx,
        col * cellPx,
        row * cellPx,
        cellPx,
        cell,
        isHovered,
        isSelected,
        isDragFrom,
      );
    }
  }

  // Grid lines (editor only, not exported)
  ctx.strokeStyle = `${BORDER_COLOR}99`;
  ctx.lineWidth = 0.5;
  for (let col = 0; col <= gridCols; col++) {
    ctx.beginPath();
    ctx.moveTo(col * cellPx, 0);
    ctx.lineTo(col * cellPx, logicalH);
    ctx.stroke();
  }
  for (let row = 0; row <= gridRows; row++) {
    ctx.beginPath();
    ctx.moveTo(0, row * cellPx);
    ctx.lineTo(logicalW, row * cellPx);
    ctx.stroke();
  }

  // Drag-to highlight
  if (dragToCell) {
    const { col, row } = dragToCell;
    ctx.fillStyle = "rgba(242,166,90,0.2)";
    ctx.strokeStyle = "#F2A65A";
    ctx.lineWidth = 2;
    ctx.fillRect(col * cellPx, row * cellPx, cellPx, cellPx);
    ctx.strokeRect(col * cellPx + 1, row * cellPx + 1, cellPx - 2, cellPx - 2);
  }
}

export function exportAtlasAsPng(
  cells: Map<string, CellState>,
  atlasWidth: number,
  atlasHeight: number,
  faceSize: number,
): string {
  const offscreen = document.createElement("canvas");
  offscreen.width = atlasWidth;
  offscreen.height = atlasHeight;
  const ctx = offscreen.getContext("2d")!;
  ctx.clearRect(0, 0, atlasWidth, atlasHeight);

  const gridCols = Math.floor(atlasWidth / faceSize);
  const gridRows = Math.floor(atlasHeight / faceSize);

  for (let row = 0; row < gridRows; row++) {
    for (let col = 0; col < gridCols; col++) {
      const cell = cells.get(`${col},${row}`);
      if (!cell) continue;
      const x = col * faceSize;
      const y = row * faceSize;
      ctx.globalAlpha = cell.skinOptions.alpha;
      ctx.fillStyle = cell.skinOptions.color;
      ctx.fillRect(x, y, faceSize, faceSize);
      ctx.globalAlpha = 1;
      drawFaceComponents(ctx, x, y, faceSize, cell.layers);
    }
  }

  return offscreen.toDataURL("image/png");
}
