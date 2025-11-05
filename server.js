// server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const users = []; // In-memory storage for demonstration

// Signup route
app.post('/api/auth/signup', (req, res) => {
  const { email, password } = req.body;
  users.push({ email, password });
  res.json({ message: 'Signup successful', email });
});

// Login route
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  // Return a fake token for demonstration
  res.json({ token: 'fake-jwt-token', email: user.email });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
