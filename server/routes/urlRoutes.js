const express = require('express');
const axios = require('axios');
const QRCode = require('qrcode');
const cheerio = require('cheerio');
const validator = require('validator');
const Url = require('../models/Url');

const router = express.Router();

// Generate random short code
const generateShortCode = () => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// Fetch URL metadata
const fetchMetadata = async (url) => {
  try {
    const response = await axios.get(url, { 
      timeout: 5000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    const $ = cheerio.load(response.data);
    
    return {
      title: $('title').text() || $('meta[property="og:title"]').attr('content') || 'No title',
      description: $('meta[name="description"]').attr('content') || 
                  $('meta[property="og:description"]').attr('content') || 'No description',
      image: $('meta[property="og:image"]').attr('content') || null,
      favicon: $('link[rel="icon"]').attr('href') || $('link[rel="shortcut icon"]').attr('href') || null
    };
  } catch (error) {
    return {
      title: 'Unable to fetch title',
      description: 'Unable to fetch description',
      image: null,
      favicon: null
    };
  }
};

// POST /api/shorten - Create short URL
router.post('/shorten', async (req, res) => {
  try {
    const { originalUrl, customAlias, expirationDays } = req.body;

    // Validate URL
    if (!validator.isURL(originalUrl)) {
      return res.status(400).json({ error: 'Invalid URL format' });
    }

    // Check if custom alias is available
    if (customAlias) {
      const existingAlias = await Url.findOne({ shortCode: customAlias });
      if (existingAlias) {
        return res.status(400).json({ error: 'Custom alias already taken' });
      }
    }

    // Generate short code
    let shortCode = customAlias || generateShortCode();
    
    // Ensure uniqueness if not custom alias
    if (!customAlias) {
      while (await Url.findOne({ shortCode })) {
        shortCode = generateShortCode();
      }
    }

    // Fetch metadata
    const metadata = await fetchMetadata(originalUrl);

    // Generate QR code
    const shortUrl = `${process.env.BASE_URL || 'http://localhost:5000'}/${shortCode}`;
    const qrCode = await QRCode.toDataURL(shortUrl);

    // Set expiration date
    let expiresAt = null;
    if (expirationDays && expirationDays > 0) {
      expiresAt = new Date();
      expiresAt.setDate(expiresAt.getDate() + parseInt(expirationDays));
    }

    // Create URL entry
    const url = new Url({
      originalUrl,
      shortCode,
      customAlias: customAlias || null,
      metadata,
      qrCode,
      expiresAt
    });

    await url.save();

    res.json({
      originalUrl,
      shortUrl,
      shortCode,
      qrCode,
      metadata,
      expiresAt
    });

  } catch (error) {
    console.error('Error creating short URL:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/bulk-shorten - Bulk URL shortening
router.post('/bulk-shorten', async (req, res) => {
  try {
    const { urls } = req.body;
    
    if (!Array.isArray(urls) || urls.length === 0) {
      return res.status(400).json({ error: 'Please provide an array of URLs' });
    }

    if (urls.length > 50) {
      return res.status(400).json({ error: 'Maximum 50 URLs allowed at once' });
    }

    const results = [];

    for (const urlData of urls) {
      try {
        const { originalUrl, customAlias } = urlData;

        if (!validator.isURL(originalUrl)) {
          results.push({ originalUrl, error: 'Invalid URL format' });
          continue;
        }

        let shortCode = customAlias || generateShortCode();
        
        if (!customAlias) {
          while (await Url.findOne({ shortCode })) {
            shortCode = generateShortCode();
          }
        } else {
          const existingAlias = await Url.findOne({ shortCode: customAlias });
          if (existingAlias) {
            results.push({ originalUrl, error: 'Custom alias already taken' });
            continue;
          }
        }

        const metadata = await fetchMetadata(originalUrl);
        const shortUrl = `${process.env.BASE_URL || 'http://localhost:5000'}/${shortCode}`;
        const qrCode = await QRCode.toDataURL(shortUrl);

        const url = new Url({
          originalUrl,
          shortCode,
          customAlias: customAlias || null,
          metadata,
          qrCode
        });

        await url.save();

        results.push({
          originalUrl,
          shortUrl,
          shortCode,
          qrCode,
          metadata
        });

      } catch (error) {
        results.push({ originalUrl: urlData.originalUrl, error: 'Failed to process' });
      }
    }

    res.json({ results });

  } catch (error) {
    console.error('Error in bulk shortening:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/preview/:shortCode - Get URL preview
router.get('/preview/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode, isActive: true });

    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    // Check if expired
    if (url.expiresAt && new Date() > url.expiresAt) {
      return res.status(410).json({ error: 'URL has expired' });
    }

    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      metadata: url.metadata,
      clicks: url.clicks,
      createdAt: url.createdAt,
      expiresAt: url.expiresAt
    });

  } catch (error) {
    console.error('Error fetching preview:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/stats/:shortCode - Get detailed statistics
router.get('/stats/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;
    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    // Aggregate click data by date
    const clicksByDate = {};
    url.clickHistory.forEach(click => {
      const date = click.timestamp.toISOString().split('T')[0];
      clicksByDate[date] = (clicksByDate[date] || 0) + 1;
    });

    res.json({
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      totalClicks: url.clicks,
      metadata: url.metadata,
      createdAt: url.createdAt,
      expiresAt: url.expiresAt,
      isActive: url.isActive,
      clicksByDate,
      recentClicks: url.clickHistory.slice(-10).reverse()
    });

  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/admin/urls - Admin: Get all URLs with stats
router.get('/admin/urls', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const skip = (page - 1) * limit;

    const urls = await Url.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select('-clickHistory'); // Exclude detailed click history for performance

    const total = await Url.countDocuments();

    res.json({
      urls,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalUrls: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });

  } catch (error) {
    console.error('Error fetching admin URLs:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
