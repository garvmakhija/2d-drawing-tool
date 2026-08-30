import { useRef, useState } from "react";
import Canvas from "./components/Canvas";
import Toolbar from "./components/Toolbar";
import { exportPNG } from "./utils/export";
import "./App.css";

function App() {
  const [tool, setTool] = useState("select");
  const [shapes, setShapes] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const [history, setHistory] = useState([]);
  const [future, setFuture] = useState([]);

  const canvasRef = useRef(null);

  const updateShapes = (newShapes) => {
    setHistory((currentHistory) => [
      ...currentHistory,
      shapes
    ]);

    setShapes(newShapes);
    setFuture([]);
  };

  const handleUndo = () => {
    if (history.length === 0) {
      return;
    }

    const previousShapes =
      history[history.length - 1];

    setHistory((currentHistory) =>
      currentHistory.slice(0, -1)
    );

    setFuture((currentFuture) => [
      shapes,
      ...currentFuture
    ]);

    setShapes(previousShapes);
    setSelectedId(null);
  };

  const handleRedo = () => {
    if (future.length === 0) {
      return;
    }

    const nextShapes = future[0];

    setFuture((currentFuture) =>
      currentFuture.slice(1)
    );

    setHistory((currentHistory) => [
      ...currentHistory,
      shapes
    ]);

    setShapes(nextShapes);
    setSelectedId(null);
  };

  const handleClear = () => {
    if (shapes.length === 0) {
      return;
    }

    updateShapes([]);
    setSelectedId(null);
  };

  const handleExportPNG = () => {
    exportPNG(canvasRef.current);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>2D Drawing Tool</h1>
        <p>Draw and measure shapes</p>
      </header>

      <Toolbar
        tool={tool}
        setTool={setTool}
        shapes={shapes}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onClear={handleClear}
        canUndo={history.length > 0}
        canRedo={future.length > 0}
        onExportPNG={handleExportPNG}
      />

      <main className="workspace">
        <Canvas
          canvasRef={canvasRef}
          tool={tool}
          setTool={setTool}
          shapes={shapes}
          setShapes={setShapes}
          updateShapes={updateShapes}
          selectedId={selectedId}
          setSelectedId={setSelectedId}
        />
      </main>
    </div>
  );
}

export default App;