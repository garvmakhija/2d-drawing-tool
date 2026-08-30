export const exportJSON = (shapes) => {
  const data = {
    version: 1,
    units: "px",
    shapes
  };

  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    {
      type: "application/json"
    }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "drawing.json";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};

export const exportPNG = (canvas) => {
  if (!canvas) {
    return;
  }

  const exportCanvas =
    document.createElement("canvas");

  exportCanvas.width = canvas.width;
  exportCanvas.height = canvas.height;

  const context =
    exportCanvas.getContext("2d");

  context.fillStyle = "#ffffff";

  context.fillRect(
    0,
    0,
    exportCanvas.width,
    exportCanvas.height
  );

  context.drawImage(
    canvas,
    0,
    0
  );

  const link =
    document.createElement("a");

  link.download = "drawing.png";

  link.href =
    exportCanvas.toDataURL("image/png");

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};