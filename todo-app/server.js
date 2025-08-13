const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const cors = require('cors');
const { nanoid } = require('nanoid');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

let db;

(async () => {
    db = await open({
        filename: path.resolve(__dirname, 'database.db'),
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS todos (
            id TEXT PRIMARY KEY,
            text TEXT NOT NULL,
            completed BOOLEAN NOT NULL CHECK (completed IN (0, 1))
        )
    `);
})();

app.get('/api/todos', async (req, res) => {
    const todos = await db.all('SELECT * FROM todos');
    res.json(todos.map(todo => ({...todo, completed: !!todo.completed})));
});

app.post('/api/todos', async (req, res) => {
    const { text } = req.body;
    if (!text) {
        return res.status(400).json({ error: 'Text is required' });
    }
    const todo = { id: nanoid(), text, completed: false };
    await db.run('INSERT INTO todos (id, text, completed) VALUES (?, ?, ?)', [todo.id, todo.text, todo.completed]);
    res.status(201).json(todo);
});

app.patch('/api/todos/:id', async (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;

    if (typeof completed !== 'boolean') {
        return res.status(400).json({ error: 'Completed must be a boolean' });
    }

    const result = await db.run('UPDATE todos SET completed = ? WHERE id = ?', [completed, id]);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    const todo = await db.get('SELECT * FROM todos WHERE id = ?', id);
    res.json({...todo, completed: !!todo.completed});
});

app.delete('/api/todos/:id', async (req, res) => {
    const { id } = req.params;
    const result = await db.run('DELETE FROM todos WHERE id = ?', id);

    if (result.changes === 0) {
        return res.status(404).json({ error: 'Todo not found' });
    }

    res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
