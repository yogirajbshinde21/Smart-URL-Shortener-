# 🔗 SmartLink - Intelligent URL Shortener

An innovative and feature-rich URL shortener built with the MERN stack. SmartLink goes beyond basic URL shortening to provide smart features that make link management more powerful and insightful.

![SmartLink Banner](https://via.placeholder.com/800x400/667eea/ffffff?text=SmartLink+-+Intelligent+URL+Shortener)

## ✨ Innovative Features

### 🚀 Core Features
- **Smart URL Shortening** - Convert long URLs into memorable short links
- **Custom Aliases** - Create branded, memorable short codes
- **QR Code Generation** - Instant QR codes for every short link
- **Link Expiration** - Set expiration dates for temporary links
- **URL Preview** - Smart metadata extraction (title, description, favicon)

### 📊 Analytics & Insights
- **Real-time Click Tracking** - Monitor link performance instantly
- **Detailed Analytics Dashboard** - Comprehensive click statistics
- **Geographic Data** - Track where your clicks are coming from
- **User Agent Tracking** - Understand your audience better
- **Visual Charts** - Beautiful data visualization with Recharts

### 🔄 Bulk Operations
- **Bulk URL Shortening** - Process up to 50 URLs simultaneously
- **CSV Export** - Download results for record keeping
- **Batch Analytics** - Manage multiple links efficiently

### 🛡️ Security & Reliability
- **Link Validation** - Ensure URLs are valid before shortening
- **Secure Redirects** - Safe and reliable URL redirection
- **Error Handling** - Graceful handling of expired or invalid links

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework with custom components
- **Recharts** - Beautiful and responsive charts
- **React QR Code** - QR code generation
- **React Hot Toast** - Elegant notifications
- **Axios** - HTTP client for API requests

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database with Mongoose ODM
- **QRCode** - Server-side QR code generation
- **Cheerio** - Server-side HTML parsing for metadata
- **Validator** - Input validation and sanitization

## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - [Download here](https://www.mongodb.com/download-center)
- **Git** - [Download here](https://git-scm.com/)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd smart-url-shortener
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (client + server)
npm run install-all
```

### 3. Set Up Environment Variables
Create a `.env` file in the `server` directory:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/smart-url-shortener

# Server Configuration
PORT=5000
BASE_URL=http://localhost:5000
CLIENT_URL=http://localhost:3000

# Optional: Gemini API Key (for future AI features)
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# Windows (if installed as service)
net start MongoDB

# MacOS/Linux
sudo systemctl start mongod
```

### 5. Run the Application
```bash
# Development mode (runs both client and server)
npm run dev

# Or run separately
npm run server  # Backend only (port 5000)
npm run client  # Frontend only (port 3000)
```

### 6. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/api/health

## 📁 Project Structure

```
smart-url-shortener/
├── client/                 # React frontend
│   ├── public/            # Public assets
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── App.js         # Main App component
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Global styles
│   ├── package.json       # Frontend dependencies
│   └── tailwind.config.js # Tailwind configuration
├── server/                # Node.js backend
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   ├── index.js          # Server entry point
│   ├── package.json      # Backend dependencies
│   └── .env              # Environment variables
├── package.json          # Root package.json
└── README.md            # Project documentation
```

## 🎯 API Endpoints

### URL Management
- `POST /api/shorten` - Create a short URL
- `GET /api/preview/:shortCode` - Get URL preview without redirect
- `GET /api/stats/:shortCode` - Get detailed statistics
- `POST /api/bulk-shorten` - Bulk URL shortening

### Analytics
- `GET /api/admin/urls` - Get all URLs with pagination (Admin)
- `GET /:shortCode` - Redirect to original URL (tracks clicks)

### Health Check
- `GET /api/health` - Server health status

## 🌟 Key Features Explained

### Smart URL Preview
Before shortening, SmartLink fetches and displays:
- Page title
- Meta description
- Open Graph images
- Favicon

### Bulk Processing
- Process up to 50 URLs simultaneously
- Individual error handling for each URL
- CSV export of results
- Progress tracking

### Advanced Analytics
- Click tracking with timestamps
- User agent and IP logging
- Geographic data (future enhancement)
- Visual charts and graphs

### Custom Aliases
- Branded short links (e.g., `/my-product`)
- Alias availability checking
- SEO-friendly URLs

## 🔧 Configuration Options

### Tailwind CSS Customization
The project uses a custom Tailwind configuration with:
- Custom color palette
- Animations and transitions
- Component classes
- Responsive utilities

### MongoDB Configuration
- Optimized indexes for performance
- Flexible schema for future enhancements
- Data validation and sanitization

## 🚦 Development Commands

```bash
# Development
npm run dev              # Start both client and server
npm run client          # Start React development server
npm run server          # Start Node.js server with nodemon

# Production
npm run build           # Build React app for production
npm start              # Start production server
```

## 🧪 Testing the Application

### Basic URL Shortening
1. Visit http://localhost:3000
2. Enter a long URL (e.g., `https://www.example.com/very/long/path`)
3. Optionally set a custom alias and expiration
4. Click "Shorten URL"
5. Copy and test the generated short link

### Bulk Processing
1. Navigate to `/bulk`
2. Add multiple URLs (up to 50)
3. Click "Process URLs"
4. Download results as CSV

### Analytics Dashboard
1. Navigate to `/admin`
2. View all shortened URLs and their statistics
3. Click on individual URLs to see detailed analytics

## 🔮 Future Enhancements

- **AI-Powered Features** (using Gemini API)
  - Smart URL categorization
  - Content analysis and warnings
  - SEO optimization suggestions

- **Advanced Analytics**
  - Geographic tracking
  - Referrer analysis
  - A/B testing capabilities

- **User Management**
  - User accounts and authentication
  - Private URL collections
  - Team collaboration features

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the connection string in `.env`
   - Verify MongoDB service status

2. **Port Already in Use**
   - Change ports in environment variables
   - Kill existing processes using the ports

3. **Tailwind Styles Not Loading**
   - Ensure PostCSS configuration is correct
   - Restart the development server

4. **API Requests Failing**
   - Check if backend server is running
   - Verify CORS configuration
   - Check network/firewall settings

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For questions or support, please:
- Open an issue on GitHub
- Check the documentation
- Review the troubleshooting section

---

**Built with ❤️ using the MERN Stack**

*SmartLink - Making your links smarter, one click at a time!* 🚀
