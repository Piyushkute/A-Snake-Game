import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';
import { GRID_SIZE, INITIAL_SNAKE, INITIAL_DIRECTION, GAME_SPEED } from '../constants';

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gameLoopRef = useRef<number | null>(null);
  const lastMoveTimeRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood(INITIAL_SNAKE));
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction !== 'DOWN') setDirection('UP');
          break;
        case 'ArrowDown':
          if (direction !== 'UP') setDirection('DOWN');
          break;
        case 'ArrowLeft':
          if (direction !== 'RIGHT') setDirection('LEFT');
          break;
        case 'ArrowRight':
          if (direction !== 'LEFT') setDirection('RIGHT');
          break;
        case ' ':
          setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const moveSnake = useCallback(() => {
    if (isGameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE ||
        prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, generateFood]);

  useEffect(() => {
    const gameLoop = (time: number) => {
      if (time - lastMoveTimeRef.current > GAME_SPEED) {
        moveSnake();
        lastMoveTimeRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines (subtle)
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#6fc3df' : 'rgba(111, 195, 223, 0.6)';
      ctx.shadowBlur = index === 0 ? 15 : 5;
      ctx.shadowColor = '#6fc3df';
      ctx.fillRect(segment.x * cellSize + 1, segment.y * cellSize + 1, cellSize - 2, cellSize - 2);
      
      // Draw trail lines
      if (index > 0) {
        ctx.strokeStyle = 'rgba(111, 195, 223, 0.3)';
        ctx.lineWidth = 1;
        ctx.strokeRect(segment.x * cellSize, segment.y * cellSize, cellSize, cellSize);
      }
    });

    // Draw food (Data Disk)
    ctx.fillStyle = '#ff9d00';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#ff9d00';
    ctx.beginPath();
    ctx.arc(
      food.x * cellSize + cellSize / 2,
      food.y * cellSize + cellSize / 2,
      cellSize / 2.5,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-4 font-tron">
      <div className="flex justify-between w-full px-2 mb-2">
        <div className="text-tron-blue text-xl tracking-widest tron-text-glow">SCORE: {score}</div>
        <div className="text-tron-orange text-xl tracking-widest uppercase tron-text-glow">
          {isGameOver ? 'DEREZZED' : isPaused ? 'STANDBY' : 'GRID_ACTIVE'}
        </div>
      </div>

      <div className="relative tron-glow-blue bg-black/80 backdrop-blur-sm p-1">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="block"
        />
        
        <AnimatePresence>
          {(isGameOver || isPaused) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#02050a]/90 flex flex-col items-center justify-center backdrop-blur-md"
            >
              {isGameOver ? (
                <>
                  <h3 className="text-4xl font-bold text-tron-orange mb-8 tracking-[0.2em] tron-text-glow">DEREZZED</h3>
                  <button 
                    onClick={resetGame}
                    className="tron-button font-bold px-10 py-4"
                  >
                    RE-INITIALIZE
                  </button>
                </>
              ) : (
                <>
                  <h3 className="text-4xl font-bold text-tron-blue mb-8 tracking-[0.2em] tron-text-glow">STANDBY</h3>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="tron-button font-bold px-10 py-4"
                  >
                    RESUME_GRID
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6 md:hidden">
        <div />
        <button onClick={() => direction !== 'DOWN' && setDirection('UP')} className="tron-button p-4">↑</button>
        <div />
        <button onClick={() => direction !== 'RIGHT' && setDirection('LEFT')} className="tron-button p-4">←</button>
        <button onClick={() => direction !== 'UP' && setDirection('DOWN')} className="tron-button p-4">↓</button>
        <button onClick={() => direction !== 'LEFT' && setDirection('RIGHT')} className="tron-button p-4">→</button>
      </div>
    </div>
  );
};
