require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const app = express();

// Standard CORS (Allowed for all since frontend/backend share a domain now)
app.use(cors());
app.use(express.json());

// 1. Mount your API routes FIRST
app.use('/api', require('./routes/index'));

// 2. Serve the static files from the React build folder
app.use(express.static(path.join(__dirname, '../client/dist')));

// 3. Handle any non-API route by sending the React index.html
// Note: Using a generic middleware instead of '*' to prevent Express 5 crashes
app.use((req, res, next) => {
  if (req.originalUrl.startsWith('/api')) return next(); // Let API routes handle themselves
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

// 4. Start the server and connect to Database
const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
});