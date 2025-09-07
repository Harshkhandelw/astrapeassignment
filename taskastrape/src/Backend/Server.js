const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const JWT_SECRET = 'your_jwt_secret_key';

const users = []; 
const items = [
  { id: 1, name: 'Apple', category: 'Fruit', price: 1 },
  { id: 2, name: 'Banana', category: 'Fruit', price: 0.5 },
  { id: 3, name: 'Carrot', category: 'Vegetable', price: 0.8 },
  { id: 4, name: 'Broccoli', category: 'Vegetable', price: 1.2 },
  { id: 5, name: 'Chicken', category: 'Meat', price: 5 },
  { id: 6, name: 'Beef', category: 'Meat', price: 7 },
];
const carts = {};
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) return res.status(401).json({ message: 'Missing Authorization header' });

  const token = authHeader.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Missing token' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
}

app.post('/api/signup', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Username and password required' });

  const existingUser = users.find(u => u.username === username);
  if (existingUser) return res.status(400).json({ message: 'Username already exists' });

  const passwordHash = await bcrypt.hash(password, 10);
  users.push({ username, passwordHash });
  res.json({ message: 'User created' });
});


app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: 'Username and password required' });

  const user = users.find(u => u.username === username);
  if (!user) return res.status(400).json({ message: 'Invalid username or password' });

  const valid = await bcrypt.compare(password, user.passwordHash);
  if (!valid) return res.status(400).json({ message: 'Invalid username or password' });

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});


app.get('/api/items', (req, res) => {
  let filtered = items;

  const { category, minPrice, maxPrice } = req.query;

  if (category) {
    filtered = filtered.filter(i => i.category.toLowerCase() === category.toLowerCase());
  }
  if (minPrice) {
    filtered = filtered.filter(i => i.price >= parseFloat(minPrice));
  }
  if (maxPrice) {
    filtered = filtered.filter(i => i.price <= parseFloat(maxPrice));
  }

  res.json(filtered);
});


app.post('/api/items', authenticateToken, (req, res) => {
  const { name, category, price } = req.body;
  if (!name || !category || price == null) return res.status(400).json({ message: 'Name, category, price required' });

  const id = items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
  const newItem = { id, name, category, price: parseFloat(price) };
  items.push(newItem);
  res.json(newItem);
});

app.put('/api/items/:id', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) return res.status(404).json({ message: 'Item not found' });

  const { name, category, price } = req.body;
  if (name) item.name = name;
  if (category) item.category = category;
  if (price != null) item.price = parseFloat(price);

  res.json(item);
});

app.delete('/api/items/:id', authenticateToken, (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({ message: 'Item not found' });

  items.splice(index, 1);
  res.json({ message: 'Item deleted' });
});



app.get('/api/cart', authenticateToken, (req, res) => {
  const username = req.user.username;
  const userCart = carts[username] || [];
  const detailedCart = userCart.map(ci => {
    const item = items.find(i => i.id === ci.itemId);
    return item ? { ...item, quantity: ci.quantity } : null;
  }).filter(Boolean);
  res.json(detailedCart);
});


app.post('/api/cart', authenticateToken, (req, res) => {
  const username = req.user.username;
  const { itemId, quantity } = req.body;
  if (!itemId || quantity == null) return res.status(400).json({ message: 'itemId and quantity required' });

  const item = items.find(i => i.id === itemId);
  if (!item) return res.status(404).json({ message: 'Item not found' });

  if (!carts[username]) carts[username] = [];

  const cart = carts[username];
  const existing = cart.find(ci => ci.itemId === itemId);
  if (existing) {
    existing.quantity = quantity;
  } else {
    cart.push({ itemId, quantity });
  }
  res.json({ message: 'Cart updated' });
});


app.delete('/api/cart/:itemId', authenticateToken, (req, res) => {
  const username = req.user.username;
  const itemId = parseInt(req.params.itemId);
  if (!carts[username]) return res.json({ message: 'Cart empty' });

  carts[username] = carts[username].filter(ci => ci.itemId !== itemId);
  res.json({ message: 'Item removed from cart' });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});