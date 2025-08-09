// API configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const apiUrl = (endpoint) => {
  // If we have a proxy, use relative URLs
  if (process.env.NODE_ENV === 'development' && !process.env.REACT_APP_API_URL) {
    return endpoint;
  }
  return `${API_BASE_URL}${endpoint}`;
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
