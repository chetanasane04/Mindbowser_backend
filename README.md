# Knowledge Sharing Platform - Backend

## Approach
The backend is built with Node.js and Express, using MySQL for data storage. The project is structured with a clear separation between configuration, routes, and models. Key design decisions:

- **Express** for routing and middleware
- **JWT** for authentication with middleware protecting article operations
- **MySQL** accessed via `mysql2/promise` and a simple connection pool
- Models (`user.js`, `article.js`) encapsulate database queries
- AI-related routes are stubbed/mocked but designed for easy integration with real APIs

Folder structure:
```
backend/
  config/         # db connection
  middleware/     # auth middleware
  models/         # data access functions
  routes/         # express routers (auth, articles, ai)
  db/             # init SQL script
  index.js        # server entrypoint
```

## AI Usage
AI capabilities are mocked in this prototype but structured for real integration:

- **`/api/ai/improve`** endpoint returns a mocked improved version of content and suggested title.
- Frontend calls this when the user clicks "Improve with AI".

During development I used ChatGPT and GitHub Copilot extensively to scaffold Express boilerplate, write models, and design route logic. AI helped generate initial code snippets and refactor repetitive patterns. I then reviewed and adjusted the generated code manually for security and clarity.

## Setup Instructions
1. Install prerequisites: Node.js (>=16), MySQL
2. Copy `.env.example` to `.env` and fill values (DATABASE_URL points to your MySQL instance, JWT_SECRET required).
3. Run `npm install` in the `backend` directory.
4. Initialize the database:
   ```sh
   mysql -u youruser -p yourdatabase < db/init.sql
   ```
5. Start the server:
   ```sh
   npm start
   ```

The API will run on `http://localhost:5000` by default.
