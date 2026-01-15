
import React, { useMemo } from 'react';
import { TAX_DATA } from '../data/taxData';

const DailyTip: React.FC = () => {
  // Filter taxes that actually have a curiosity field
  const curiosities = useMemo(() => TAX_DATA.filter(tax => !!tax.curiosity), []);
  
  // Select a random one on each load
  const randomTip = useMemo(() => {
    if (curiosities.length === 0) return null;
    const index = Math.floor(Math.random() * curiosities.length);
    return curiosities[index];
  }, [curiosities]);

  if (!randomTip) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
      <div className="relative overflow-hidden bg-amber-50 border border-amber-100 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 shadow-sm">
        {/* Decorative element */}
        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-amber-100 rounded-full opacity-50 blur-2xl"></div>
        
        <div className="flex-shrink-0 w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-amber-200">
          <i className="fa-solid fa-lightbulb animate-pulse"></i>
        </div>
        
        <div className="flex-grow text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
            <span className="px-3 py-1 bg-amber-200 text-amber-800 text-[10px] font-bold uppercase tracking-widest rounded-full">
              Dica do Dia
            </span>
            <span className="text-xs text-amber-600 font-medium">Relacionado a: {randomTip.acronym}</span>
          </div>
          <h3 className="text-xl font-bold text-amber-900 mb-1 leading-tight">
            Você sabia?
          </h3>
          <p className="text-amber-800/80 italic leading-relaxed">
            "{randomTip.curiosity}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default DailyTip;
