import { render, screen, fireEvent } from "@testing-library/react";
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

test("Applies HTML5 validation attributes to all BookingForm input fields", () => {
  render(<BookingForm availableTimes={mockTimes} dispatch={() => {}} />);

  const dateInput = screen.getByLabelText(/Choose date/i);
  expect(dateInput).toHaveAttribute("type", "date");
  expect(dateInput).toBeRequired();
  expect(dateInput).toHaveAttribute("min");

  const timeSelect = screen.getByLabelText(/Choose time/i);
  expect(timeSelect).toBeRequired();

  const guestsInput = screen.getByLabelText(/Number of guests/i);
  expect(guestsInput).toHaveAttribute("type", "number");
  expect(guestsInput).toBeRequired();
  expect(guestsInput).toHaveAttribute("min", "1");
  expect(guestsInput).toHaveAttribute("max", "10");

  const occasionSelect = screen.getByLabelText(/Occasion/i);
  expect(occasionSelect).toBeRequired();
});

test("Disables submit button and blocks submission when form fields are invalid", () => {
  const mockSubmit = jest.fn();
  render(
    <BookingForm
      availableTimes={mockTimes}
      dispatch={() => {}}
      submitForm={mockSubmit}
    />
  );

  const submitButton = screen.getByRole("button", {
    name: /Make Your reservation/i,
  });

  // Initial state has empty date, so button should be disabled
  expect(submitButton).toBeDisabled();

  // Even with a valid date, out-of-range guests (< 1) keeps button disabled
  const today = new Date().toISOString().split("T")[0];
  fireEvent.change(screen.getByLabelText(/Choose date/i), {
    target: { value: today },
  });
  fireEvent.change(screen.getByLabelText(/Number of guests/i), {
    target: { value: "0" },
  });

  expect(submitButton).toBeDisabled();
  fireEvent.click(submitButton);
  expect(mockSubmit).not.toHaveBeenCalled();
});

test("Enables submit button and calls submitForm when all form fields are valid", () => {
  const mockSubmit = jest.fn();
  render(
    <BookingForm
      availableTimes={mockTimes}
      dispatch={() => {}}
      submitForm={mockSubmit}
    />
  );

  const today = new Date().toISOString().split("T")[0];

  fireEvent.change(screen.getByLabelText(/Choose date/i), {
    target: { value: today },
  });
  fireEvent.change(screen.getByLabelText(/Choose time/i), {
    target: { value: "17:00" },
  });
  fireEvent.change(screen.getByLabelText(/Number of guests/i), {
    target: { value: "4" },
  });
  fireEvent.change(screen.getByLabelText(/Occasion/i), {
    target: { value: "Birthday" },
  });

  const submitButton = screen.getByRole("button", {
    name: /Make Your reservation/i,
  });

  expect(submitButton).toBeEnabled();
  fireEvent.click(submitButton);

  expect(mockSubmit).toHaveBeenCalledWith({
    date: today,
    time: "17:00",
    guests: "4",
    occasion: "Birthday",
  });
});