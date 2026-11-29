import { render, screen } from "@testing-library/react";
import BookingForm from "./components/BookingForm";
import { initializeTimes, updateTimes } from "./components/Main";

jest.mock(
  "react-router-dom",
  () => ({
    Routes: ({ children }) => <div>{children}</div>,
    Route: () => null,
    Link: ({ children, to }) => <a href={to}>{children}</a>,
    useNavigate: () => jest.fn(),
  }),
  { virtual: true }
);

const mockTimes = ["17:00", "17:30", "19:00", "21:00"];

beforeEach(() => {
  window.fetchAPI = jest.fn(() => mockTimes);
});

test("Renders the BookingForm label text", () => {
  render(<BookingForm availableTimes={[]} dispatch={() => {}} />);
  const labelElement = screen.getByText("Choose date");
  expect(labelElement).toBeInTheDocument();
});

test("initializeTimes returns a non-empty array of available times from fetchAPI", () => {
  const result = initializeTimes();
  expect(window.fetchAPI).toHaveBeenCalled();
  expect(Array.isArray(result)).toBe(true);
  expect(result.length).toBeGreaterThan(0);
  expect(result).toEqual(mockTimes);
});

test("updateTimes returns updated times for a pre-selected date", () => {
  const initialState = ["17:00", "18:00"];
  const action = { type: "UPDATE_TIME", payload: "2026-11-29" };
  const result = updateTimes(initialState, action);

  expect(window.fetchAPI).toHaveBeenCalledWith(new Date("2026-11-29"));
  expect(result).toEqual(mockTimes);
});