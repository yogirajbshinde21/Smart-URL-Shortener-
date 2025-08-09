import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import QRCode from 'react-qr-code';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { apiUrl } from '../utils/api';

const UrlShortenerForm = () => {
  const [formData, setFormData] = useState({
    originalUrl: '',
    customAlias: '',
    expirationDays: ''
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(apiUrl('/api/shorten'), formData);
      setResult(response.data);
      setShowPreview(true);
      toast.success('URL shortened successfully! 🎉');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to shorten URL');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, type) => {
    toast.success(`${type} copied to clipboard! 📋`);
  };

  const handleNewUrl = () => {
    setFormData({ originalUrl: '', customAlias: '', expirationDays: '' });
    setResult(null);
    setShowPreview(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      {!showPreview ? (
        <div className="card animate-fade-in">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              Shorten Your URL ✨
            </h2>
            <p className="text-gray-600">
              Create smart short links with QR codes, analytics, and custom features
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🌐 Long URL *
              </label>
              <input
                type="url"
                value={formData.originalUrl}
                onChange={(e) => setFormData({...formData, originalUrl: e.target.value})}
                placeholder="https://example.com/very/long/url/path"
                className="input-field"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  🎯 Custom Alias (Optional)
                </label>
                <input
                  type="text"
                  value={formData.customAlias}
                  onChange={(e) => setFormData({...formData, customAlias: e.target.value})}
                  placeholder="my-custom-link"
                  className="input-field"
                  pattern="[a-zA-Z0-9-_]+"
                  title="Only letters, numbers, hyphens, and underscores allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ⏰ Expires in (Days)
                </label>
                <select
                  value={formData.expirationDays}
                  onChange={(e) => setFormData({...formData, expirationDays: e.target.value})}
                  className="input-field"
                >
                  <option value="">Never expires</option>
                  <option value="1">1 Day</option>
                  <option value="7">1 Week</option>
                  <option value="30">1 Month</option>
                  <option value="90">3 Months</option>
                  <option value="365">1 Year</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <div className="loading-dots mr-2">
                    <div></div>
                    <div></div>
                    <div></div>
                  </div>
                  Creating your smart link...
                </span>
              ) : (
                '🚀 Shorten URL'
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              💡 Pro tip: Use custom aliases for branded links and enable expiration for temporary sharing
            </p>
          </div>
        </div>
      ) : (
        <div className="card animate-slide-up">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✅</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              URL Shortened Successfully!
            </h2>
            <p className="text-gray-600">
              Your smart link is ready with QR code and analytics
            </p>
          </div>

          {result?.metadata && (
            <div className="bg-blue-50 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-blue-800 mb-2">📄 URL Preview</h3>
              <p className="text-blue-700 font-medium">{result.metadata.title}</p>
              <p className="text-blue-600 text-sm">{result.metadata.description}</p>
            </div>
          )}

          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                🔗 Short URL
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={result.shortUrl}
                  readOnly
                  className="input-field flex-1 bg-white"
                />
                <CopyToClipboard 
                  text={result.shortUrl} 
                  onCopy={() => handleCopy(result.shortUrl, 'Short URL')}
                >
                  <button className="btn-secondary">📋 Copy</button>
                </CopyToClipboard>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-lg p-4 text-center">
                <h3 className="font-semibold text-gray-700 mb-3">📱 QR Code</h3>
                <div className="bg-white p-3 rounded-lg inline-block">
                  <QRCode value={result.shortUrl} size={120} />
                </div>
                <CopyToClipboard 
                  text={result.qrCode} 
                  onCopy={() => handleCopy('QR Code', 'QR Code data')}
                >
                  <button className="btn-secondary text-xs mt-2">Copy QR Data</button>
                </CopyToClipboard>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-700 mb-3">📊 Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Short Code:</span>
                    <span className="font-mono">{result.shortCode}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Created:</span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                  {result.expiresAt && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Expires:</span>
                      <span>{new Date(result.expiresAt).toLocaleDateString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Analytics:</span>
                    <a 
                      href={`/stats/${result.shortCode}`}
                      className="text-blue-600 hover:underline"
                    >
                      View Stats
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleNewUrl}
                className="flex-1 btn-primary"
              >
                🔄 Shorten Another URL
              </button>
              <a
                href={`/stats/${result.shortCode}`}
                className="flex-1 btn-secondary text-center"
              >
                📈 View Analytics
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UrlShortenerForm;
