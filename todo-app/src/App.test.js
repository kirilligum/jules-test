import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('renders todo app', () => {
  render(<App />);
  const linkElement = screen.getByText(/Todo App/i);
  expect(linkElement).toBeInTheDocument();
});

test('adds a new todo', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/Add a new todo/i);
  const addButton = screen.getByText(/Add/i);

  fireEvent.change(inputElement, { target: { value: 'Test todo' } });
  fireEvent.click(addButton);

  const todoElement = screen.getByText(/Test todo/i);
  expect(todoElement).toBeInTheDocument();
});

test('toggles a todo', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/Add a new todo/i);
  const addButton = screen.getByText(/Add/i);

  fireEvent.change(inputElement, { target: { value: 'Test todo' } });
  fireEvent.click(addButton);

  const todoElement = screen.getByText(/Test todo/i);
  fireEvent.click(todoElement);

  expect(todoElement.parentElement).toHaveStyle('text-decoration: line-through');
});

test('deletes a todo', () => {
  render(<App />);
  const inputElement = screen.getByPlaceholderText(/Add a new todo/i);
  const addButton = screen.getByText(/Add/i);

  fireEvent.change(inputElement, { target: { value: 'Test todo' } });
  fireEvent.click(addButton);

  const todoElement = screen.getByText(/Test todo/i);
  expect(todoElement).toBeInTheDocument();

  const deleteButton = screen.getByText(/Delete/i);
  fireEvent.click(deleteButton);

  expect(todoElement).not.toBeInTheDocument();
});
