import { render, screen } from "@testing-library/react";
import App from "./App";

jest.mock(
  "react-router-dom",
  () => ({
    BrowserRouter: ({ children }) => <div>{children}</div>,
    Routes: ({ children }) => <div>{children}</div>,
    Route: () => null,
    Link: ({ children, to }) => <a href={to}>{children}</a>,
    useNavigate: () => jest.fn(),
  }),
  { virtual: true }
);

test("renders Little Lemon navigation", () => {
  render(<App />);
  const navHeading = screen.getByText(/Doormat Navigation/i);
  expect(navHeading).toBeInTheDocument();
});