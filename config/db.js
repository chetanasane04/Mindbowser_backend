const mysql = require('mysql2/promise');

let pool;

async function initDB() {
  if (pool) return pool;
  if (!process.env.DATABASE_URL) {
    console.warn('DATABASE_URL not set, skipping real DB connection');
    return null;
  }
  pool = mysql.createPool(process.env.DATABASE_URL);
  return pool;
}

module.exports = { initDB };