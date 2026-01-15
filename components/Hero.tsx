
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="bg-gradient-to-b from-white to-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
          O Mapa dos Impostos do <span className="text-indigo-600">Brasil em 2026</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 leading-relaxed">
          O portal que traduz o sistema tributário para o cidadão. Saiba o que você paga, 
          quem arrecada e como as mudanças da Reforma Tributária impactam o seu bolso.
        </p>
        
        <div className="flex justify-center gap-6">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-indigo-600 mb-2 border border-indigo-50">
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Seguro</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-indigo-600 mb-2 border border-indigo-50">
              <i className="fa-solid fa-eye"></i>
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Transparente</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-indigo-600 mb-2 border border-indigo-50">
              <i className="fa-solid fa-graduation-cap"></i>
            </div>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Educativo</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
