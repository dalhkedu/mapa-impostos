
import React from 'react';
import { Tax, Sphere, ReformStatus } from '../types';

interface TaxExplorerProps {
  taxes: Tax[];
  onSelectTax: (tax: Tax) => void;
  selectedTaxId?: string;
}

const TaxExplorer: React.FC<TaxExplorerProps> = ({ taxes, onSelectTax, selectedTaxId }) => {
  const counts = {
    total: taxes.length,
    federal: taxes.filter(t => t.sphere === Sphere.FEDERAL).length,
    state: taxes.filter(t => t.sphere === Sphere.ESTADUAL).length,
    municipal: taxes.filter(t => t.sphere === Sphere.MUNICIPAL).length,
  };

  const handleShare = (e: React.MouseEvent, tax: Tax) => {
    e.stopPropagation();
    const url = new URL(window.location.href);
    url.searchParams.set('tax', tax.id);
    const shareUrl = url.toString();
    if (navigator.share) {
      navigator.share({ title: `Brasil Transparente: ${tax.acronym}`, url: shareUrl }).catch(console.error);
    } else {
      navigator.clipboard.writeText(shareUrl).then(() => alert('Link copiado!'));
    }
  };

  const getSphereClasses = (sphere: Sphere, isSelected: boolean) => {
    if (isSelected) return 'border-indigo-600 bg-indigo-50/50';
    switch(sphere) {
      case Sphere.FEDERAL: return 'border-blue-100 hover:border-blue-400 bg-white';
      case Sphere.ESTADUAL: return 'border-green-100 hover:border-green-400 bg-white';
      case Sphere.MUNICIPAL: return 'border-yellow-200 hover:border-yellow-400 bg-white';
      default: return 'border-gray-100 hover:border-indigo-200 bg-white';
    }
  };

  const getSphereIconClasses = (sphere: Sphere, isSelected: boolean) => {
    if (isSelected) return 'bg-indigo-600 text-white';
    switch(sphere) {
      case Sphere.FEDERAL: return 'bg-blue-50 text-blue-600';
      case Sphere.ESTADUAL: return 'bg-green-50 text-green-600';
      case Sphere.MUNICIPAL: return 'bg-yellow-50 text-yellow-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="space-y-8">
      {/* Censo Tributário Header */}
      <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-wrap gap-6 items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="bg-indigo-600 text-white w-12 h-12 rounded-2xl flex items-center justify-center text-xl shadow-lg shadow-indigo-100">
               <i className="fa-solid fa-list-check"></i>
            </div>
            <div>
               <h3 className="font-black text-gray-900 leading-tight">Censo Tributário</h3>
               <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Total no Painel: {counts.total}</p>
            </div>
         </div>
         <div className="flex flex-wrap gap-4">
            <div className="flex flex-col items-center px-4 py-2 bg-blue-50 rounded-xl border border-blue-100">
               <span className="text-xl font-black text-blue-600">{counts.federal}</span>
               <span className="text-[8px] font-bold text-blue-400 uppercase tracking-tighter">Federais</span>
            </div>
            <div className="flex flex-col items-center px-4 py-2 bg-green-50 rounded-xl border border-green-100">
               <span className="text-xl font-black text-green-600">{counts.state}</span>
               <span className="text-[8px] font-bold text-green-400 uppercase tracking-tighter">Estaduais</span>
            </div>
            <div className="flex flex-col items-center px-4 py-2 bg-yellow-50 rounded-xl border border-yellow-100">
               <span className="text-xl font-black text-yellow-600">{counts.municipal}</span>
               <span className="text-[8px] font-bold text-yellow-400 uppercase tracking-tighter">Municipais</span>
            </div>
         </div>
         <div className="hidden md:block max-w-[250px] text-[10px] text-gray-400 leading-relaxed italic border-l pl-4">
            "Existem mais de 90 tributos no Brasil. Este portal lista os principais que afetam diretamente o seu cotidiano."
         </div>
      </div>

      {taxes.length === 0 ? (
        <div className="py-20 text-center">
          <div className="text-gray-300 text-6xl mb-4">
            <i className="fa-solid fa-file-circle-xmark"></i>
          </div>
          <h3 className="text-xl font-bold text-gray-900">Nenhum tributo encontrado</h3>
          <p className="text-gray-500">Tente buscar por termos diferentes.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {taxes.map((tax) => {
            const isSelected = selectedTaxId === tax.id;
            return (
              <div 
                key={tax.id}
                onClick={() => onSelectTax(tax)}
                className={`group cursor-pointer rounded-2xl border-2 p-6 transition-all transform duration-300 flex flex-col relative shadow-sm hover:shadow-xl hover:-translate-y-1 ${getSphereClasses(tax.sphere, isSelected)} ${
                  isSelected ? 'shadow-2xl ring-4 ring-indigo-100 -translate-y-2 z-10' : ''
                }`}
              >
                <button
                  onClick={(e) => handleShare(e, tax)}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-50 text-gray-400 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors z-20"
                >
                  <i className="fa-solid fa-share-nodes text-xs"></i>
                </button>
                
                <div className="flex justify-between items-start mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition group-hover:scale-110 shadow-sm ${getSphereIconClasses(tax.sphere, isSelected)}`}>
                    <i className={`fa-solid ${tax.icon}`}></i>
                  </div>
                  <div className="pr-8">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                      isSelected ? 'bg-indigo-100 text-indigo-700' :
                      tax.reformStatus === ReformStatus.EXTINTO ? 'bg-red-50 text-red-600' :
                      tax.reformStatus === ReformStatus.FUNDIDO ? 'bg-purple-50 text-purple-600' :
                      tax.reformStatus === ReformStatus.NOVO ? 'bg-indigo-50 text-indigo-600' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {tax.reformStatus}
                    </span>
                  </div>
                </div>

                <h3 className={`text-lg font-bold mb-1 leading-tight transition ${isSelected ? 'text-indigo-800' : 'text-gray-900 group-hover:text-indigo-600'}`}>
                  {tax.acronym}
                </h3>
                <p className={`text-xs font-black mb-3 uppercase tracking-widest ${
                  isSelected ? 'text-indigo-500' : 
                  tax.sphere === Sphere.FEDERAL ? 'text-blue-600' :
                  tax.sphere === Sphere.ESTADUAL ? 'text-green-600' : 'text-yellow-600'
                }`}>
                  {tax.sphere}
                </p>
                
                <p className={`text-sm line-clamp-2 mb-6 flex-grow transition ${isSelected ? 'text-indigo-900/80' : 'text-gray-600'}`}>
                  {tax.description}
                </p>

                <div className={`pt-4 border-t flex items-center justify-between ${isSelected ? 'border-indigo-200' : 'border-gray-50'}`}>
                  <span className={`text-xs font-bold uppercase tracking-tighter ${isSelected ? 'text-indigo-700' : 'text-gray-400 group-hover:text-indigo-600'}`}>
                    Detalhes
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isSelected ? 'bg-indigo-600 text-white rotate-90' : 'bg-gray-50 text-gray-400 group-hover:bg-indigo-50 group-hover:text-indigo-600 translate-x-0 group-hover:translate-x-1'}`}>
                    <i className="fa-solid fa-chevron-right text-[10px]"></i>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TaxExplorer;
