import { useState, useCallback, useEffect, useRef } from 'react';

// テトリミノの形状定義
const TETROMINOS = {
  I: {
    shape: [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    color: '#00f0f0',
  },
  O: {
    shape: [
      [1, 1],
      [1, 1],
    ],
    color: '#f0f000',
  },
  T: {
    shape: [
      [0, 1, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: '#a000f0',
  },
  S: {
    shape: [
      [0, 1, 1],
      [1, 1, 0],
      [0, 0, 0],
    ],
    color: '#00f000',
  },
  Z: {
    shape: [
      [1, 1, 0],
      [0, 1, 1],
      [0, 0, 0],
    ],
    color: '#f00000',
  },
  J: {
    shape: [
      [1, 0, 0],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: '#0000f0',
  },
  L: {
    shape: [
      [0, 0, 1],
      [1, 1, 1],
      [0, 0, 0],
    ],
    color: '#f0a000',
  },
};

type TetrominoType = keyof typeof TETROMINOS;

const BOARD_WIDTH = 10;
const BOARD_HEIGHT = 20;

type Cell = { filled: boolean; color: string } | null;
type Board = Cell[][];

interface Piece {
  type: TetrominoType;
  shape: number[][];
  color: string;
  x: number;
  y: number;
}

const createEmptyBoard = (): Board => {
  return Array.from({ length: BOARD_HEIGHT }, () =>
    Array.from({ length: BOARD_WIDTH }, () => null)
  );
};

const getRandomTetromino = (): TetrominoType => {
  const types: TetrominoType[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];
  return types[Math.floor(Math.random() * types.length)];
};

const createPiece = (type: TetrominoType): Piece => {
  const tetromino = TETROMINOS[type];
  return {
    type,
    shape: tetromino.shape.map(row => [...row]),
    color: tetromino.color,
    x: Math.floor((BOARD_WIDTH - tetromino.shape[0].length) / 2),
    y: 0,
  };
};

const rotate = (shape: number[][]): number[][] => {
  const rows = shape.length;
  const cols = shape[0].length;
  const rotated: number[][] = Array.from({ length: cols }, () =>
    Array(rows).fill(0)
  );
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      rotated[x][rows - 1 - y] = shape[y][x];
    }
  }
  return rotated;
};

export const useTetris = () => {
  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [currentPiece, setCurrentPiece] = useState<Piece | null>(null);
  const [nextPiece, setNextPiece] = useState<TetrominoType>(getRandomTetromino);
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [level, setLevel] = useState(1);
  const [gameOver, setGameOver] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const gameLoopRef = useRef<number | null>(null);

  const checkCollision = useCallback(
    (piece: Piece, boardToCheck: Board, offsetX = 0, offsetY = 0): boolean => {
      for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
          if (piece.shape[y][x]) {
            const newX = piece.x + x + offsetX;
            const newY = piece.y + y + offsetY;
            if (
              newX < 0 ||
              newX >= BOARD_WIDTH ||
              newY >= BOARD_HEIGHT ||
              (newY >= 0 && boardToCheck[newY][newX])
            ) {
              return true;
            }
          }
        }
      }
      return false;
    },
    []
  );

  const mergePieceToBoard = useCallback(
    (piece: Piece, boardToMerge: Board): Board => {
      const newBoard = boardToMerge.map(row => [...row]);
      for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
          if (piece.shape[y][x]) {
            const boardY = piece.y + y;
            const boardX = piece.x + x;
            if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
              newBoard[boardY][boardX] = { filled: true, color: piece.color };
            }
          }
        }
      }
      return newBoard;
    },
    []
  );

  const clearLines = useCallback((boardToClear: Board): { newBoard: Board; linesCleared: number } => {
    let linesCleared = 0;
    const newBoard = boardToClear.filter(row => {
      const isFull = row.every(cell => cell !== null);
      if (isFull) linesCleared++;
      return !isFull;
    });

    while (newBoard.length < BOARD_HEIGHT) {
      newBoard.unshift(Array.from({ length: BOARD_WIDTH }, () => null));
    }

    return { newBoard, linesCleared };
  }, []);

  const spawnNewPiece = useCallback(() => {
    const newPiece = createPiece(nextPiece);
    setNextPiece(getRandomTetromino());

    if (checkCollision(newPiece, board)) {
      setGameOver(true);
      setIsPlaying(false);
      return null;
    }

    return newPiece;
  }, [nextPiece, board, checkCollision]);

  const lockPiece = useCallback(() => {
    if (!currentPiece) return;

    let newBoard = mergePieceToBoard(currentPiece, board);
    const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard);

    setBoard(clearedBoard);

    if (linesCleared > 0) {
      const points = [0, 100, 300, 500, 800][linesCleared] * level;
      setScore(prev => prev + points);
      setLines(prev => {
        const newLines = prev + linesCleared;
        const newLevel = Math.floor(newLines / 10) + 1;
        if (newLevel > level) {
          setLevel(newLevel);
        }
        return newLines;
      });
    }

    const newPiece = spawnNewPiece();
    setCurrentPiece(newPiece);
  }, [currentPiece, board, mergePieceToBoard, clearLines, level, spawnNewPiece]);

  const moveDown = useCallback(() => {
    if (!currentPiece || gameOver || isPaused) return;

    if (!checkCollision(currentPiece, board, 0, 1)) {
      setCurrentPiece(prev => prev ? { ...prev, y: prev.y + 1 } : null);
    } else {
      lockPiece();
    }
  }, [currentPiece, board, checkCollision, lockPiece, gameOver, isPaused]);

  const moveLeft = useCallback(() => {
    if (!currentPiece || gameOver || isPaused) return;
    if (!checkCollision(currentPiece, board, -1, 0)) {
      setCurrentPiece(prev => prev ? { ...prev, x: prev.x - 1 } : null);
    }
  }, [currentPiece, board, checkCollision, gameOver, isPaused]);

  const moveRight = useCallback(() => {
    if (!currentPiece || gameOver || isPaused) return;
    if (!checkCollision(currentPiece, board, 1, 0)) {
      setCurrentPiece(prev => prev ? { ...prev, x: prev.x + 1 } : null);
    }
  }, [currentPiece, board, checkCollision, gameOver, isPaused]);

  const rotatePiece = useCallback(() => {
    if (!currentPiece || gameOver || isPaused) return;
    const rotatedShape = rotate(currentPiece.shape);
    const rotatedPiece = { ...currentPiece, shape: rotatedShape };

    // Wall kick - 壁に当たった場合は少しずらす
    const kicks = [0, -1, 1, -2, 2];
    for (const kick of kicks) {
      const kickedPiece = { ...rotatedPiece, x: rotatedPiece.x + kick };
      if (!checkCollision(kickedPiece, board)) {
        setCurrentPiece(kickedPiece);
        return;
      }
    }
  }, [currentPiece, board, checkCollision, gameOver, isPaused]);

  const hardDrop = useCallback(() => {
    if (!currentPiece || gameOver || isPaused) return;
    let dropDistance = 0;
    while (!checkCollision(currentPiece, board, 0, dropDistance + 1)) {
      dropDistance++;
    }
    setCurrentPiece(prev => prev ? { ...prev, y: prev.y + dropDistance } : null);
    setScore(prev => prev + dropDistance * 2);
    setTimeout(lockPiece, 0);
  }, [currentPiece, board, checkCollision, lockPiece, gameOver, isPaused]);

  const startGame = useCallback(() => {
    setBoard(createEmptyBoard());
    setScore(0);
    setLines(0);
    setLevel(1);
    setGameOver(false);
    setIsPlaying(true);
    setIsPaused(false);
    const firstType = getRandomTetromino();
    setNextPiece(getRandomTetromino());
    setCurrentPiece(createPiece(firstType));
  }, []);

  const togglePause = useCallback(() => {
    if (!isPlaying || gameOver) return;
    setIsPaused(prev => !prev);
  }, [isPlaying, gameOver]);

  // ゲームループ
  useEffect(() => {
    if (!isPlaying || gameOver || isPaused) {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
        gameLoopRef.current = null;
      }
      return;
    }

    const speed = Math.max(100, 1000 - (level - 1) * 100);
    gameLoopRef.current = window.setInterval(moveDown, speed);

    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [isPlaying, gameOver, isPaused, level, moveDown]);

  // キーボード操作
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPlaying) return;

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          moveLeft();
          break;
        case 'ArrowRight':
          e.preventDefault();
          moveRight();
          break;
        case 'ArrowDown':
          e.preventDefault();
          moveDown();
          break;
        case 'ArrowUp':
          e.preventDefault();
          rotatePiece();
          break;
        case ' ':
          e.preventDefault();
          hardDrop();
          break;
        case 'p':
        case 'P':
          e.preventDefault();
          togglePause();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPlaying, moveLeft, moveRight, moveDown, rotatePiece, hardDrop, togglePause]);

  // 表示用ボードを生成
  const displayBoard = (): Board => {
    if (!currentPiece) return board;

    const newBoard = board.map(row => [...row]);
    for (let y = 0; y < currentPiece.shape.length; y++) {
      for (let x = 0; x < currentPiece.shape[y].length; x++) {
        if (currentPiece.shape[y][x]) {
          const boardY = currentPiece.y + y;
          const boardX = currentPiece.x + x;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            newBoard[boardY][boardX] = { filled: true, color: currentPiece.color };
          }
        }
      }
    }
    return newBoard;
  };

  const getNextPieceShape = () => TETROMINOS[nextPiece];

  return {
    board: displayBoard(),
    score,
    lines,
    level,
    gameOver,
    isPlaying,
    isPaused,
    nextPiece: getNextPieceShape(),
    startGame,
    togglePause,
    moveLeft,
    moveRight,
    moveDown,
    rotatePiece,
    hardDrop,
  };
};
