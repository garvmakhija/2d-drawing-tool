import { exportJSON } from "../utils/export";

function Toolbar({
  tool,
  setTool,
  shapes,
  onUndo,
  onRedo,
  onClear,
  canUndo,
  canRedo,
  onExportPNG
}) {
  return (
    <div className="toolbar">
      <select
        value={tool}
        onChange={(event) =>
          setTool(event.target.value)
        }
        className="tool-select"
      >
        <option value="select">
          Select
        </option>

        <option value="line">
          Line
        </option>

        <option value="rectangle">
          Rectangle
        </option>

        <option value="circle">
          Circle
        </option>
      </select>

      <div className="action-buttons">
        <button
          onClick={onUndo}
          disabled={!canUndo}
        >
          Undo
        </button>

        <button
          onClick={onRedo}
          disabled={!canRedo}
        >
          Redo
        </button>

        <button
          onClick={onClear}
          disabled={shapes.length === 0}
        >
          Clear
        </button>
      </div>

      <div className="export-buttons">
        <button
          onClick={() =>
            exportJSON(shapes)
          }
        >
          Export JSON
        </button>

        <button
          onClick={onExportPNG}
        >
          Export PNG
        </button>
      </div>
    </div>
  );
}

export default Toolbar;