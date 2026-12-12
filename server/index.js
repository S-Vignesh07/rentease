const cors = require('cors');

const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'https://rentease-8kttkqai7-vicky-165c.vercel.app' // Your Vercel URL
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      return callback(new Error('CORS policy does not allow this origin.'), false);
    }
    return callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

const express = require('express');
const cors = require('cors');
const path = require('path'); // ADD THIS
require('dotenv').config();

const app = express();

// Keep CORS minimal for local dev, though it won't matter much in prod
app.use(cors()); 
app.use(express.json());

// 1. Mount your API routes FIRST
app.use('/api', require('./routes/index'));

// 2. Serve the static files from the React build folder
app.use(express.static(path.join(__dirname, '../client/dist')));

// 3. Handle any non-API route by sending the React index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

const PORT = process.env.PORT || 5000;
// ... rest of your database connection and server start
// This line explicitly handles preflight requests
app.options('*', cors(corsOptions)); 