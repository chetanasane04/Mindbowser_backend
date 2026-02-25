const { initDB } = require('../config/db');
const bcrypt = require('bcryptjs');

async function createUser(username, email, password) {
  const pool = await initDB();
  const hashed = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
    [username, email, hashed]
  );
  return result.insertId;
}

async function findUserByEmail(email) {
  const pool = await initDB();
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

module.exports = { createUser, findUserByEmail };
