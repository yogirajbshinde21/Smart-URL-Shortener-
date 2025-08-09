import React from 'react';
import UrlShortenerForm from '../components/UrlShortenerForm';

const HomePage = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="animate-bounce-gentle mb-6">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto">
            <span className="text-3xl">🔗</span>
          </div>
        </div>
        
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Make Your Links
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent block">
            Smarter
          </span>
        </h1>
        
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
          Create intelligent short links with QR codes, real-time analytics, custom aliases, 
          and bulk processing. The most innovative URL shortener for modern needs.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="glass-effect px-4 py-2 text-blue-700">
            <span className="text-sm font-medium">✨ Smart Features</span>
          </div>
          <div className="glass-effect px-4 py-2 text-purple-700">
            <span className="text-sm font-medium">📊 Real-time Analytics</span>
          </div>
          <div className="glass-effect px-4 py-2 text-green-700">
            <span className="text-sm font-medium">🚀 Lightning Fast</span>
          </div>
          <div className="glass-effect px-4 py-2 text-orange-700">
            <span className="text-sm font-medium">🔒 Secure & Reliable</span>
          </div>
        </div>
      </div>

      {/* Main Form */}
      <UrlShortenerForm />

      {/* Features Section */}
      <div className="mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Why Choose SmartLink?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            More than just a URL shortener - it's a complete link management solution
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="card text-center group hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
              <span className="text-2xl">📱</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">QR Code Generation</h3>
            <p className="text-gray-600 text-sm">
              Instant QR codes for every short link. Perfect for mobile sharing and offline marketing.
            </p>
          </div>

          <div className="card text-center group hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 transition-colors">
              <span className="text-2xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Live Analytics</h3>
            <p className="text-gray-600 text-sm">
              Real-time click tracking, geographic data, and comprehensive analytics dashboard.
            </p>
          </div>

          <div className="card text-center group hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 transition-colors">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Custom Aliases</h3>
            <p className="text-gray-600 text-sm">
              Create branded, memorable short links with custom aliases that match your brand.
            </p>
          </div>

          <div className="card text-center group hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 transition-colors">
              <span className="text-2xl">🔄</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Bulk Processing</h3>
            <p className="text-gray-600 text-sm">
              Shorten multiple URLs at once. Perfect for marketing campaigns and bulk operations.
            </p>
          </div>

          <div className="card text-center group hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-red-200 transition-colors">
              <span className="text-2xl">⏰</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Link Expiration</h3>
            <p className="text-gray-600 text-sm">
              Set expiration dates for temporary links. Enhanced security for time-sensitive content.
            </p>
          </div>

          <div className="card text-center group hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:bg-indigo-200 transition-colors">
              <span className="text-2xl">🔍</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">URL Preview</h3>
            <p className="text-gray-600 text-sm">
              Smart preview extraction showing title, description, and metadata before shortening.
            </p>
          </div>
        </div>
      </div>

    
    </div>
  );
};

export default HomePage;
