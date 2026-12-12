require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

app.use(cors());
app.use(express.json());

// 1. API Routes
app.use('/api', require('./routes/index'));

// 2. Serve Admin App (Static files)
app.use('/admin', express.static(path.join(__dirname, '../admin/dist')));

// 3. Serve Customer App (Static files)
app.use(express.static(path.join(__dirname, '../client/dist')));

// 4. Catch-all for Admin App (Any route starting with /admin)
app.get('/admin/*', (req, res) => {
  res.sendFile(path.join(__dirname, '../admin/dist/index.html'));
});

// 5. Catch-all for Customer App (Everything else that isn't /api or /admin)
app.use((req, res, next) => {
  if (req.originalUrl.startsWith('/api') || req.originalUrl.startsWith('/admin')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// Start Server
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
});