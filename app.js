
// Load environment variables first.
require('dotenv').config();

const express = require('express');
const path = require('path');
const cors = require('cors');
const logger = require('morgan');

const app = express();

const tasks = require('./route/tasks');
const connectDB = require('./db/connect');
const { notFound } = require('./middleware/notfound');

// Middleware.

// Log incoming requests.
app.use(logger('tiny'));

// Parse incoming JSON requests.
app.use(express.json());

// Enable CORS.
app.use(cors());

// Serve frontend files using an absolute path.
app.use(express.static(path.join(__dirname, 'public')));

// API routes.
app.use('/api/v1/tasks', tasks);

// Handle requests that do not match any route.
app.use(notFound);

// Server port.
const port = process.env.PORT || 5022;

// Start the application.
const start = async () => {
  try {
    // Ensure the MongoDB connection string exists.
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing from environment variables');
    }

    // Connect to MongoDB before starting the server.
    await connectDB(process.env.MONGO_URI);

    app.listen(port, () => {
      console.log(`Server is listening on port ${port}...`);
    });

  } catch (error) {
    console.error('Application startup failed:', error.message);
    process.exit(1);
  }
};

start();
