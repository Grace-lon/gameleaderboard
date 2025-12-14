const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
app.use(express.json());

// Create connection pool
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',          // replace with your MySQL username
  password: 'mablegraicy@06', // replace with your MySQL password
  database: 'leaderboard',
  port: 3306             // default MySQL port
});

// POST route: add score
app.post('/scores', async (req, res) => {
  const { player, score } = req.body;
  try {
    await pool.query(
      'INSERT INTO scores (player, score) VALUES (?, ?)',
      [player, score]
    );
    res.status(201).send('Score added successfully');
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// GET route: top 10 scores
app.get('/scores', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT player, score, created_at FROM scores ORDER BY score DESC LIMIT 10'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).send(err.message);
  }
});
// POST route: add score
app.post('/scores', async (req, res) => {
  const { player, score } = req.body;
  try {
    await pool.query(
      'INSERT INTO scores (player, score) VALUES (?, ?)',
      [player, score]
    );
    res.status(201).send('Score added successfully');
  } catch (err) {
    res.status(500).send(err.message);
  }
});
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});