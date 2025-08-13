import React from "react";

/**
 * PUBLIC_INTERFACE
 * Square
 * A single square button on the Tic Tac Toe board.
 *
 * Props:
 * - index: number - Zero-based index of the square for accessibility labels.
 * - value: 'X' | 'O' | null - Current mark in the square.
 * - onClick: () => void - Callback when the square is clicked.
 * - highlight: boolean - Whether this square is part of the winning line.
 */
export default function Square({ index, value, onClick, highlight }) {
  const label = value
    ? `Square ${index + 1} ${value}`
    : `Square ${index + 1} empty`;

  return (
    <button
      type="button"
      className={[
        "square",
        value ? "filled" : "",
        value === "X" ? "is-x" : "",
        value === "O" ? "is-o" : "",
        highlight ? "highlight" : "",
      ]
        .join(" ")
        .trim()}
      onClick={onClick}
      aria-label={label}
      data-testid={`square-${index}`}
    >
      {value ? <span className="mark">{value}</span> : null}
    </button>
  );
}
