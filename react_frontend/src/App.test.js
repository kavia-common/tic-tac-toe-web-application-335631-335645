import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

function getSquares() {
  // The board renders 9 gridcell buttons.
  return screen.getAllByRole("gridcell");
}

test("shows initial status and alternates turns", async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByTestId("status")).toHaveTextContent("Next player: X");

  const squares = getSquares();
  await user.click(squares[0]);
  expect(squares[0]).toHaveTextContent("X");
  expect(screen.getByTestId("status")).toHaveTextContent("Next player: O");

  await user.click(squares[1]);
  expect(squares[1]).toHaveTextContent("O");
  expect(screen.getByTestId("status")).toHaveTextContent("Next player: X");
});

test("detects a win and highlights the winning line", async () => {
  const user = userEvent.setup();
  render(<App />);

  const squares = getSquares();

  // X wins across the top row: 0,1,2
  await user.click(squares[0]); // X
  await user.click(squares[3]); // O
  await user.click(squares[1]); // X
  await user.click(squares[4]); // O
  await user.click(squares[2]); // X -> win

  expect(screen.getByTestId("status")).toHaveTextContent("Winner: X");

  // Winning squares should have highlight class
  expect(squares[0].className).toMatch(/isWinning/);
  expect(squares[1].className).toMatch(/isWinning/);
  expect(squares[2].className).toMatch(/isWinning/);

  // Non-winning squares should not be highlighted
  expect(squares[3].className).not.toMatch(/isWinning/);
});

test("detects a draw", async () => {
  const user = userEvent.setup();
  render(<App />);

  const squares = getSquares();

  /**
   * Fill board with no winner:
   * X O X
   * X O O
   * O X X
   */
  const order = [0, 1, 2, 3, 4, 5, 7, 6, 8];
  for (const idx of order) {
    await user.click(squares[idx]);
  }

  expect(screen.getByTestId("status")).toHaveTextContent("Draw!");
});
