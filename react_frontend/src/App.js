import React, { useMemo, useState } from "react";
import "./App.css";

const PLAYER_X = "X";
const PLAYER_O = "O";

/**
 * Returns winner info (if any) for the provided squares.
 * @param {Array<null|"X"|"O">} squares
 * @returns {{winner: null|"X"|"O", line: number[]|null}}
 */
function calculateWinner(squares) {
  const lines = [
    // rows
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    // cols
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    // diagonals
    [0, 4, 8],
    [2, 4, 6],
  ];

  for (const line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line };
    }
  }

  return { winner: null, line: null };
}

/**
 * Returns true if board has no empty cells.
 * @param {Array<null|"X"|"O">} squares
 * @returns {boolean}
 */
function isBoardFull(squares) {
  return squares.every((cell) => cell !== null);
}

/**
 * Human-friendly status text.
 * @param {Object} params
 * @param {null|"X"|"O"} params.winner
 * @param {boolean} params.isDraw
 * @param {boolean} params.xIsNext
 * @returns {string}
 */
function getStatusText({ winner, isDraw, xIsNext }) {
  if (winner) return `Winner: ${winner}`;
  if (isDraw) return "Draw!";
  return `Next player: ${xIsNext ? PLAYER_X : PLAYER_O}`;
}

// PUBLIC_INTERFACE
function App() {
  /**
   * Note: requirement specifies a light modern theme; we keep the app light-only.
   */
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const { winner, line: winningLine } = useMemo(
    () => calculateWinner(squares),
    [squares]
  );

  const isDraw = !winner && isBoardFull(squares);

  const statusText = useMemo(
    () => getStatusText({ winner, isDraw, xIsNext }),
    [winner, isDraw, xIsNext]
  );

  const canPlay = !winner && !isDraw;

  const handleSquareClick = (index) => {
    if (!canPlay) return;
    if (squares[index] !== null) return;

    const next = squares.slice();
    next[index] = xIsNext ? PLAYER_X : PLAYER_O;
    setSquares(next);
    setXIsNext((prev) => !prev);
  };

  const handleReset = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  return (
    <div className="App">
      <main className="game" aria-label="Tic Tac Toe">
        <header className="gameHeader">
          <h1 className="gameTitle">Tic Tac Toe</h1>
          <p className="gameSubtitle">
            Two-player local game. Get three in a row to win.
          </p>
        </header>

        <section className="statusCard" aria-live="polite">
          <div className="statusRow">
            <span className="statusLabel">Status</span>
            <span className="statusValue" data-testid="status">
              {statusText}
            </span>
          </div>
        </section>

        <section className="boardCard" aria-label="Game board">
          <div className="board" role="grid" aria-label="3 by 3 board">
            {squares.map((value, idx) => {
              const isWinningCell = winningLine?.includes(idx) ?? false;
              const isDisabled = !canPlay || value !== null;

              return (
                <button
                  key={idx}
                  type="button"
                  className={[
                    "square",
                    value === PLAYER_X ? "isX" : "",
                    value === PLAYER_O ? "isO" : "",
                    isWinningCell ? "isWinning" : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                  onClick={() => handleSquareClick(idx)}
                  disabled={isDisabled}
                  role="gridcell"
                  aria-label={`Square ${idx + 1}${value ? `, ${value}` : ""}`}
                >
                  {value}
                </button>
              );
            })}
          </div>
        </section>

        <section className="controls" aria-label="Game controls">
          <button type="button" className="btnPrimary" onClick={handleReset}>
            New game
          </button>

          <div className="hint" role="note">
            Tip: Winning squares are highlighted.
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
