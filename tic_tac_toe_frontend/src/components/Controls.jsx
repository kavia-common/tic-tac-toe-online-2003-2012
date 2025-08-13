import React from "react";

/**
 * PUBLIC_INTERFACE
 * Controls
 * Renders control buttons for the game (reset).
 *
 * Props:
 * - onReset: () => void - Callback to reset the game.
 * - disabled?: boolean - Optional disabled flag for buttons (default false).
 */
export default function Controls({ onReset, disabled = false }) {
  return (
    <div className="controls">
      <button
        type="button"
        className="btn reset-btn"
        onClick={onReset}
        disabled={disabled}
        aria-label="Reset Game"
      >
        Reset Game
      </button>
    </div>
  );
}
