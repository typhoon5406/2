import { useTetris } from '../hooks/useTetris';
import './Tetris.css';

export const Tetris = () => {
  const {
    board,
    score,
    lines,
    level,
    gameOver,
    isPlaying,
    isPaused,
    nextPiece,
    startGame,
    togglePause,
    moveLeft,
    moveRight,
    moveDown,
    rotatePiece,
    hardDrop,
  } = useTetris();

  return (
    <div className="tetris-container">
      <div className="tetris-game">
        <div className="game-info left-panel">
          <div className="info-box">
            <h3>SCORE</h3>
            <p>{score}</p>
          </div>
          <div className="info-box">
            <h3>LINES</h3>
            <p>{lines}</p>
          </div>
          <div className="info-box">
            <h3>LEVEL</h3>
            <p>{level}</p>
          </div>
        </div>

        <div className="game-board-wrapper">
          <div className="game-board">
            {board.map((row, y) => (
              <div key={y} className="board-row">
                {row.map((cell, x) => (
                  <div
                    key={x}
                    className={`cell ${cell ? 'filled' : ''}`}
                    style={cell ? { backgroundColor: cell.color } : {}}
                  />
                ))}
              </div>
            ))}
          </div>

          {!isPlaying && !gameOver && (
            <div className="overlay">
              <h2>TETRIS</h2>
              <button onClick={startGame} className="start-button">
                START GAME
              </button>
              <div className="controls-info">
                <p>Arrow Keys: Move & Rotate</p>
                <p>Space: Hard Drop</p>
                <p>P: Pause</p>
              </div>
            </div>
          )}

          {gameOver && (
            <div className="overlay game-over">
              <h2>GAME OVER</h2>
              <p>Score: {score}</p>
              <button onClick={startGame} className="start-button">
                PLAY AGAIN
              </button>
            </div>
          )}

          {isPaused && (
            <div className="overlay paused">
              <h2>PAUSED</h2>
              <button onClick={togglePause} className="start-button">
                RESUME
              </button>
            </div>
          )}
        </div>

        <div className="game-info right-panel">
          <div className="info-box next-piece">
            <h3>NEXT</h3>
            <div className="next-piece-display">
              {nextPiece.shape.map((row, y) => (
                <div key={y} className="next-row">
                  {row.map((cell, x) => (
                    <div
                      key={x}
                      className={`next-cell ${cell ? 'filled' : ''}`}
                      style={cell ? { backgroundColor: nextPiece.color } : {}}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="info-box controls">
            <h3>CONTROLS</h3>
            <div className="control-buttons">
              <button onClick={rotatePiece} className="control-btn">↻</button>
              <div className="horizontal-controls">
                <button onClick={moveLeft} className="control-btn">←</button>
                <button onClick={moveDown} className="control-btn">↓</button>
                <button onClick={moveRight} className="control-btn">→</button>
              </div>
              <button onClick={hardDrop} className="control-btn drop-btn">DROP</button>
              {isPlaying && (
                <button onClick={togglePause} className="control-btn pause-btn">
                  {isPaused ? 'RESUME' : 'PAUSE'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
