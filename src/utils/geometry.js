export const distance = (x1, y1, x2, y2) => {
  return Math.hypot(x2 - x1, y2 - y1);
};

export const normalizeRectangle = (
  x1,
  y1,
  x2,
  y2
) => {
  return {
    x: Math.min(x1, x2),
    y: Math.min(y1, y2),
    width: Math.abs(x2 - x1),
    height: Math.abs(y2 - y1)
  };
};

export const getShapeDimension = (shape) => {
  if (shape.type === "line") {
    const length = distance(
      shape.x1,
      shape.y1,
      shape.x2,
      shape.y2
    );

    return {
      value: length,
      text: `Length: ${length.toFixed(2)} px`
    };
  }

  if (shape.type === "rectangle") {
    return {
      width: shape.width,
      height: shape.height,
      text: `Size: ${shape.width.toFixed(2)} × ${shape.height.toFixed(2)} px`
    };
  }

  if (shape.type === "circle") {
    return {
      radius: shape.r,
      text: `Radius: ${shape.r.toFixed(2)} px`
    };
  }

  return {
    text: ""
  };
};

export const isPointOnShape = (
  point,
  shape,
  tolerance = 10
) => {
  if (shape.type === "line") {
    const lineLength = distance(
      shape.x1,
      shape.y1,
      shape.x2,
      shape.y2
    );

    const startDistance = distance(
      shape.x1,
      shape.y1,
      point.x,
      point.y
    );

    const endDistance = distance(
      shape.x2,
      shape.y2,
      point.x,
      point.y
    );

    return (
      Math.abs(
        startDistance +
          endDistance -
          lineLength
      ) <= tolerance
    );
  }

  if (shape.type === "rectangle") {
    return (
      point.x >=
        shape.x - tolerance &&
      point.x <=
        shape.x +
          shape.width +
          tolerance &&
      point.y >=
        shape.y - tolerance &&
      point.y <=
        shape.y +
          shape.height +
          tolerance
    );
  }

  if (shape.type === "circle") {
    const centerDistance = distance(
      shape.cx,
      shape.cy,
      point.x,
      point.y
    );

    return (
      centerDistance <=
      shape.r + tolerance
    );
  }

  return false;
};

export const getShapeBounds = (shape) => {
  if (shape.type === "line") {
    return {
      x: Math.min(
        shape.x1,
        shape.x2
      ),
      y: Math.min(
        shape.y1,
        shape.y2
      ),
      width: Math.abs(
        shape.x2 - shape.x1
      ),
      height: Math.abs(
        shape.y2 - shape.y1
      )
    };
  }

  if (shape.type === "rectangle") {
    return {
      x: shape.x,
      y: shape.y,
      width: shape.width,
      height: shape.height
    };
  }

  if (shape.type === "circle") {
    return {
      x: shape.cx - shape.r,
      y: shape.cy - shape.r,
      width: shape.r * 2,
      height: shape.r * 2
    };
  }

  return {
    x: 0,
    y: 0,
    width: 0,
    height: 0
  };
};