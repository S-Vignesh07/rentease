require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

// 1. Initialize Express
const app = express();

// 2. Middleware
app.use(cors());
app.use(express.json());

// ... (keep express, cors, path, connectDB requires, and app.use(cors()), app.use(express.json()))

// 1. API Routes
app.use('/api', require('./routes/index'));

// 2. Serve Customer App (Root URL)
app.use(express.static(path.join(__dirname, '../client/dist')));

// 3. Serve Admin App (At /admin URL)
app.use('/admin', express.static(path.join(__dirname, '../admin/dist')));

// 4. Catch-all for Customer App (Any non-API, non-admin route)
app.use((req, res, next) => {
  if (req.originalUrl.startsWith('/api') || req.originalUrl.startsWith('/admin')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// 5. Catch-all for Admin App (Specific to /admin)
app.get('/admin/*', (req, res) => {
  res.sendFile(path.join(__dirname, '../admin/dist/index.html'));
});

// 6. Start Server
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
});