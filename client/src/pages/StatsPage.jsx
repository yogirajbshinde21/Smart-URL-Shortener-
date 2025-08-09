import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import QRCode from 'react-qr-code';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import toast from 'react-hot-toast';
import { apiUrl, getShortUrl } from '../utils/api';

const StatsPage = () => {
  const { shortCode } = useParams();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    try {
      const response = await axios.get(apiUrl(`/api/stats/${shortCode}`));
      setStats(response.data);
    } catch (error) {
      setError(error.response?.data?.error || 'Failed to fetch statistics');
    } finally {
      setLoading(false);
    }
  }, [shortCode]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const handleCopy = (text, type) => {
    toast.success(`${type} copied to clipboard! 📋`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="loading-dots mb-4">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
          </div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">❌</span>
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Error Loading Stats</h2>
        <p className="text-red-600 mb-4">{error}</p>
        <button 
          onClick={fetchStats}
          className="btn-primary"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Prepare chart data
  const chartData = Object.entries(stats.clicksByDate || {}).map(([date, clicks]) => ({
    date: new Date(date).toLocaleDateString(),
    clicks
  }));

  const shortUrl = getShortUrl(stats.shortCode);

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          📊 Link Analytics
        </h1>
        <p className="text-gray-600">
          Detailed insights for your short link
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {stats.totalClicks.toLocaleString()}
          </div>
          <div className="text-gray-600">Total Clicks</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {new Date(stats.createdAt).toLocaleDateString()}
          </div>
          <div className="text-gray-600">Created On</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {stats.isActive ? '🟢 Active' : '🔴 Inactive'}
          </div>
          <div className="text-gray-600">Status</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">
            {stats.expiresAt ? new Date(stats.expiresAt).toLocaleDateString() : '♾️ Never'}
          </div>
          <div className="text-gray-600">Expires</div>
        </div>
      </div>

      {/* URL Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🔗 URL Details</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Short URL
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={shortUrl}
                  readOnly
                  className="input-field flex-1 bg-gray-50"
                />
                <CopyToClipboard 
                  text={shortUrl} 
                  onCopy={() => handleCopy(shortUrl, 'Short URL')}
                >
                  <button className="btn-secondary">📋</button>
                </CopyToClipboard>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Original URL
              </label>
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  value={stats.originalUrl}
                  readOnly
                  className="input-field flex-1 bg-gray-50"
                />
                <a
                  href={stats.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  🔗
                </a>
              </div>
            </div>

            {stats.metadata && (
              <div className="bg-blue-50 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">📄 URL Preview</h4>
                <p className="text-blue-700 font-medium">{stats.metadata.title}</p>
                <p className="text-blue-600 text-sm">{stats.metadata.description}</p>
              </div>
            )}
          </div>
        </div>

        <div className="card text-center">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">📱 QR Code</h3>
          <div className="bg-white p-4 rounded-lg inline-block border">
            <QRCode value={shortUrl} size={200} />
          </div>
          <div className="mt-4">
            <CopyToClipboard 
              text={shortUrl} 
              onCopy={() => handleCopy('QR Code', 'QR Code URL')}
            >
              <button className="btn-secondary">📋 Copy QR URL</button>
            </CopyToClipboard>
          </div>
        </div>
      </div>

      {/* Click Analytics Chart */}
      {chartData.length > 0 && (
        <div className="card mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">📈 Click Analytics</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="clicks" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  dot={{ fill: '#3b82f6' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {/* Recent Clicks */}
      {stats.recentClicks && stats.recentClicks.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">🕒 Recent Clicks</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Time</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">User Agent</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">IP</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentClicks.map((click, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      {new Date(click.timestamp).toLocaleString()}
                    </td>
                    <td className="py-3 px-4 max-w-xs truncate">
                      {click.userAgent || 'Unknown'}
                    </td>
                    <td className="py-3 px-4">
                      {click.ip || 'Unknown'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="text-center mt-8">
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/" className="btn-primary">
            🔄 Create New Link
          </a>
          <a href="/admin" className="btn-secondary">
            📊 View All Links
          </a>
          <button 
            onClick={fetchStats}
            className="btn-secondary"
          >
            🔄 Refresh Stats
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
