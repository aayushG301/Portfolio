import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import s from './GameOfLifeDemo.module.css';

const GRID_SIZE = 30;

function createEmptyGrid(): boolean[][] {
  return Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(false));
}

function createSeededGrid(): boolean[][] {
  const grid = createEmptyGrid();
  // Glider + R-pentomino + lightweight oscillator seed
  const coords: [number, number][] = [
    [3, 4], [4, 5], [5, 3], [5, 4], [5, 5],
    [13, 14], [13, 15], [14, 13], [14, 14], [15, 14],
    [22, 8], [22, 9], [22, 10],
    [8, 22], [9, 22], [10, 22], [9, 21], [9, 23],
  ];
  for (const [r, c] of coords) {
    if (grid[r]?.[c] !== undefined) grid[r][c] = true;
  }
  return grid;
}

function createRandomGrid(): boolean[][] {
  return Array.from({ length: GRID_SIZE }, () =>
    Array.from({ length: GRID_SIZE }, () => Math.random() < 0.28),
  );
}

function computeNextGeneration(current: boolean[][]): boolean[][] {
  const next = createEmptyGrid();
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      let neighbours = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr === 0 && dc === 0) continue;
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < GRID_SIZE && nc >= 0 && nc < GRID_SIZE && current[nr][nc]) {
            neighbours++;
          }
        }
      }
      const alive = current[r][c];
      next[r][c] = alive ? neighbours === 2 || neighbours === 3 : neighbours === 3;
    }
  }
  return next;
}

export function GameOfLifeDemo() {
  const [grid, setGrid] = useState<boolean[][]>(() => createSeededGrid());
  const [running, setRunning] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [speedMs, setSpeedMs] = useState(140);
  const drawingRef = useRef(false);

  const liveCount = useMemo(
    () => grid.reduce((sum, row) => sum + row.filter(Boolean).length, 0),
    [grid],
  );

  const stepForward = useCallback(() => {
    setGrid((prev) => computeNextGeneration(prev));
    setGeneration((g) => g + 1);
  }, []);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(stepForward, speedMs);
    return () => window.clearInterval(id);
  }, [running, speedMs, stepForward]);

  useEffect(() => {
    const stopDrawing = () => {
      drawingRef.current = false;
    };
    window.addEventListener('pointerup', stopDrawing);
    return () => window.removeEventListener('pointerup', stopDrawing);
  }, []);

  const toggleCell = (r: number, c: number) => {
    setGrid((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? !cell : cell)) : row)),
    );
  };

  const activateCell = (r: number, c: number) => {
    setGrid((prev) =>
      prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? true : cell)) : row)),
    );
  };

  const handleRandomise = () => {
    setGrid(createRandomGrid());
    setGeneration(0);
  };

  const handleReset = () => {
    setRunning(false);
    setGrid(createEmptyGrid());
    setGeneration(0);
  };

  const handleSeed = () => {
    setRunning(false);
    setGrid(createSeededGrid());
    setGeneration(0);
  };

  return (
    <div className={s.wrap} aria-label="Interactive 30 by 30 Conway's Game of Life simulation">
      <div className={s.header}>
        <span className="t-meta">Live Simulation · 30 × 30 Grid</span>
        <div className={s.stats}>
          <span className={s.statItem}>
            Gen: <strong>{generation}</strong>
          </span>
          <span className={s.statItem}>
            Alive: <strong>{liveCount}</strong>
          </span>
        </div>
      </div>

      <div className={s.layout}>
        <div
          className={s.gridWrap}
          onPointerLeave={() => {
            drawingRef.current = false;
          }}
        >
          <div className={s.grid} role="grid" aria-label="Cellular automaton grid">
            {grid.map((row, r) =>
              row.map((alive, c) => (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  aria-label={`Row ${r + 1} Column ${c + 1}, ${alive ? 'alive' : 'dead'}`}
                  className={`${s.cell}${alive ? ` ${s.cellAlive}` : ''}`}
                  onPointerDown={() => {
                    drawingRef.current = true;
                    toggleCell(r, c);
                  }}
                  onPointerEnter={() => {
                    if (drawingRef.current) activateCell(r, c);
                  }}
                />
              )),
            )}
          </div>
        </div>

        <div className={s.controls}>
          <div className={s.btnRow}>
            <button
              type="button"
              className={`${s.ctrlBtn} ${s.ctrlBtnPrimary}`}
              onClick={() => setRunning((r) => !r)}
            >
              {running ? 'Pause' : 'Start'}
            </button>
            <button type="button" className={s.ctrlBtn} onClick={stepForward} disabled={running}>
              Step
            </button>
            <button type="button" className={s.ctrlBtn} onClick={handleRandomise}>
              Randomise
            </button>
            <button type="button" className={s.ctrlBtn} onClick={handleSeed}>
              Preset Seed
            </button>
            <button type="button" className={s.ctrlBtn} onClick={handleReset}>
              Reset
            </button>
          </div>

          <div className={s.speedBox}>
            <div className={s.speedHeader}>
              <label htmlFor="gol-speed">Tick Interval</label>
              <span>{speedMs} ms</span>
            </div>
            <input
              id="gol-speed"
              type="range"
              min={50}
              max={400}
              step={10}
              value={speedMs}
              onChange={(e) => setSpeedMs(Number(e.target.value))}
              className={s.slider}
            />
          </div>

          <p className={s.hint}>
            Click or drag across cells to toggle life, then press <strong>Start</strong> or{' '}
            <strong>Step</strong> to advance generations using Conway&apos;s neighbour rules.
          </p>
        </div>
      </div>
    </div>
  );
}
