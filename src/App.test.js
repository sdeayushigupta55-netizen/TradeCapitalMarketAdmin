import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders dashboard welcome", () => {
  render(<App />);
  expect(screen.getByText(/Welcome/i)).toBeInTheDocument();
  expect(screen.getByText(/Ranjan Verma/i)).toBeInTheDocument();
});
