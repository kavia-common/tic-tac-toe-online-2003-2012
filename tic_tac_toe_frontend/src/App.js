import React, { useMemo, useState } from "react";
import "./App.css";
import Board from "./components/Board";
import GameStatus from "./components/GameStatus";
import Controls from "./components/Controls";
import { calculateWinner, getNextPlayer } from "./utils/game";

/**
 * PUBLIC_INTERFACE
 * App
 * Root component for the Tic Tac Toe game. Manages board state, turn logic,
 * win/draw detection, and reset behavior. Renders a centered, responsive UI.
 */
export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const { winner, line } = useMemo(() => calculateWinner(squares), [squares]);

  const isDraw = useMemo(() => {
    return !winner && squares.every((s) => s !== null);
  }, [winner, squares]);

  const statusMessage = useMemo(() => {
    if (winner) return `Player ${winner} wins! 🎉`;
    if (isDraw) return "It's a draw. 🤝";
    return `Player ${getNextPlayer(xIsNext)}'s turn`;
  }, [winner, isDraw, xIsNext]);

  function handleSquareClick(index) {
    // Ignore if game is over or square is filled
    if (winner || squares[index] !== null) return;

    setSquares((prev) => {
      const next = prev.slice();
      next[index] = xIsNext ? "X" : "O";
      return next;
    });
    setXIsNext((prev) => !prev);
  }

  // PUBLIC_INTERFACE
  /**
   * resetGame
   * Resets the game to its initial state.
   */
  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  return (
    <div className="app">
      <main className="game">
        <GameStatus message={statusMessage} />
        <Board
          squares={squares}
          onSquareClick={handleSquareClick}
          winningLine={line}
        />
        <Controls onReset={resetGame} />
      </main>
      <footer className="footer" aria-hidden="true">
        Built with React · Minimal UI
      </footer>
    </div>
  );
}
