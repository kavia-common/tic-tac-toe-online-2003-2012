import React from "react";

/**
 * PUBLIC_INTERFACE
 * GameStatus
 * Displays the game title and current status message.
 *
 * Props:
 * - title?: string - Optional title (defaults to "Tic Tac Toe")
 * - message: string - Current status message (turn, win, or draw)
 */
export default function GameStatus({ title = "Tic Tac Toe", message }) {
  return (
    <div className="game-header">
      <h1 className="title" aria-label="Tic Tac Toe heading">
        {title}
      </h1>
      <p className="status" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
