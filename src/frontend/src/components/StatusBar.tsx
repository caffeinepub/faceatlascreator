import { useAtlas } from "../context/AtlasContext";

export default function StatusBar() {
  const { atlasWidth, atlasHeight, faceSize, zoom, cursorPos } = useAtlas();
  const gridCols = Math.floor(atlasWidth / faceSize);
  const gridRows = Math.floor(atlasHeight / faceSize);
  const zoomPct = Math.round(zoom * 100);

  return (
    <footer className="flex items-center h-6 px-4 border-t border-border bg-card flex-shrink-0 gap-4 text-xs text-muted-foreground">
      <span>
        Atlas: {atlasWidth}×{atlasHeight}
      </span>
      <span className="text-border">|</span>
      <span>
        Cells: {gridCols}×{gridRows}
      </span>
      <span className="text-border">|</span>
      <span>Zoom: {zoomPct}%</span>
      <span className="text-border">|</span>
      <span>
        Cursor: {cursorPos ? `(${cursorPos.col}, ${cursorPos.row})` : "—"}
      </span>
      <div className="flex-1" />
      <span className="text-muted-foreground/50">
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-foreground transition-colors"
        >
          Built with ♥ using caffeine.ai
        </a>
      </span>
    </footer>
  );
}
