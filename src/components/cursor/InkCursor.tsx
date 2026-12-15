'use client';

import { useEffect, useRef } from 'react';
import { InkCursorRenderer } from './inkCursorRenderer';

export function InkCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new InkCursorRenderer(canvas);
    return () => renderer.dispose();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="ink-cursor-canvas"
      aria-hidden="true"
    />
  );
}
