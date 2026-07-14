const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables from .env file
dotenv.config();

// Initialize the Express application
const app = express();

// Middleware
app.use(cors());                  // Allows frontend to connect to backend
app.use(express.json());          // Parses incoming JSON request bodies

// Simple Test Route
// Routes
app.use('/api/auth', require('./routes/auth'));
app.get('/', (req, res) => {
    res.send('API is running successfully...');
});

// Connect to MongoDB Atlas
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(() => {
        console.log('✅ MongoDB Atlas connected successfully.');
        // Start server only after database connection is successful
        app.listen(PORT, () => {
            console.log(`🚀 Server is running on port: ${PORT}`);
        });
    })
    .catch((error) => {
        console.error('❌ MongoDB connection failed:', error.message);
        process.exit(1); // Stop the server if database connection fails
    });