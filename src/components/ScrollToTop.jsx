import React from 'react';
import { ArrowUp } from 'lucide-react';

const ScrollToTop = ({ showScrollTop, scrollToTop }) => {
  if (!showScrollTop) return null;
  
  return (
    <button 
      onClick={scrollToTop} 
      className="fixed bottom-8 right-8 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110 animate-fadeIn z-40" 
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-6 h-6" />
    </button>
  );
};

export default ScrollToTop;
