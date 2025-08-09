import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { CopyToClipboard } from 'react-copy-to-clipboard';
import { apiUrl } from '../utils/api';

const BulkPage = () => {
  const [urls, setUrls] = useState(['']);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const addUrlField = () => {
    if (urls.length < 50) {
      setUrls([...urls, '']);
    } else {
      toast.error('Maximum 50 URLs allowed at once');
    }
  };

  const removeUrlField = (index) => {
    if (urls.length > 1) {
      const newUrls = urls.filter((_, i) => i !== index);
      setUrls(newUrls);
    }
  };

  const updateUrl = (index, value) => {
    const newUrls = [...urls];
    newUrls[index] = value;
    setUrls(newUrls);
  };

  const handleBulkShorten = async () => {
    const validUrls = urls.filter(url => url.trim()).map(url => ({ originalUrl: url.trim() }));
    
    if (validUrls.length === 0) {
      toast.error('Please enter at least one URL');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(apiUrl('/api/bulk-shorten'), {
        urls: validUrls
      });
      setResults(response.data.results);
      setShowResults(true);
      toast.success(`Processed ${validUrls.length} URLs! 🎉`);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to process URLs');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (text, type) => {
    toast.success(`${type} copied to clipboard! 📋`);
  };

  const handleNewBatch = () => {
    setUrls(['']);
    setResults([]);
    setShowResults(false);
  };

  const downloadResults = () => {
    const successfulResults = results.filter(result => !result.error);
    const csv = [
      'Original URL,Short URL,Short Code',
      ...successfulResults.map(result => 
        `"${result.originalUrl}","${result.shortUrl}","${result.shortCode}"`
      )
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bulk-shortened-urls-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
    toast.success('Results downloaded! 📁');
  };

  if (showResults) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">✅</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Bulk Processing Complete!
          </h1>
          <p className="text-gray-600">
            {results.filter(r => !r.error).length} URLs successfully shortened, 
            {results.filter(r => r.error).length} failed
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {results.filter(r => !r.error).length}
            </div>
            <div className="text-gray-600">Successful</div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl font-bold text-red-600 mb-2">
              {results.filter(r => r.error).length}
            </div>
            <div className="text-gray-600">Failed</div>
          </div>
          
          <div className="card text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {results.length}
            </div>
            <div className="text-gray-600">Total Processed</div>
          </div>
        </div>

        {/* Results Table */}
        <div className="card mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold text-gray-800">📋 Processing Results</h2>
            <div className="flex space-x-3">
              <button 
                onClick={downloadResults}
                className="btn-secondary"
                disabled={results.filter(r => !r.error).length === 0}
              >
                📁 Download CSV
              </button>
              <button 
                onClick={handleNewBatch}
                className="btn-primary"
              >
                🔄 New Batch
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Original URL</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Short URL</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {results.map((result, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      {result.error ? (
                        <span className="text-red-600 text-xs">❌ Failed</span>
                      ) : (
                        <span className="text-green-600 text-xs">✅ Success</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="max-w-xs">
                        <p className="truncate text-gray-700">{result.originalUrl}</p>
                        {result.metadata?.title && (
                          <p className="text-xs text-gray-500 truncate">
                            {result.metadata.title}
                          </p>
                        )}
                        {result.error && (
                          <p className="text-xs text-red-500">{result.error}</p>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {result.shortUrl ? (
                        <div className="flex items-center space-x-2">
                          <span className="font-mono text-blue-600 text-xs">
                            {result.shortUrl}
                          </span>
                        </div>
                      ) : (
                        <span className="text-gray-400 text-xs">N/A</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {result.shortUrl && (
                        <div className="flex items-center space-x-2">
                          <CopyToClipboard 
                            text={result.shortUrl}
                            onCopy={() => handleCopy(result.shortUrl, 'Short URL')}
                          >
                            <button 
                              className="text-blue-600 hover:text-blue-800 text-xs"
                              title="Copy short URL"
                            >
                              📋
                            </button>
                          </CopyToClipboard>
                          <a
                            href={`/stats/${result.shortCode}`}
                            className="text-green-600 hover:text-green-800 text-xs"
                            title="View statistics"
                          >
                            📊
                          </a>
                          <a
                            href={result.originalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-purple-600 hover:text-purple-800 text-xs"
                            title="Open original URL"
                          >
                            🔗
                          </a>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-2xl">🔄</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Bulk URL Shortener
        </h1>
        <p className="text-gray-600">
          Process multiple URLs at once - up to 50 URLs per batch
        </p>
      </div>

      <div className="card">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">📝 Enter URLs to Shorten</h2>
          <div className="bg-blue-50 rounded-lg p-4 mb-4">
            <div className="flex items-start space-x-2">
              <span className="text-blue-500 mt-1">💡</span>
              <div className="text-blue-700 text-sm">
                <p className="font-medium mb-1">Pro Tips:</p>
                <ul className="space-y-1 text-xs">
                  <li>• Paste one URL per field</li>
                  <li>• Each URL will get a unique short code and QR code</li>
                  <li>• Invalid URLs will be skipped with error messages</li>
                  <li>• Results can be downloaded as CSV file</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          {urls.map((url, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                {index + 1}
              </div>
              <input
                type="url"
                value={url}
                onChange={(e) => updateUrl(index, e.target.value)}
                placeholder={`Enter URL ${index + 1} (e.g., https://example.com)`}
                className="input-field flex-1"
              />
              {urls.length > 1 && (
                <button
                  onClick={() => removeUrlField(index)}
                  className="text-red-500 hover:text-red-700 p-2"
                  title="Remove this URL field"
                >
                  🗑️
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center mb-6">
          <button
            onClick={addUrlField}
            disabled={urls.length >= 50}
            className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            ➕ Add URL Field ({urls.length}/50)
          </button>
          
          <div className="text-sm text-gray-600">
            {urls.filter(url => url.trim()).length} valid URLs ready
          </div>
        </div>

        <button
          onClick={handleBulkShorten}
          disabled={loading || urls.filter(url => url.trim()).length === 0}
          className="w-full btn-primary py-4 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span className="flex items-center justify-center">
              <div className="loading-dots mr-2">
                <div></div>
                <div></div>
                <div></div>
              </div>
              Processing {urls.filter(url => url.trim()).length} URLs...
            </span>
          ) : (
            `🚀 Process ${urls.filter(url => url.trim()).length} URLs`
          )}
        </button>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            💰 This bulk processing is completely free! Perfect for marketing campaigns and bulk operations.
          </p>
        </div>
      </div>

      {/* Features */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
          🌟 Bulk Processing Features
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h4 className="font-semibold text-gray-700 mb-2">Lightning Fast</h4>
            <p className="text-gray-600 text-sm">
              Process up to 50 URLs simultaneously with optimized batch processing
            </p>
          </div>

          <div className="card text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📊</span>
            </div>
            <h4 className="font-semibold text-gray-700 mb-2">Smart Analytics</h4>
            <p className="text-gray-600 text-sm">
              Each URL gets individual analytics, QR codes, and metadata extraction
            </p>
          </div>

          <div className="card text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📁</span>
            </div>
            <h4 className="font-semibold text-gray-700 mb-2">Export Results</h4>
            <p className="text-gray-600 text-sm">
              Download your results as CSV file for easy sharing and record keeping
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkPage;
