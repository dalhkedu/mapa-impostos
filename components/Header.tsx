
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-2' : 'bg-white py-4'
    } border-b border-gray-100`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 items-center">
          {/* Logo & Título */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="bg-indigo-600 text-white w-10 h-10 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-landmark text-lg"></i>
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-black leading-none bg-clip-text text-transparent bg-gradient-to-r from-indigo-700 to-blue-600">
                BRASIL
              </span>
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-gray-400 leading-none">
                TRANSPARENTE
              </span>
            </div>
          </a>
          
          {/* Ações à Direita - Removido o menu de navegação central */}
          <div className="flex items-center gap-4">
             <div className="hidden sm:flex items-center gap-2 text-[10px] font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full uppercase tracking-tighter">
                <i className="fa-solid fa-check-double"></i>
                Portal Único 2026
             </div>
             <button className="flex items-center gap-2 text-sm font-bold bg-indigo-600 text-white px-5 py-2.5 rounded-xl hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-100 transition-all active:scale-95">
              <i className="fa-solid fa-circle-info"></i>
              <span className="hidden xs:inline">Guia do Cidadão</span>
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
