require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const routes = require('./routes');

const app = express();
app.use(cors({
  origin: [process.env.CLIENT_URL, process.env.ADMIN_URL],
  credentials: true
}));
app.use(express.json());
const path = require('path');

app.use(express.json());
// Add this to serve static files:
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/api', routes);
app.get('/', (_, res) => res.send('RentEase API running ✅'));

const PORT = process.env.PORT || 5000;
connectDB().then(() => {
  app.listen(PORT, () => console.log(`🚀 Server on http://localhost:${PORT}`));
});