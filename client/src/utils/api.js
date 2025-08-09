// API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const apiUrl = (endpoint) => {
  // Always use the full URL when REACT_APP_API_URL is set (production)
  if (process.env.REACT_APP_API_URL) {
    return `${API_BASE_URL}${endpoint}`;
  }
  // Use relative URLs for local development with proxy
  return endpoint;
};

// Generate short URL for display/copying
export const getShortUrl = (shortCode) => {
  return `${API_BASE_URL}/${shortCode}`;
};

const apiEndpoints = {
  shorten: '/api/shorten',
  bulkShorten: '/api/bulk-shorten',
  preview: (shortCode) => `/api/preview/${shortCode}`,
  stats: (shortCode) => `/api/stats/${shortCode}`,
  adminUrls: '/api/admin/urls',
  health: '/api/health'
};

export default apiEndpoints;
