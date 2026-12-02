"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

const COLS = 28;
const ROWS = 16;
const HISCORE_KEY = "term-snake-hiscore";

type Pos = { x: number; y: number };
type Dir = "up" | "down" | "left" | "right";

interface GameState {
  snake: Pos[];
  food: Pos;
  score: number;
  hiscore: number;
  dead: boolean;
  paused: boolean;
}

interface SnakeProps {
  onExit: (score: number, hiscore: number) => void;
}

const INITIAL_SNAKE: Pos[] = [
  { x: 8, y: 8 },
  { x: 7, y: 8 },
  { x: 6, y: 8 },
];

function randomFood(occupied: Pos[]): Pos {
  let p: Pos;
  do {
    p = { x: Math.floor(Math.random() * COLS), y: Math.floor(Math.random() * ROWS) };
  } while (occupied.some((s) => s.x === p.x && s.y === p.y));
  return p;
}

function readStoredHiScore(): number {
  if (typeof window === "undefined") return 0;
  try {
    return Number(localStorage.getItem(HISCORE_KEY) || 0);
  } catch {
    return 0;
  }
}

export function SnakeGame({ onExit }: SnakeProps) {
  const [game, setGame] = useState<GameState>(() => ({
    snake: INITIAL_SNAKE,
    food: { x: 18, y: 8 },
    score: 0,
    hiscore: readStoredHiScore(),
    dead: false,
    paused: false,
  }));

  const dirRef = useRef<Dir>("right");
  const nextDirRef = useRef<Dir>("right");
  const scoreRef = useRef(0);
  const hiscoreRef = useRef(game.hiscore);

  const exit = useCallback(() => {
    const finalHi = Math.max(hiscoreRef.current, scoreRef.current);
    try {
      localStorage.setItem(HISCORE_KEY, String(finalHi));
    } catch {}
    onExit(scoreRef.current, finalHi);
  }, [onExit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const map: Record<string, Dir> = {
        arrowup: "up",
        w: "up",
        arrowdown: "down",
        s: "down",
        arrowleft: "left",
        a: "left",
        arrowright: "right",
        d: "right",
      };
      if (map[k]) {
        e.preventDefault();
        const nd = map[k];
        const opposite: Record<Dir, Dir> = {
          up: "down",
          down: "up",
          left: "right",
          right: "left",
        };
        if (nd !== opposite[dirRef.current]) nextDirRef.current = nd;
      } else if (k === "p") {
        setGame((prev) => ({ ...prev, paused: !prev.paused }));
      } else if (k === "q" || k === "escape") {
        e.preventDefault();
        exit();
      } else if (k === "enter") {
        setGame((prev) => {
          if (!prev.dead) return prev;
          dirRef.current = "right";
          nextDirRef.current = "right";
          scoreRef.current = 0;
          return {
            snake: INITIAL_SNAKE,
            food: randomFood(INITIAL_SNAKE),
            score: 0,
            hiscore: Math.max(prev.hiscore, prev.score),
            dead: false,
            paused: false,
          };
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exit]);

  useEffect(() => {
    const tick = () => {
      setGame((prev) => {
        if (prev.dead || prev.paused) return prev;
        dirRef.current = nextDirRef.current;
        const head = prev.snake[0];
        const delta: Record<Dir, Pos> = {
          up: { x: 0, y: -1 },
          down: { x: 0, y: 1 },
          left: { x: -1, y: 0 },
          right: { x: 1, y: 0 },
        };
        const nh = {
          x: head.x + delta[dirRef.current].x,
          y: head.y + delta[dirRef.current].y,
        };
        if (
          nh.x < 0 ||
          nh.x >= COLS ||
          nh.y < 0 ||
          nh.y >= ROWS ||
          prev.snake.some((s) => s.x === nh.x && s.y === nh.y)
        ) {
          const nextHi = Math.max(prev.hiscore, prev.score);
          hiscoreRef.current = nextHi;
          try {
            localStorage.setItem(HISCORE_KEY, String(nextHi));
          } catch {}
          return { ...prev, dead: true, hiscore: nextHi };
        }
        const nextSnake = [nh, ...prev.snake];
        if (nh.x === prev.food.x && nh.y === prev.food.y) {
          const nextScore = prev.score + 10;
          scoreRef.current = nextScore;
          const nextHi = Math.max(prev.hiscore, nextScore);
          hiscoreRef.current = nextHi;
          return {
            ...prev,
            snake: nextSnake,
            food: randomFood(nextSnake),
            score: nextScore,
            hiscore: nextHi,
          };
        }
        nextSnake.pop();
        return { ...prev, snake: nextSnake };
      });
    };
    const id = setInterval(tick, Math.max(60, 130 - Math.floor(game.score / 50) * 10));
    return () => clearInterval(id);
  }, [game.score]);

  const rows: React.ReactNode[] = [];
  for (let y = 0; y < ROWS; y++) {
    const cells: React.ReactNode[] = [];
    for (let x = 0; x < COLS; x++) {
      const isHead = game.snake[0].x === x && game.snake[0].y === y;
      const isBody = !isHead && game.snake.some((s) => s.x === x && s.y === y);
      const isFood = game.food.x === x && game.food.y === y;
      if (isHead) cells.push(<span key={x} className="t-acc">█</span>);
      else if (isBody) cells.push(<span key={x} className="t-ok">▓</span>);
      else if (isFood) cells.push(<span key={x} className="t-err">●</span>);
      else cells.push(<span key={x} className="t-dim" style={{ opacity: 0.25 }}>·</span>);
    }
    rows.push(<div key={y}>{cells}</div>);
  }

  return (
    <div className="flex flex-col items-center justify-center h-full select-none">
      <div className="t-dim mb-2 text-xs">
        score <span className="t-warn">{game.score}</span>
        {"  ·  "}hi <span className="t-warn">{Math.max(game.hiscore, game.score)}</span>
        {"  ·  "}wasd/arrows move · p pause · q quit
      </div>
      <pre className="leading-[1.05] text-base border px-2 py-1" style={{ borderColor: "var(--t-dim)" }}>
        {rows}
      </pre>
      {game.dead && (
        <div className="mt-3 text-center">
          <div className="t-err font-bold">GAME OVER</div>
          <div className="t-dim text-xs mt-1">enter to restart · q to quit</div>
        </div>
      )}
      {game.paused && !game.dead && <div className="t-warn mt-3">PAUSED</div>}
    </div>
  );
}
