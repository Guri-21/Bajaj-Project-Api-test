const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const bfhlRoutes = require('./routes/bfhlRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();

// Security headers
app.use(helmet());

// Enable CORS for all origins (evaluator calls from different origin)
app.use(cors());

// Parse JSON request bodies
app.use(express.json());

// Health check
app.get('/', (_req, res) => {
  res.json({ status: 'ok', service: 'bajaj-bfhl-api' });
});

// API routes
app.use('/', bfhlRoutes);

// Global error handler (must be registered last)
app.use(errorHandler);

module.exports = app;
