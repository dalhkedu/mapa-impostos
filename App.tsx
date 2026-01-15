
import React, { useState, useEffect, useMemo } from 'react';
import { Sphere, Category, Tax, ReformStatus } from './types';
import { TAX_DATA } from './data/taxData';
import Header from './components/Header';
import Hero from './components/Hero';
import Impostometro from './components/Impostometro';
import SphereTabs from './components/SphereTabs';
import TaxExplorer from './components/TaxExplorer';
import ReformSection from './components/ReformSection';
import Simulator from './components/Simulator';
import InternationalComparison from './components/InternationalComparison';
import Glossary from './components/Glossary';
import Charts from './components/Charts';
import AISearch from './components/AISearch';
import DailyTip from './components/DailyTip';
import SocialInvestment from './components/SocialInvestment';
import PrivatizationGuide from './components/PrivatizationGuide';
import IncomeImpactComparison from './components/IncomeImpactComparison';
import SupplyChainVisual from './components/SupplyChainVisual';
import CountryVsCompany from './components/CountryVsCompany';
import AdUnit from './components/AdUnit';

const App: React.FC = () => {
  const [activeSphere, setActiveSphere] = useState<Sphere | 'TODOS'>('TODOS');
  const [activeCategory, setActiveCategory] = useState<Category | 'TODAS'>('TODAS');
  const [selectedTax, setSelectedTax] = useState<Tax | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const taxId = params.get('tax');
    if (taxId) {
      const tax = TAX_DATA.find(t => t.id === taxId);
      if (tax) {
        setSelectedTax(tax);
        const element = document.getElementById('transparencia');
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  }, []);

  const filteredTaxes = useMemo(() => {
    return TAX_DATA.filter(tax => {
      const matchesSphere = activeSphere === 'TODOS' || tax.sphere === activeSphere;
      const matchesCategory = activeCategory === 'TODAS' || tax.category === activeCategory;
      return matchesSphere && matchesCategory;
    });
  }, [activeSphere, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-grow">
        <Hero />
        
        <Impostometro />

        {/* Ad Unit: Top Leaderboard */}
        <div className="max-w-7xl mx-auto px-4 mt-8">
          <AdUnit format="leaderboard" />
        </div>

        <DailyTip />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <section id="transparencia" className="mb-16 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Mapa de Impostos 2026</h2>
                <p className="text-gray-600 mt-2">Navegue pelas esferas e entenda a destinação do seu dinheiro.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button 
                  onClick={() => setActiveCategory('TODAS')}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeCategory === 'TODAS' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  Todos
                </button>
                {Object.values(Category).map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition ${activeCategory === cat ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <SphereTabs activeSphere={activeSphere} setActiveSphere={setActiveSphere} />
            
            <TaxExplorer 
              taxes={filteredTaxes} 
              onSelectTax={setSelectedTax}
              selectedTaxId={selectedTax?.id}
            />
          </section>

          {/* Ad Unit: In-Feed between content blocks */}
          <AdUnit format="in-feed" className="mb-16" />

          <SupplyChainVisual />

          <CountryVsCompany />

          <IncomeImpactComparison />

          {/* Ad Unit: Mid-Page Rectangle for Desktop/Mobile */}
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-center my-16">
             <AdUnit format="rectangle" />
             <div className="max-w-md text-center lg:text-left">
                <h4 className="text-xl font-bold text-gray-900 mb-2">Transparência é Nosso Compromisso</h4>
                <p className="text-sm text-gray-500">Este portal é mantido através de parcerias e publicidade técnica. Nosso objetivo é levar educação fiscal gratuita a todos os brasileiros.</p>
             </div>
             <AdUnit format="rectangle" />
          </div>

          <SocialInvestment />

          <PrivatizationGuide />

          <section id="reforma" className="mb-16 scroll-mt-24">
            <ReformSection />
          </section>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <section id="graficos">
              <Charts />
            </section>
            <section id="simulador">
              <Simulator />
            </section>
          </div>

          <section id="comparativo" className="mb-16">
            <InternationalComparison />
          </section>

          {/* Ad Unit: Bottom Leaderboard */}
          <AdUnit format="leaderboard" className="mt-16" />
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-semibold mb-4">Brasil Transparente</p>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm">
            Um portal educativo independente para promover a cidadania fiscal e o entendimento do sistema tributário nacional no horizonte de 2026.
          </p>
          <div className="mt-8 pt-8 border-t border-gray-800 text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Portal Brasil Transparente. Dados ilustrativos baseados na Reforma Tributária (EC 132/2023).
          </div>
        </div>
      </footer>

      {selectedTax && (
        <TaxDetailModal tax={selectedTax} onClose={() => setSelectedTax(null)} />
      )}
      
      <Glossary />
      <AISearch />
    </div>
  );
};

interface TaxDetailModalProps {
  tax: Tax;
  onClose: () => void;
}

const TaxDetailModal: React.FC<TaxDetailModalProps> = ({ tax, onClose }) => {
  const isSignificantChange = 
    tax.reformStatus === ReformStatus.EXTINTO || 
    tax.reformStatus === ReformStatus.FUNDIDO || 
    tax.reformStatus === ReformStatus.NOVO;

  const handleReformClick = () => {
    onClose();
    setTimeout(() => {
      const element = document.getElementById('reforma');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const getHeaderClasses = (sphere: Sphere) => {
    switch(sphere) {
      case Sphere.FEDERAL: return 'bg-blue-50 border-blue-100';
      case Sphere.ESTADUAL: return 'bg-green-50 border-green-100';
      case Sphere.MUNICIPAL: return 'bg-yellow-50 border-yellow-100';
      default: return 'bg-gray-50 border-gray-100';
    }
  };

  const getIconClasses = (sphere: Sphere) => {
    switch(sphere) {
      case Sphere.FEDERAL: return 'bg-blue-600 text-white';
      case Sphere.ESTADUAL: return 'bg-green-600 text-white';
      case Sphere.MUNICIPAL: return 'bg-yellow-500 text-white';
      default: return 'bg-gray-600 text-white';
    }
  };

  const getSphereBadgeColor = (sphere: Sphere) => {
    switch(sphere) {
      case Sphere.FEDERAL: return 'bg-blue-500';
      case Sphere.ESTADUAL: return 'bg-green-500';
      case Sphere.MUNICIPAL: return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto transform transition-all animate-in fade-in zoom-in duration-200">
        <div className={`p-6 border-b flex justify-between items-center ${getHeaderClasses(tax.sphere)}`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shadow-inner ${getIconClasses(tax.sphere)}`}>
              <i className={`fa-solid ${tax.icon}`}></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{tax.acronym}</h3>
              <p className="text-sm text-gray-600">{tax.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl p-2 transition-transform hover:scale-110">&times;</button>
        </div>
        
        <div className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Responsabilidade Arrecadatória</h4>
              <p className="flex items-center gap-2 font-black text-gray-800">
                <span className={`w-3 h-3 rounded-full ${getSphereBadgeColor(tax.sphere)}`}></span>
                Esfera {tax.sphere}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Status na Reforma</h4>
              {isSignificantChange ? (
                <button 
                  onClick={handleReformClick}
                  className={`group relative px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-2 hover:scale-105 active:scale-95 ${
                    tax.reformStatus === ReformStatus.EXTINTO ? 'bg-red-100 text-red-700 hover:bg-red-200' :
                    tax.reformStatus === ReformStatus.FUNDIDO ? 'bg-purple-100 text-purple-700 hover:bg-purple-200' :
                    'bg-blue-100 text-blue-700 hover:bg-blue-200'
                  }`}
                  title="Clique para saber mais na seção de Reforma"
                >
                  {tax.reformStatus}
                  <i className="fa-solid fa-arrow-right text-[10px] group-hover:translate-x-1 transition-transform"></i>
                  <span className="absolute -bottom-6 left-0 w-full text-center text-[8px] font-black text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">Ver Detalhes</span>
                </button>
              ) : (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                  {tax.reformStatus}
                </span>
              )}
            </div>
          </div>

          <hr className="border-gray-100" />

          <div>
            <h4 className="text-sm font-bold text-indigo-600 mb-2">Sobre o Imposto</h4>
            <p className="text-gray-700 text-sm leading-relaxed">{tax.description}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-indigo-600 mb-2">Histórico & Criação</h4>
            <p className="text-gray-700 text-sm leading-relaxed">{tax.history}</p>
            <p className="text-xs text-gray-400 mt-1 italic">Responsável: {tax.creator}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-indigo-600 mb-2">Fato Gerador</h4>
            <p className="text-gray-700 text-sm leading-relaxed">{tax.event}</p>
          </div>

          <div>
            <h4 className="text-sm font-bold text-indigo-600 mb-2">Para onde vai o dinheiro?</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {tax.destination.map((dest, i) => (
                <span key={i} className={`px-3 py-1 bg-white border rounded-lg text-xs font-medium ${
                  tax.sphere === Sphere.FEDERAL ? 'border-blue-100 text-blue-700' :
                  tax.sphere === Sphere.ESTADUAL ? 'border-green-100 text-green-700' :
                  'border-yellow-200 text-yellow-700'
                }`}>
                  {dest}
                </span>
              ))}
            </div>
          </div>

          {tax.curiosity && (
            <div className="bg-amber-50 p-4 rounded-xl border border-amber-100">
              <div className="flex items-center gap-2 text-amber-800 font-bold text-sm mb-1">
                <i className="fa-solid fa-lightbulb"></i>
                Você sabia?
              </div>
              <p className="text-amber-900 text-sm italic">"{tax.curiosity}"</p>
            </div>
          )}
        </div>
        
        <div className="p-6 border-t bg-gray-50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-8 py-2.5 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition active:scale-95 shadow-md"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
