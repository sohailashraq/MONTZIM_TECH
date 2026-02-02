import React, { useState, useEffect } from 'react';
    import { ChevronUp } from 'lucide-react';
    
    const ScrollToTop = () => {
      const [isVisible, setIsVisible] = useState(false);
    
      useEffect(() => {
        const toggleVisibility = () => setIsVisible(window.scrollY > 300);
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
      }, []);
    
      return (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`fixed bottom-8 left-8 p-4 bg-gold-500 text-obsidian-900 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.5)] z-40 transition-all duration-300 transform hover:-translate-y-1 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
        >
          <ChevronUp size={24} />
        </button>
      );
    };
    
    export default ScrollToTop;