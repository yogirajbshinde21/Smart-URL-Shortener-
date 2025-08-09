import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
              <span className="text-white font-bold text-sm">🔗</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SmartLink
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link 
              to="/" 
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              to="/bulk" 
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Bulk Shorten
            </Link>
            <Link 
              to="/admin" 
              className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
            >
              Analytics
            </Link>
          </nav>

          <div className="flex items-center space-x-3">
            <Link 
              to="/bulk"
              className="btn-secondary text-sm"
            >
              Bulk Tool
            </Link>
            <Link 
              to="/admin"
              className="btn-primary text-sm"
            >
              Analytics
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
