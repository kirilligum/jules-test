import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  jest.spyOn(window, 'fetch').mockResolvedValue({
    json: jest.fn().mockResolvedValue([]),
    ok: true,
  });
});

afterEach(() => {
  window.fetch.mockRestore();
});

test('renders todo app', async () => {
  render(<App />);
  const linkElement = await screen.findByText(/Todo App/i);
  expect(linkElement).toBeInTheDocument();
});

test('adds a new todo', async () => {
  const newTodo = { id: '1', text: 'Test todo', completed: false };

  window.fetch.mockImplementationOnce(() =>
    Promise.resolve({
      json: () => Promise.resolve([]),
    })
  );

  render(<App />);

  window.fetch.mockImplementationOnce(() =>
    Promise.resolve({
      json: () => Promise.resolve(newTodo),
    })
  );

  const inputElement = screen.getByPlaceholderText(/Add a new todo/i);
  const addButton = screen.getByText(/Add/i);

  fireEvent.change(inputElement, { target: { value: 'Test todo' } });
  fireEvent.click(addButton);

  await waitFor(() => {
    const todoElement = screen.getByText(/Test todo/i);
    expect(todoElement).toBeInTheDocument();
  });
});

test('toggles a todo', async () => {
  const initialTodos = [{ id: '1', text: 'Test todo', completed: false }];
  window.fetch.mockResolvedValueOnce({
    json: jest.fn().mockResolvedValue(initialTodos),
  });
  const updatedTodo = { id: '1', text: 'Test todo', completed: true };


  render(<App />);

  const todoElement = await screen.findByText(/Test todo/i);

  window.fetch.mockResolvedValueOnce({
    json: jest.fn().mockResolvedValue(updatedTodo),
  });

  fireEvent.click(todoElement);

  await waitFor(() => {
    expect(todoElement.parentElement).toHaveStyle('text-decoration: line-through');
  });
});

test('deletes a todo', async () => {
  const initialTodos = [{ id: '1', text: 'Test todo', completed: false }];
  window.fetch.mockResolvedValueOnce({
    json: jest.fn().mockResolvedValue(initialTodos),
  });

  render(<App />);

  const todoElement = await screen.findByText(/Test todo/i);
  expect(todoElement).toBeInTheDocument();

  window.fetch.mockResolvedValueOnce({
    ok: true,
  });

  const deleteButton = screen.getByText(/Delete/i);
  fireEvent.click(deleteButton);

  await waitFor(() => {
    expect(todoElement).not.toBeInTheDocument();
  });
});
