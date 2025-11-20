import React from 'react';
import { Menu, X } from 'lucide-react';

const Navigation = ({ currentPage, navigateToPage, isMenuOpen, setIsMenuOpen, isScrolled }) => {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'blog', label: 'Blog' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'faq', label: 'FAQ' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button onClick={() => navigateToPage('home')} className="flex-shrink-0 font-bold text-2xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent cursor-pointer">
            IT Services
          </button>
          <div className="hidden md:flex space-x-1">
            {navItems.map(page => (
              <button key={page.id} onClick={() => navigateToPage(page.id)} className={`px-4 py-2 rounded-lg transition-colors duration-300 hover:text-purple-400 ${currentPage === page.id ? 'text-purple-400 bg-purple-600/20' : 'text-gray-300'}`}>
                {page.label}
              </button>
            ))}
          </div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-gray-900/95 backdrop-blur-sm">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map(page => (
              <button key={page.id} onClick={() => navigateToPage(page.id)} className="block w-full text-left px-3 py-2 text-gray-300 hover:text-purple-400 hover:bg-gray-800 rounded-md transition-colors">
                {page.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
