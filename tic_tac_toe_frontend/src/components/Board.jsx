import React from "react";
import Square from "./Square";

/**
 * PUBLIC_INTERFACE
 * Board
 * Renders the 3x3 Tic Tac Toe grid.
 *
 * Props:
 * - squares: Array<'X' | 'O' | null> - The 9-square board state.
 * - onSquareClick: (index: number) => void - Click handler per square.
 * - winningLine: number[] | null - Indices of the winning line to highlight.
 */
export default function Board({ squares, onSquareClick, winningLine }) {
  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe board">
      {squares.map((val, idx) => {
        const isWinning = Array.isArray(winningLine)
          ? winningLine.includes(idx)
          : false;
        return (
          <div className="cell" role="gridcell" key={idx}>
            <Square
              index={idx}
              value={val}
              onClick={() => onSquareClick(idx)}
              highlight={isWinning}
            />
          </div>
        );
      })}
    </div>
  );
}
