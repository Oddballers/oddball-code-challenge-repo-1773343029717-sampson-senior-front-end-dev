const express = require('express');
const cors = require('cors');
const Database = require('better-sqlite3');

const app = express();
const port = process.env.PORT || 3001;
const db = new Database('/data/app.db');

app.use(cors());
app.use(express.json());

const createSchema = () => {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      full_name TEXT NOT NULL,
      role TEXT NOT NULL
    );
  `);

  const existing = db.prepare('SELECT id FROM users WHERE username = ?').get('bryce');

  if (!existing) {
    db.prepare(
      'INSERT INTO users (username, password, full_name, role) VALUES (?, ?, ?, ?)'
    ).run('bryce', 'frontend123', 'Bryce Candidate', 'senior front end dev');
  }
};

const parseBasicAuth = (authHeader) => {
  if (!authHeader || !authHeader.startsWith('Basic ')) {
    return null;
  }

  const encoded = authHeader.slice(6);
  const decoded = Buffer.from(encoded, 'base64').toString('utf8');
  const separatorIndex = decoded.indexOf(':');

  if (separatorIndex === -1) {
    return null;
  }

  return {
    username: decoded.slice(0, separatorIndex),
    password: decoded.slice(separatorIndex + 1)
  };
};

createSchema();

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.post('/auth/login', (req, res) => {
  const credentials = parseBasicAuth(req.headers.authorization);

  if (!credentials) {
    return res.status(401).json({ error: 'Missing or invalid Basic Auth header' });
  }

  const user = db
    .prepare('SELECT id, username, password, full_name, role FROM users WHERE username = ?')
    .get(credentials.username);

  if (!user || user.password !== credentials.password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  return res.json({
    user: {
      id: user.id,
      username: user.username,
      fullName: user.full_name,
      role: user.role
    }
  });
});

app.listen(port, () => {
  console.log(`Auth backend listening on port ${port}`);
});
