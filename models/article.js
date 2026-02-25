const { initDB } = require('../config/db');

async function createArticle(data) {
  const pool = await initDB();
  const {
    author_id,
    title,
    category,
    content,
    summary,
    tags,
  } = data;
  const [result] = await pool.query(
    `INSERT INTO articles (author_id, title, category, content, summary, tags)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [author_id, title, category, content, summary, tags]
  );
  return result.insertId;
}

async function getArticleById(id) {
  const pool = await initDB();
  const [rows] = await pool.query('SELECT * FROM articles WHERE id = ?', [id]);
  return rows[0];
}

async function listArticles({ search, category }) {
  const pool = await initDB();
  let sql = 'SELECT * FROM articles';
  const params = [];
  const conditions = [];
  if (search) {
    conditions.push('(title LIKE ? OR content LIKE ? OR tags LIKE ?)');
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (category) {
    conditions.push('category = ?');
    params.push(category);
  }
  if (conditions.length) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }
  const [rows] = await pool.query(sql, params);
  return rows;
}

async function updateArticle(id, data) {
  const pool = await initDB();
  const fields = [];
  const params = [];
  for (const key of ['title', 'category', 'content', 'summary', 'tags']) {
    if (data[key] !== undefined) {
      fields.push(`${key} = ?`);
      params.push(data[key]);
    }
  }
  if (!fields.length) return;
  params.push(id);
  await pool.query(`UPDATE articles SET ${fields.join(', ')} WHERE id = ?`, params);
}

async function deleteArticle(id) {
  const pool = await initDB();
  await pool.query('DELETE FROM articles WHERE id = ?', [id]);
}

module.exports = {
  createArticle,
  getArticleById,
  listArticles,
  updateArticle,
  deleteArticle,
};
