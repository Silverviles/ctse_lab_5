const express = require('express');

const app = express();
const PORT = process.env.PORT || 8081;

app.use(express.json());

// Simple in-memory list (no database needed)
const items = ['Book', 'Laptop', 'Phone'];

// GET /items - return all items
app.get('/items', (req, res) => {
  res.json(items);
});

// POST /items - add a new item
app.post('/items', (req, res) => {
  const { name } = req.body || {};

  if (!name || typeof name !== 'string') {
    return res.status(400).json({ error: 'Invalid item. Expected { \"name\": \"ItemName\" }' });
  }

  items.push(name);
  return res.status(201).json({ message: `Item added: ${name}`, index: items.length - 1 });
});

// GET /items/:id - get item by index
app.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);

  if (Number.isNaN(id) || id < 0 || id >= items.length) {
    return res.status(404).json({ error: 'Item not found' });
  }

  return res.json({ id, name: items[id] });
});

app.listen(PORT, () => {
  console.log(`Item Service listening on port ${PORT}`);
});

