import React from 'react';
import { Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-gray-200 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="text-sm text-gray-500 font-light">
          &copy; {new Date().getFullYear()} Lumina Portfolio. All rights reserved.
        </div>

        <div className="flex space-x-6">
          <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors transform hover:-translate-y-1 duration-300">
            <Twitter size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors transform hover:-translate-y-1 duration-300">
            <Instagram size={20} />
          </a>
          <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors transform hover:-translate-y-1 duration-300">
            <Linkedin size={20} />
          </a>
        </div>

        <button
          onClick={scrollToTop}
          className="group flex items-center space-x-2 text-sm font-medium text-[#1D1D1F] hover:text-blue-600 transition-colors"
        >
          <span>Back to Top</span>
          <ArrowUp size={16} className="group-hover:-translate-y-1 transition-transform duration-300" />
        </button>
      </div>
    </footer>
  );
};

export default Footer;