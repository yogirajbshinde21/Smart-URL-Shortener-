import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">🔗</span>
              </div>
              <span className="text-xl font-bold">SmartLink</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              The most innovative URL shortener with smart features like QR codes, 
              analytics, bulk processing, and custom aliases. Make your links smarter!
            </p>
            <div className="flex space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>🚀</span>
                <span>Lightning Fast</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>📊</span>
                <span>Real-time Analytics</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <span>🔒</span>
                <span>Secure & Reliable</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-blue-400">Features</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white transition-colors cursor-pointer">Custom Aliases</li>
              <li className="hover:text-white transition-colors cursor-pointer">QR Code Generation</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bulk URL Shortening</li>
              <li className="hover:text-white transition-colors cursor-pointer">Click Analytics</li>
              <li className="hover:text-white transition-colors cursor-pointer">Expiration Dates</li>
              <li className="hover:text-white transition-colors cursor-pointer">URL Preview</li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-blue-400">Tools</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li className="hover:text-white transition-colors cursor-pointer">URL Shortener</li>
              <li className="hover:text-white transition-colors cursor-pointer">Bulk Processor</li>
              <li className="hover:text-white transition-colors cursor-pointer">Analytics Dashboard</li>
              <li className="hover:text-white transition-colors cursor-pointer">QR Code Generator</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 SmartLink. Built with ❤️ using MERN Stack.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">
              Terms of Service
            </span>
            <span className="text-gray-400 text-sm hover:text-white transition-colors cursor-pointer">
              Contact
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
