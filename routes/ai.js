const express = require('express');
const router = express.Router();

// Example AI assist route - currently mocked
router.post('/improve', (req, res) => {
  const { content, title } = req.body;
  // Mocked response: just return the original text prefixed
  res.json({
    improved: `**[AI improved]** ${content}`,
    suggestedTitle: title ? `${title} (Improved)` : 'Improved Title',
  });
});

module.exports = router;