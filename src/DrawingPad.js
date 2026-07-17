import React, { useEffect } from "react";
import { useDrawingPad } from "./DrawingPadContext";

export function DrawingPad() {
  const {
    canvasRef,
    prepareDrawingPad,
    startDrawing,
    finishDrawing,
    draw,
  } = useDrawingPad();

  useEffect(() => {
    prepareDrawingPad();
  }, [prepareDrawingPad]);

  return (
    <canvas
      onMouseDown={startDrawing}
      onMouseUp={finishDrawing}
      onMouseMove={draw}
      ref={canvasRef}
    />
  );
}