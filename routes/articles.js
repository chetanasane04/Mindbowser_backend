const express = require('express');
const router = express.Router();
const { authenticate } = require('../middleware/auth');
const {
  createArticle,
  getArticleById,
  listArticles,
  updateArticle,
  deleteArticle,
} = require('../models/article');

// list with search and category
router.get('/', async (req, res) => {
  try {
    const { search, category } = req.query;
    const articles = await listArticles({ search, category });
    res.json(articles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// create article (authenticated)
router.post('/', authenticate, async (req, res) => {
  try {
    const body = { author_id: req.user.id, ...req.body };
    if (!body.summary && body.content) {
      body.summary = body.content.slice(0, 200);
    }
    const id = await createArticle(body);
    res.status(201).json({ id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// read single article
router.get('/:id', async (req, res) => {
  try {
    const article = await getArticleById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Not found' });
    res.json(article);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// update article
router.put('/:id', authenticate, async (req, res) => {
  try {
    const article = await getArticleById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Not found' });
    if (article.author_id !== req.user.id)
      return res.status(403).json({ error: 'Forbidden' });
    await updateArticle(req.params.id, req.body);
    res.json({ message: 'Updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// delete
router.delete('/:id', authenticate, async (req, res) => {
  try {
    const article = await getArticleById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Not found' });
    if (article.author_id !== req.user.id)
      return res.status(403).json({ error: 'Forbidden' });
    await deleteArticle(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;