import { useEffect, useRef, useState } from "react";
import {
  distance,
  normalizeRectangle,
  isPointOnShape
} from "../utils/geometry";
import { renderCanvas } from "../utils/canvasRenderer";

function Canvas({
  canvasRef,
  tool,
  setTool,
  shapes,
  setShapes,
  updateShapes,
  selectedId,
  setSelectedId
}) {
  const containerRef = useRef(null);

  const [canvasSize, setCanvasSize] = useState({
    width: 1000,
    height: 600
  });

  const [drawing, setDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState(null);
  const [preview, setPreview] = useState(null);

  const [dragging, setDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const resizeCanvas = () => {
      setCanvasSize({
        width: container.clientWidth,
        height: container.clientHeight
      });
    };

    resizeCanvas();

    const observer = new ResizeObserver(
      resizeCanvas
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");

    renderCanvas({
      context,
      width: canvasSize.width,
      height: canvasSize.height,
      shapes,
      selectedId,
      preview
    });
  }, [
    shapes,
    selectedId,
    preview,
    canvasSize,
    canvasRef
  ]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setTool("select");
        setSelectedId(null);
        setDrawing(false);
        setDragging(false);
        setStartPoint(null);
        setPreview(null);
        setDragOffset(null);
        return;
      }

      if (
        (event.key === "Delete" ||
          event.key === "Backspace") &&
        selectedId
      ) {
        const remainingShapes =
          shapes.filter(
            (shape) =>
              shape.id !== selectedId
          );

        updateShapes(
          remainingShapes
        );

        setSelectedId(null);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [
    selectedId,
    shapes,
    updateShapes,
    setSelectedId,
    setTool
  ]);

  const getPointerPosition = (event) => {
    const rect =
      canvasRef.current.getBoundingClientRect();

    return {
      x:
        event.clientX -
        rect.left,
      y:
        event.clientY -
        rect.top
    };
  };

  const createShape = (
    start,
    current
  ) => {
    if (tool === "line") {
      return {
        id: crypto.randomUUID(),
        type: "line",
        x1: start.x,
        y1: start.y,
        x2: current.x,
        y2: current.y
      };
    }

    if (tool === "rectangle") {
      return {
        id: crypto.randomUUID(),
        type: "rectangle",
        ...normalizeRectangle(
          start.x,
          start.y,
          current.x,
          current.y
        )
      };
    }

    if (tool === "circle") {
      return {
        id: crypto.randomUUID(),
        type: "circle",
        cx: start.x,
        cy: start.y,
        r: distance(
          start.x,
          start.y,
          current.x,
          current.y
        )
      };
    }

    return null;
  };

  const findShapeAtPoint = (point) => {
    for (
      let index =
        shapes.length - 1;
      index >= 0;
      index--
    ) {
      const shape =
        shapes[index];

      if (
        isPointOnShape(
          point,
          shape
        )
      ) {
        return shape;
      }
    }

    return null;
  };

  const calculateDragOffset = (
    point,
    shape
  ) => {
    if (shape.type === "line") {
      return {
        x:
          point.x -
          shape.x1,
        y:
          point.y -
          shape.y1
      };
    }

    if (
      shape.type ===
      "rectangle"
    ) {
      return {
        x:
          point.x -
          shape.x,
        y:
          point.y -
          shape.y
      };
    }

    if (
      shape.type ===
      "circle"
    ) {
      return {
        x:
          point.x -
          shape.cx,
        y:
          point.y -
          shape.cy
      };
    }

    return null;
  };

  const moveShape = (point) => {
    if (
      !selectedId ||
      !dragOffset
    ) {
      return;
    }

    setShapes(
      (currentShapes) =>
        currentShapes.map(
          (shape) => {
            if (
              shape.id !==
              selectedId
            ) {
              return shape;
            }

            if (
              shape.type ===
              "line"
            ) {
              const newX1 =
                point.x -
                dragOffset.x;

              const newY1 =
                point.y -
                dragOffset.y;

              const dx =
                newX1 -
                shape.x1;

              const dy =
                newY1 -
                shape.y1;

              return {
                ...shape,
                x1:
                  shape.x1 +
                  dx,
                y1:
                  shape.y1 +
                  dy,
                x2:
                  shape.x2 +
                  dx,
                y2:
                  shape.y2 +
                  dy
              };
            }

            if (
              shape.type ===
              "rectangle"
            ) {
              return {
                ...shape,
                x:
                  point.x -
                  dragOffset.x,
                y:
                  point.y -
                  dragOffset.y
              };
            }

            if (
              shape.type ===
              "circle"
            ) {
              return {
                ...shape,
                cx:
                  point.x -
                  dragOffset.x,
                cy:
                  point.y -
                  dragOffset.y
              };
            }

            return shape;
          }
        )
    );
  };

  const handlePointerDown = (
    event
  ) => {
    const point =
      getPointerPosition(event);

    canvasRef.current.setPointerCapture(
      event.pointerId
    );

    if (tool === "select") {
      const shape =
        findShapeAtPoint(point);

      if (!shape) {
        setSelectedId(null);
        setDragging(false);
        setDragOffset(null);
        return;
      }

      setSelectedId(shape.id);
      setDragging(true);

      setDragOffset(
        calculateDragOffset(
          point,
          shape
        )
      );

      return;
    }

    if (
      ![
        "line",
        "rectangle",
        "circle"
      ].includes(tool)
    ) {
      return;
    }

    setSelectedId(null);
    setDrawing(true);
    setStartPoint(point);

    setPreview(
      createShape(
        point,
        point
      )
    );
  };

  const handlePointerMove = (
    event
  ) => {
    const point =
      getPointerPosition(event);

    if (
      drawing &&
      startPoint
    ) {
      setPreview(
        createShape(
          startPoint,
          point
        )
      );

      return;
    }

    if (
      dragging &&
      selectedId
    ) {
      moveShape(point);
    }
  };

  const isValidShape = (
    shape
  ) => {
    if (!shape) {
      return false;
    }

    if (shape.type === "line") {
      return (
        distance(
          shape.x1,
          shape.y1,
          shape.x2,
          shape.y2
        ) > 2
      );
    }

    if (
      shape.type ===
      "rectangle"
    ) {
      return (
        shape.width > 2 &&
        shape.height > 2
      );
    }

    if (shape.type === "circle") {
      return shape.r > 2;
    }

    return false;
  };

  const handlePointerUp = (
    event
  ) => {
    if (
      canvasRef.current.hasPointerCapture(
        event.pointerId
      )
    ) {
      canvasRef.current.releasePointerCapture(
        event.pointerId
      );
    }

    if (
      drawing &&
      preview &&
      isValidShape(preview)
    ) {
      setShapes(
        (currentShapes) => [
          ...currentShapes,
          preview
        ]
      );

      setSelectedId(
        preview.id
      );
    }

    setDrawing(false);
    setStartPoint(null);
    setPreview(null);

    if (dragging) {
      setDragging(false);
      setDragOffset(null);
    }
  };

  const cursor =
    tool === "select"
      ? "default"
      : "crosshair";

  return (
    <div
      ref={containerRef}
      className="canvas-container"
    >
      <canvas
        ref={canvasRef}
        width={canvasSize.width}
        height={canvasSize.height}
        style={{ cursor }}
        onPointerDown={
          handlePointerDown
        }
        onPointerMove={
          handlePointerMove
        }
        onPointerUp={
          handlePointerUp
        }
      />
    </div>
  );
}

export default Canvas;