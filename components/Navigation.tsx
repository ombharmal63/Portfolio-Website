import React, { useState, useEffect } from 'react';
import { ViewState } from '../types';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onChangeView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { label: string; value: ViewState }[] = [
    { label: 'Home', value: 'HOME' },
    { label: 'Work', value: 'PORTFOLIO' },
    { label: 'About', value: 'ABOUT' },
    { label: 'Contact', value: 'CONTACT' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen ? 'bg-[#F5F5F7]/80 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="text-2xl font-serif font-bold cursor-pointer text-[#1D1D1F] tracking-tight hover:opacity-70 transition-opacity"
          onClick={() => onChangeView('HOME')}
        >
          Lumina.
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.value}
              onClick={() => onChangeView(link.value)}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 ${
                currentView === link.value ? 'text-blue-600' : 'text-[#1D1D1F] hover:text-blue-600'
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-[#1D1D1F] p-2">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#F5F5F7] shadow-lg border-t border-gray-200">
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => {
                  onChangeView(link.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-lg font-serif text-left ${
                  currentView === link.value ? 'text-blue-600 font-bold' : 'text-[#1D1D1F]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;