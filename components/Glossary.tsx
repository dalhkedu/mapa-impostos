
import React, { useState } from 'react';
import { GLOSSARY_DATA } from '../data/taxData';

const Glossary: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-40 bg-gray-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition flex items-center gap-3 border-2 border-indigo-500"
      >
        <i className="fa-solid fa-book-open"></i>
        <span className="hidden sm:inline font-bold text-xs uppercase tracking-widest">Glossário Fiscal</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[70vh] flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-gray-900 text-white rounded-t-2xl">
              <h3 className="text-xl font-bold flex items-center gap-2">
                 <i className="fa-solid fa-graduation-cap"></i>
                 Dicionário do Cidadão
              </h3>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white">&times;</button>
            </div>
            
            <div className="p-6 overflow-y-auto space-y-4">
              {GLOSSARY_DATA.map((item, i) => (
                <div key={i} className="group p-3 rounded-xl hover:bg-indigo-50 transition border border-transparent hover:border-indigo-100">
                  <h4 className="font-bold text-indigo-600 mb-1">{item.term}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{item.definition}</p>
                </div>
              ))}
            </div>

            <div className="p-4 border-t bg-gray-50 rounded-b-2xl">
              <button 
                onClick={() => setIsOpen(false)}
                className="w-full py-3 bg-gray-800 text-white rounded-xl font-bold hover:bg-gray-700 transition"
              >
                Entendi!
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Glossary;
