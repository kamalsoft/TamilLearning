"use client";

import { useEffect, useRef, useState } from "react";

// Freehand practice pad. Self-check only: no stroke or character recognition (see docs/REQUIREMENTS.md FR-1.4).
export function TracePad({ glyph }: { glyph: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const [showReference, setShowReference] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 6;
    ctx.strokeStyle = getComputedStyle(canvas).color;
  }, []);

  const pos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    drawing.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = pos(e);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  };

  const onUp = () => { drawing.current = false; };

  const clear = () => {
    const canvas = canvasRef.current;
    canvas?.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="stack">
      <div className="trace-stage">
        {showReference && <span className="trace-ref glyph" aria-hidden="true">{glyph}</span>}
        <canvas
          ref={canvasRef}
          width={320}
          height={320}
          className="trace-canvas"
          role="img"
          aria-label={`Practice pad for ${glyph}. Draw with a pointer or finger.`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
        />
      </div>
      <div className="row">
        <button type="button" className="btn" onClick={clear}>Clear</button>
        <label className="chip">
          <input type="checkbox" checked={showReference} onChange={(e) => setShowReference(e.target.checked)} /> Show reference
        </label>
      </div>
    </div>
  );
}
