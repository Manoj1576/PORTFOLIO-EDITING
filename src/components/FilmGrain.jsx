import React, { useEffect, useRef } from 'react';

export default function FilmGrain({ enabled = true, opacity = 0.04 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener('resize', resize);

    const generateNoise = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) return;

      const imgData = ctx.createImageData(w, h);
      const buffer = new Uint32Array(imgData.data.buffer);
      const len = buffer.length;

      for (let i = 0; i < len; i++) {
        if (Math.random() < 0.1) {
          const val = Math.floor(Math.random() * 255);
          buffer[i] = (255 << 24) | (val << 16) | (val << 8) | val;
        }
      }

      ctx.putImageData(imgData, 0, 0);
    };

    let count = 0;
    const loop = () => {
      // Throttle noise redraw for optimal performance (every 3 frames)
      if (count % 3 === 0) {
        generateNoise();
      }
      count++;
      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 w-full h-full"
      style={{ opacity }}
    />
  );
}
