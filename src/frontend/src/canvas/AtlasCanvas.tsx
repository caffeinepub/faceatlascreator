import { useCallback, useEffect, useRef, useState } from "react";
import { useAtlas } from "../context/AtlasContext";
import { drawAtlas } from "./canvasRenderer";

interface DragState {
  active: boolean;
  fromCol: number;
  fromRow: number;
  toCol: number | null;
  toRow: number | null;
  startX: number;
  startY: number;
  moved: boolean;
}

interface ContextMenuState {
  visible: boolean;
  x: number;
  y: number;
  col: number;
  row: number;
}

const BASE_CELL_PX = 20;

export default function AtlasCanvas() {
  const atlas = useAtlas();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredCell, setHoveredCell] = useState<{
    col: number;
    row: number;
  } | null>(null);
  const [contextMenu, setContextMenu] = useState<ContextMenuState>({
    visible: false,
    x: 0,
    y: 0,
    col: 0,
    row: 0,
  });
  const dragRef = useRef<DragState>({
    active: false,
    fromCol: 0,
    fromRow: 0,
    toCol: null,
    toRow: null,
    startX: 0,
    startY: 0,
    moved: false,
  });
  const [dragTo, setDragTo] = useState<{ col: number; row: number } | null>(
    null,
  );
  const [dragFrom, setDragFrom] = useState<{ col: number; row: number } | null>(
    null,
  );
  const rafRef = useRef<number>(0);

  const gridCols = Math.floor(atlas.atlasWidth / atlas.faceSize);
  const gridRows = Math.floor(atlas.atlasHeight / atlas.faceSize);
  const cellPx = BASE_CELL_PX * atlas.zoom;

  const getCellFromMouse = useCallback(
    (e: MouseEvent | React.MouseEvent): { col: number; row: number } | null => {
      const canvas = canvasRef.current;
      if (!canvas) return null;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const col = Math.floor(mx / cellPx);
      const row = Math.floor(my / cellPx);
      if (col < 0 || col >= gridCols || row < 0 || row >= gridRows) return null;
      return { col, row };
    },
    [cellPx, gridCols, gridRows],
  );

  const isXBadgeHit = useCallback(
    (col: number, row: number, e: MouseEvent | React.MouseEvent): boolean => {
      const canvas = canvasRef.current;
      if (!canvas) return false;
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      const badgeSize = Math.max(10, cellPx * 0.28);
      const bx = col * cellPx + cellPx - badgeSize - 1;
      const by = row * cellPx + 1;
      return (
        mx >= bx && mx <= bx + badgeSize && my >= by && my <= by + badgeSize
      );
    },
    [cellPx],
  );

  const scheduleRedraw = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      drawAtlas(
        canvas,
        atlas.cells,
        gridCols,
        gridRows,
        cellPx,
        hoveredCell,
        atlas.selectedCell,
        dragFrom,
        dragTo,
      );
    });
  }, [
    atlas.cells,
    gridCols,
    gridRows,
    cellPx,
    hoveredCell,
    atlas.selectedCell,
    dragFrom,
    dragTo,
  ]);

  useEffect(() => {
    scheduleRedraw();
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scheduleRedraw]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const cell = getCellFromMouse(e);
      if (!cell) {
        setHoveredCell(null);
        atlas.setCursorPos(null);
        return;
      }
      setHoveredCell(cell);
      atlas.setCursorPos(cell);
      const drag = dragRef.current;
      if (drag.active) {
        const dist = Math.hypot(
          e.clientX - drag.startX,
          e.clientY - drag.startY,
        );
        if (dist > 4) drag.moved = true;
        if (drag.moved)
          setDragTo(
            cell.col !== drag.fromCol || cell.row !== drag.fromRow
              ? cell
              : null,
          );
      }
    },
    [getCellFromMouse, atlas],
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button !== 0) return;
      const cell = getCellFromMouse(e);
      if (!cell) return;
      dragRef.current = {
        active: true,
        fromCol: cell.col,
        fromRow: cell.row,
        toCol: null,
        toRow: null,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      };
      const filled = atlas.cells.has(`${cell.col},${cell.row}`);
      if (filled) setDragFrom(cell);
    },
    [getCellFromMouse, atlas.cells],
  );

  const handleMouseUp = useCallback(
    (e: React.MouseEvent) => {
      const drag = dragRef.current;
      if (!drag.active) return;
      const cell = getCellFromMouse(e);
      drag.active = false;
      if (drag.moved && dragTo && cell) {
        const srcFilled = atlas.cells.has(`${drag.fromCol},${drag.fromRow}`);
        const destFilled = atlas.cells.has(`${cell.col},${cell.row}`);
        if (srcFilled && !destFilled) {
          atlas.duplicateCellLocal(
            drag.fromCol,
            drag.fromRow,
            cell.col,
            cell.row,
          );
          atlas.removeCell(drag.fromCol, drag.fromRow);
        }
      } else if (!drag.moved && cell) {
        const filled = atlas.cells.has(`${cell.col},${cell.row}`);
        if (filled) {
          if (isXBadgeHit(cell.col, cell.row, e)) {
            atlas.removeCell(cell.col, cell.row);
          } else {
            atlas.selectCell(cell.col, cell.row);
            atlas.setActiveNav("components");
          }
        } else {
          atlas.addCell(cell.col, cell.row);
        }
      }
      setDragFrom(null);
      setDragTo(null);
    },
    [getCellFromMouse, atlas, dragTo, isXBadgeHit],
  );

  const handleMouseLeave = useCallback(() => {
    setHoveredCell(null);
    atlas.setCursorPos(null);
    const drag = dragRef.current;
    if (drag.active) {
      drag.active = false;
      setDragFrom(null);
      setDragTo(null);
    }
  }, [atlas]);

  const handleContextMenu = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      const cell = getCellFromMouse(e);
      if (!cell) return;
      const filled = atlas.cells.has(`${cell.col},${cell.row}`);
      if (!filled) return;
      setContextMenu({
        visible: true,
        x: e.clientX,
        y: e.clientY,
        col: cell.col,
        row: cell.row,
      });
    },
    [getCellFromMouse, atlas.cells],
  );

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.1 : 0.1;
      atlas.setZoom(atlas.zoom + delta * atlas.zoom);
    },
    [atlas],
  );

  const closeContextMenu = useCallback(() => {
    setContextMenu((cm) => ({ ...cm, visible: false }));
  }, []);

  return (
    <div
      className="relative w-full h-full overflow-auto bg-background"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      onContextMenu={handleContextMenu}
      onWheel={handleWheel}
      onKeyDown={
        contextMenu.visible
          ? (e) => {
              if (e.key === "Escape") closeContextMenu();
            }
          : undefined
      }
      onClick={contextMenu.visible ? closeContextMenu : undefined}
      style={{ cursor: dragFrom ? "grabbing" : "crosshair" }}
      role="application"
      aria-label="Atlas canvas"
    >
      <div className="p-4">
        <canvas
          ref={canvasRef}
          style={{ imageRendering: "pixelated", display: "block" }}
        />
      </div>

      {contextMenu.visible && (
        <div
          className="fixed z-50 bg-popover border border-border rounded shadow-lg py-1 min-w-[140px]"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            type="button"
            className="w-full text-left px-3 py-1.5 text-sm text-foreground hover:bg-secondary transition-colors"
            onClick={() => {
              const cols = Math.floor(atlas.atlasWidth / atlas.faceSize);
              const rows = Math.floor(atlas.atlasHeight / atlas.faceSize);
              let placed = false;
              for (let dc = -1; dc <= 1 && !placed; dc++) {
                for (let dr = -1; dr <= 1 && !placed; dr++) {
                  if (dc === 0 && dr === 0) continue;
                  const nc = contextMenu.col + dc;
                  const nr = contextMenu.row + dr;
                  if (
                    nc >= 0 &&
                    nc < cols &&
                    nr >= 0 &&
                    nr < rows &&
                    !atlas.cells.has(`${nc},${nr}`)
                  ) {
                    atlas.duplicateCellLocal(
                      contextMenu.col,
                      contextMenu.row,
                      nc,
                      nr,
                    );
                    placed = true;
                  }
                }
              }
              closeContextMenu();
            }}
            data-ocid="atlas.item.1"
          >
            Duplicate
          </button>
          <button
            type="button"
            className="w-full text-left px-3 py-1.5 text-sm text-foreground hover:bg-secondary transition-colors"
            onClick={() => {
              atlas.selectCell(contextMenu.col, contextMenu.row);
              atlas.setActiveNav("components");
              closeContextMenu();
            }}
          >
            Edit Layers
          </button>
          <div className="border-t border-border my-1" />
          <button
            type="button"
            className="w-full text-left px-3 py-1.5 text-sm text-destructive hover:bg-secondary transition-colors"
            onClick={() => {
              atlas.removeCell(contextMenu.col, contextMenu.row);
              closeContextMenu();
            }}
            data-ocid="atlas.delete_button"
          >
            Remove Texture
          </button>
        </div>
      )}
    </div>
  );
}
