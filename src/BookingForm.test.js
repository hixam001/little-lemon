import { render, screen } from '@testing-library/react';
import BookingForm from './components/BookingForm'
import {initializeTimes,updateTimes} from './components/Main'


jest.mock("react-router-dom", () => ({
  Routes: ({ children }) => <div>{children}</div>,
  Route: () => null,
  Link: ({ children }) => <a>{children}</a>,
}), { virtual: true });

test("Renders the BookingForm label text", () => {
  render(<BookingForm availableTimes={[]} dispatch={() => {}} />);
  const labelElement = screen.getByText("Choose date");
  expect(labelElement).toBeInTheDocument();
});

test("initializeTimes returns the expected initial available times", () => {
  const expectedTimes = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  const result = initializeTimes();
  expect(result).toEqual(expectedTimes);
});

test("updateTimes returns the same state value provided", () => {
  const initialState = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];
  const action = { type: "UPDATE_TIME", payload: "2026-11-29" };
  const result = updateTimes(initialState, action);
  expect(result).toEqual(initialState);
});