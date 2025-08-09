import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import toast from 'react-hot-toast';
import { apiUrl, getShortUrl } from '../utils/api';

const AdminPage = () => {
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    fetchUrls(currentPage);
  }, [currentPage]);

  const fetchUrls = async (page = 1) => {
    setLoading(true);
    try {
      const response = await axios.get(apiUrl(`/api/admin/urls?page=${page}&limit=10`));
      setUrls(response.data.urls);
      setPagination(response.data.pagination);
    } catch (error) {
      toast.error('Failed to fetch URLs');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, type) => {
    toast.success(`${type} copied to clipboard! 📋`);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString();
  };

  const getStatusBadge = (url) => {
    if (!url.isActive) return '🔴 Inactive';
    if (url.expiresAt && new Date() > new Date(url.expiresAt)) return '⏰ Expired';
    return '🟢 Active';
  };

  const getTotalClicks = () => {
    return urls.reduce((total, url) => total + url.clicks, 0);
  };

  if (loading && urls.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-96">
        <div className="text-center">
          <div className="loading-dots mb-4">
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
            <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
          </div>
          <p className="text-gray-600">Loading analytics dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          📊 Analytics Dashboard
        </h1>
        <p className="text-gray-600">
          Comprehensive overview of all shortened URLs and their performance
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {pagination.totalUrls?.toLocaleString() || '0'}
          </div>
          <div className="text-gray-600">Total URLs</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {getTotalClicks().toLocaleString()}
          </div>
          <div className="text-gray-600">Total Clicks</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {urls.filter(url => url.isActive).length}
          </div>
          <div className="text-gray-600">Active URLs</div>
        </div>
        
        <div className="card text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">
            {urls.filter(url => url.customAlias).length}
          </div>
          <div className="text-gray-600">Custom Aliases</div>
        </div>
      </div>

      {/* URLs Table */}
      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-800">🔗 All Shortened URLs</h2>
          <button 
            onClick={() => fetchUrls(currentPage)}
            className="btn-secondary"
            disabled={loading}
          >
            {loading ? '🔄 Refreshing...' : '🔄 Refresh'}
          </button>
        </div>

        {urls.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📝</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No URLs Found</h3>
            <p className="text-gray-500 mb-4">Start by creating your first short URL!</p>
            <a href="/" className="btn-primary">
              🚀 Create First URL
            </a>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Short Code</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Original URL</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Clicks</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Created</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {urls.map((url) => (
                    <tr key={url._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-blue-600">
                            {url.customAlias || url.shortCode}
                          </span>
                          {url.customAlias && (
                            <span className="text-xs bg-purple-100 text-purple-600 px-2 py-1 rounded">
                              Custom
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="max-w-xs">
                          <p className="truncate text-gray-700">{url.originalUrl}</p>
                          {url.metadata?.title && (
                            <p className="text-xs text-gray-500 truncate">
                              {url.metadata.title}
                            </p>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-semibold text-green-600">
                          {url.clicks.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs">
                          {getStatusBadge(url)}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-500">
                        {formatDate(url.createdAt)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center space-x-2">
                          <CopyToClipboard 
                            text={getShortUrl(url.shortCode)}
                            onCopy={() => handleCopy(getShortUrl(url.shortCode), 'Short URL')}
                          >
                            <button 
                              className="text-blue-600 hover:text-blue-800 text-xs"
                              title="Copy short URL"
                            >
                              📋
                            </button>
                          </CopyToClipboard>
                          <a
                            href={`/stats/${url.shortCode}`}
                            className="text-green-600 hover:text-green-800 text-xs"
                            title="View statistics"
                          >
                            📊
                          </a>
                          <a
                            href={url.originalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:text-purple-800 text-xs"
                            title="Open original URL"
                          >
                            🔗
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <div className="flex justify-between items-center mt-6 pt-6 border-t border-gray-200">
                <div className="text-sm text-gray-600">
                  Page {pagination.currentPage} of {pagination.totalPages} 
                  ({pagination.totalUrls} total URLs)
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={!pagination.hasPrev}
                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    ← Previous
                  </button>
                  <button
                    onClick={() => setCurrentPage(prev => prev + 1)}
                    disabled={!pagination.hasNext}
                    className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Quick Actions */}
      <div className="mt-8 text-center">
        <div className="flex flex-wrap justify-center gap-4">
          <a href="/" className="btn-primary">
            🚀 Create New URL
          </a>
          <a href="/bulk" className="btn-secondary">
            🔄 Bulk Shortener
          </a>
          <button 
            onClick={() => window.print()}
            className="btn-secondary"
          >
            🖨️ Print Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
