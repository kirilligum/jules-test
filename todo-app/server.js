const express = require('express');
const low = require('lowdb');
const FileSync = require('lowdb/adapters/FileSync');
const cors = require('cors');
const { nanoid } = require('nanoid');

const adapter = new FileSync('db.json');
const db = low(adapter);

db.defaults({ todos: [] }).write();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

app.get('/api/todos', (req, res) => {
  const todos = db.get('todos').value();
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const todo = { id: nanoid(), text: req.body.text, completed: false };
  db.get('todos').push(todo).write();
  res.json(todo);
});

app.patch('/api/todos/:id', (req, res) => {
  const { completed } = req.body;
  const todo = db.get('todos').find({ id: req.params.id }).assign({ completed }).write();
  res.json(todo);
});

app.delete('/api/todos/:id', (req, res) => {
  db.get('todos').remove({ id: req.params.id }).write();
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
