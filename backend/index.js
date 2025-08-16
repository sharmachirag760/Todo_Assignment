const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

// In-memory store (for demo). Replace with DB for production.
let todos = [];
let idCounter = 1;

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if(!text) return res.status(400).json({ error: 'Text required' });
  const todo = { id: idCounter++, text, completed: false, createdAt: new Date().toISOString() };
  todos.push(todo);
  res.status(201).json(todo);
});

app.patch('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  const t = todos.find(x=>x.id===id);
  if(!t) return res.status(404).json({ error: 'Not found' });
  t.completed = !t.completed;
  res.json(t);
});

app.delete('/api/todos/:id', (req, res) => {
  const id = Number(req.params.id);
  todos = todos.filter(x=>x.id!==id);
  res.json({ success: true });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, ()=> console.log(`Todo backend listening on ${PORT}`));
