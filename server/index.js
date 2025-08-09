const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const urlRoutes = require('./routes/urlRoutes');
const Url = require('./models/Url');

const app = express();

// Middleware
const corsOptions = {
  origin: [
    'http://localhost:3000',
    'https://localhost:3000',
    process.env.CLIENT_URL
  ].filter(Boolean),
  credentials: true
};

app.use(cors(corsOptions));
app.use(express.json());

// Routes
app.use('/api', urlRoutes);

// Redirect route - Handle short URL redirects
app.get('/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;
    
    const url = await Url.findOne({ shortCode, isActive: true });
    
    if (!url) {
      return res.status(404).send(`
        <html>
          <head>
            <title>URL Not Found</title>
            <style>
              body { 
                font-family: Arial, sans-serif; 
                text-align: center; 
                padding: 50px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
              }
              .container { 
                background: rgba(255,255,255,0.1); 
                padding: 30px; 
                border-radius: 10px; 
                backdrop-filter: blur(10px);
              }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>🔗 URL Not Found</h1>
              <p>The short URL you're looking for doesn't exist or has been removed.</p>
              <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}" style="color: #fff; text-decoration: underline;">
                Create a new short URL
              </a>
            </div>
          </body>
        </html>
      `);
    }

    // Check if expired
    if (url.expiresAt && new Date() > url.expiresAt) {
      return res.status(410).send(`
        <html>
          <head>
            <title>URL Expired</title>
            <style>
              body { 
                font-family: Arial, sans-serif; 
                text-align: center; 
                padding: 50px;
                background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
                color: white;
              }
              .container { 
                background: rgba(255,255,255,0.1); 
                padding: 30px; 
                border-radius: 10px; 
                backdrop-filter: blur(10px);
              }
            </style>
          </head>
          <body>
            <div class="container">
              <h1>⏰ URL Expired</h1>
              <p>This short URL has expired and is no longer available.</p>
              <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}" style="color: #fff; text-decoration: underline;">
                Create a new short URL
              </a>
            </div>
          </body>
        </html>
      `);
    }

    // Track click
    const clickData = {
      timestamp: new Date(),
      userAgent: req.get('User-Agent'),
      ip: req.ip || req.connection.remoteAddress
    };

    await Url.findByIdAndUpdate(url._id, {
      $inc: { clicks: 1 },
      $push: { clickHistory: clickData }
    });

    // Redirect to original URL
    res.redirect(url.originalUrl);

  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).send(`
      <html>
        <head>
          <title>Server Error</title>
          <style>
            body { 
              font-family: Arial, sans-serif; 
              text-align: center; 
              padding: 50px;
              background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
              color: white;
            }
            .container { 
              background: rgba(255,255,255,0.1); 
              padding: 30px; 
              border-radius: 10px; 
              backdrop-filter: blur(10px);
            }
          </style>
        </head>
        <body>
          <div class="container">
            <h1>❌ Server Error</h1>
            <p>Something went wrong. Please try again later.</p>
            <a href="${process.env.CLIENT_URL || 'http://localhost:3000'}" style="color: #fff; text-decoration: underline;">
              Go to homepage
            </a>
          </div>
        </body>
      </html>
    `);
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/smart-url-shortener')
  .then(() => {
    console.log('✅ Connected to MongoDB');
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error);
  });

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📱 Server URL: http://localhost:${PORT}`);
});
