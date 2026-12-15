import { useEffect, useRef } from 'react';

interface ConvergingNetworkProps {
  reducedMotion?: boolean;
}

interface NodePoint {
  baseX: number;
  baseY: number;
  side: 'left' | 'right';
  accent: boolean;
  phase: number;
}

const NODES: NodePoint[] = [
  { baseX: 0.1, baseY: 0.18, side: 'left', accent: false, phase: 0.0 },
  { baseX: 0.08, baseY: 0.5, side: 'left', accent: true, phase: 1.2 },
  { baseX: 0.1, baseY: 0.82, side: 'left', accent: false, phase: 2.4 },
  { baseX: 0.9, baseY: 0.18, side: 'right', accent: false, phase: 0.8 },
  { baseX: 0.92, baseY: 0.5, side: 'right', accent: true, phase: 2.0 },
  { baseX: 0.9, baseY: 0.82, side: 'right', accent: false, phase: 3.1 },
];

/**
 * Interactive converging network canvas for the Contact section.
 * Paths and signal pulses converge toward the central connection hub
 * and respond smoothly to pointer movement.
 */
export function ConvergingNetwork({ reducedMotion = false }: ConvergingNetworkProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5, active: false };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      pointer.targetY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.targetX = 0.5;
      pointer.targetY = 0.5;
      pointer.active = false;
    };

    canvas.addEventListener('pointermove', onPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onPointerLeave);

    const draw = (now: number) => {
      const t = now * 0.001;
      const w = canvas.clientWidth || 320;
      const h = canvas.clientHeight || 260;

      ctx.clearRect(0, 0, w, h);

      if (!reducedMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.08;
        pointer.y += (pointer.targetY - pointer.y) * 0.08;
      }

      const cx = w * (0.5 + (pointer.x - 0.5) * 0.14);
      const cy = h * (0.5 + (pointer.y - 0.5) * 0.14);

      // Draw subtle background grid dots
      ctx.fillStyle = 'rgba(164, 169, 178, 0.12)';
      const step = 28;
      for (let gx = step; gx < w; gx += step) {
        for (let gy = step; gy < h; gy += step) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Draw converging paths + travelling pulses
      NODES.forEach((node) => {
        const floatY = reducedMotion ? 0 : Math.sin(t * 1.1 + node.phase) * 5;
        const nx = node.baseX * w;
        const ny = node.baseY * h + floatY;
        const cp1x = node.side === 'left' ? nx + w * 0.22 : nx - w * 0.22;
        const cp2x = node.side === 'left' ? cx - w * 0.15 : cx + w * 0.15;

        ctx.beginPath();
        ctx.moveTo(nx, ny);
        ctx.bezierCurveTo(cp1x, ny, cp2x, cy, cx, cy);
        ctx.strokeStyle = node.accent ? 'rgba(54, 91, 255, 0.85)' : 'rgba(164, 169, 178, 0.26)';
        ctx.lineWidth = node.accent ? 1.8 : 1.2;
        ctx.stroke();

        // Travelling pulse along Bezier
        if (!reducedMotion) {
          const u = ((t * 0.35 + node.phase * 0.18) % 1 + 1) % 1;
          const inv = 1 - u;
          const px =
            inv * inv * inv * nx +
            3 * inv * inv * u * cp1x +
            3 * inv * u * u * cp2x +
            u * u * u * cx;
          const py =
            inv * inv * inv * ny +
            3 * inv * inv * u * ny +
            3 * inv * u * u * cy +
            u * u * u * cy;

          ctx.beginPath();
          ctx.arc(px, py, node.accent ? 3 : 2.2, 0, Math.PI * 2);
          ctx.fillStyle = node.accent ? '#D6EF54' : '#365BFF';
          ctx.fill();
        }

        // Outer node
        ctx.beginPath();
        ctx.arc(nx, ny, node.accent ? 4.5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = node.accent ? '#365BFF' : '#A4A9B2';
        ctx.fill();
      });

      // Central hub rings
      const pulseRadius = reducedMotion ? 18 : 18 + Math.sin(t * 2.2) * 3;
      ctx.beginPath();
      ctx.arc(cx, cy, pulseRadius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(54, 91, 255, 0.38)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fillStyle = '#20242C';
      ctx.fill();
      ctx.strokeStyle = '#365BFF';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = '#D6EF54';
      ctx.fill();

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    if (reducedMotion) {
      draw(0);
    } else {
      rafId = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: 260, display: 'block', cursor: 'crosshair' }}
      aria-label="Interactive converging system network"
    />
  );
}
