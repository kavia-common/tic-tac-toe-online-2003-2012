import { render, screen, fireEvent } from "@testing-library/react";
import App from "./App";

test("renders Tic Tac Toe heading and reset button", () => {
  render(<App />);
  const heading = screen.getByRole("heading", { name: /tic tac toe/i });
  expect(heading).toBeInTheDocument();

  const resetButton = screen.getByRole("button", { name: /reset game/i });
  expect(resetButton).toBeInTheDocument();
});

test("allows placing X then O on subsequent clicks", () => {
  render(<App />);

  // Get all 9 squares by their accessible labels
  const squares = screen.getAllByLabelText(/square \d+/i);
  expect(squares.length).toBe(9);

  // First click → X
  fireEvent.click(squares[0]);
  expect(squares[0]).toHaveTextContent("X");

  // Second click → O
  fireEvent.click(squares[1]);
  expect(squares[1]).toHaveTextContent("O");
});

test("reset button clears the board", () => {
  render(<App />);

  const squares = screen.getAllByLabelText(/square \d+/i);
  fireEvent.click(squares[0]); // Place X

  const resetButton = screen.getByRole("button", { name: /reset game/i });
  fireEvent.click(resetButton);

  // All squares should be empty text content after reset
  const squaresAfterReset = screen.getAllByLabelText(/square \d+/i);
  squaresAfterReset.forEach((sq) => expect(sq).toHaveTextContent(""));
});
