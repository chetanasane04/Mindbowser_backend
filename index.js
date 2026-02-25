require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// initialize database
const { initDB } = require('./config/db');
initDB().then(() => console.log('Connected to database')).catch(err => {
  console.error('DB connection failed', err);
  process.exit(1);
});

app.get('/', (req, res) => {
  res.send('Knowledge Sharing API is running');
});

// Placeholder routes for auth, articles, AI
const authRouter = require('./routes/auth');
const articlesRouter = require('./routes/articles');
const aiRouter = require('./routes/ai');

app.use('/api/auth', authRouter);
app.use('/api/articles', articlesRouter);
app.use('/api/ai', aiRouter);

app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});