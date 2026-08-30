import {
  getShapeBounds,
  getShapeDimension
} from "./geometry";

export const drawGrid = (
  context,
  width,
  height
) => {
  context.save();

  context.strokeStyle = "#e5e7eb";
  context.lineWidth = 1;

  for (
    let x = 0;
    x <= width;
    x += 25
  ) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }

  for (
    let y = 0;
    y <= height;
    y += 25
  ) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }

  context.restore();
};

export const drawShape = (
  context,
  shape,
  selected = false,
  preview = false
) => {
  context.save();

  context.lineWidth = selected ? 3 : 2;

  context.strokeStyle = selected
    ? "#2563eb"
    : "#111827";

  if (preview) {
    context.setLineDash([7, 5]);
    context.strokeStyle = "#64748b";
  }

  if (shape.type === "line") {
    context.beginPath();

    context.moveTo(
      shape.x1,
      shape.y1
    );

    context.lineTo(
      shape.x2,
      shape.y2
    );

    context.stroke();
  }

  if (shape.type === "rectangle") {
    context.strokeRect(
      shape.x,
      shape.y,
      shape.width,
      shape.height
    );
  }

  if (shape.type === "circle") {
    context.beginPath();

    context.arc(
      shape.cx,
      shape.cy,
      shape.r,
      0,
      Math.PI * 2
    );

    context.stroke();
  }

  context.restore();

  if (selected && !preview) {
    drawSelectionBox(
      context,
      shape
    );
  }
};

export const drawSelectionBox = (
  context,
  shape
) => {
  const bounds =
    getShapeBounds(shape);

  const padding = 8;

  context.save();

  context.strokeStyle = "#2563eb";
  context.lineWidth = 1;
  context.setLineDash([5, 4]);

  context.strokeRect(
    bounds.x - padding,
    bounds.y - padding,
    bounds.width + padding * 2,
    bounds.height + padding * 2
  );

  context.restore();
};

export const drawDimension = (
  context,
  shape,
  width
) => {
  const { text } =
    getShapeDimension(shape);

  let x;
  let y;

  if (shape.type === "line") {
    x =
      (shape.x1 + shape.x2) / 2;

    y =
      (shape.y1 + shape.y2) / 2 -
      15;
  }

  if (shape.type === "rectangle") {
    x =
      shape.x +
      shape.width / 2;

    y = shape.y - 15;
  }

  if (shape.type === "circle") {
    x = shape.cx;

    y =
      shape.cy -
      shape.r -
      15;
  }

  x = Math.max(
    80,
    Math.min(width - 80, x)
  );

  y = Math.max(15, y);

  context.save();

  context.font = "14px Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";

  const padding = 7;

  const textWidth =
    context.measureText(text).width;

  const boxWidth =
    textWidth + padding * 2;

  const boxHeight = 24;

  context.fillStyle =
    "rgba(255,255,255,0.95)";

  context.fillRect(
    x - boxWidth / 2,
    y - boxHeight / 2,
    boxWidth,
    boxHeight
  );

  context.strokeStyle = "#2563eb";
  context.lineWidth = 1;

  context.strokeRect(
    x - boxWidth / 2,
    y - boxHeight / 2,
    boxWidth,
    boxHeight
  );

  context.fillStyle = "#2563eb";

  context.fillText(
    text,
    x,
    y
  );

  context.restore();
};

export const renderCanvas = ({
  context,
  width,
  height,
  shapes,
  selectedId,
  preview
}) => {
  context.clearRect(
    0,
    0,
    width,
    height
  );

  drawGrid(
    context,
    width,
    height
  );

  shapes.forEach((shape) => {
    drawShape(
      context,
      shape,
      shape.id === selectedId
    );

    if (shape.id === selectedId) {
      drawDimension(
        context,
        shape,
        width
      );
    }
  });

  if (preview) {
    drawShape(
      context,
      preview,
      false,
      true
    );

    drawDimension(
      context,
      preview,
      width
    );
  }
};