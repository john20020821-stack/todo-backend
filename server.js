const express = require('express');
const cors = require('cors'); // 1. Import CORS
const app = express();

// 2. Allow your lecturer's HTML to access this backend
app.use(cors());
app.use(express.json());

// Render will provide its own PORT, otherwise use 5000 locally
const PORT = process.env.PORT || 5000;

let todos = [
    { id: 1, title: "Learn Node.js basics", completed: false },
    { id: 2, title: "Build a simple backend", completed: false }
];

app.get('/api/todos', (req, res) => {
    res.json(todos);
});

app.post('/api/todos', (req, res) => {
    const newTodo = { id: todos.length + 1, title: req.body.title, completed: false };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

app.delete('/api/todos/:id', (req, res) => {
    const todoId = parseInt(req.params.id);
    todos = todos.filter(todo => todo.id !== todoId);
    res.json({ message: `Todo with ID ${todoId} deleted successfully.` });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});