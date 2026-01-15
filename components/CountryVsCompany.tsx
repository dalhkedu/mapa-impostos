
import React, { useState } from 'react';

interface ComparisonPoint {
  title: string;
  company: {
    label: string;
    description: string;
    icon: string;
  };
  state: {
    label: string;
    description: string;
    icon: string;
  };
}

const points: ComparisonPoint[] = [
  {
    title: "Objetivo Final",
    company: {
      label: "Lucro e Dividendos",
      description: "Uma empresa existe para gerar riqueza aos seus acionistas. Se um produto não dá lucro, ele é descontinuado.",
      icon: "fa-chart-line"
    },
    state: {
      label: "Bem-Estar Social",
      description: "O Estado existe para garantir direitos (saúde, segurança, educação). O sucesso é medido pelo IDH, não pelo saldo bancário.",
      icon: "fa-scale-balanced"
    }
  },
  {
    title: "Gestão de 'Clientes'",
    company: {
      label: "Público-Alvo",
      description: "Empresas escolhem quem atender. Elas podem abandonar mercados pobres ou pouco lucrativos.",
      icon: "fa-user-check"
    },
    state: {
      label: "Cidadania Universal",
      description: "O Estado é obrigado a atender a todos, inclusive nas regiões mais remotas e pobres onde não há lucro possível.",
      icon: "fa-users-rectangle"
    },
  },
  {
    title: "Soberania Monetária",
    company: {
      label: "Usuária de Moeda",
      description: "Uma empresa precisa ganhar dinheiro antes de gastar. Se acabar o caixa, ela vai à falência.",
      icon: "fa-piggy-bank"
    },
    state: {
      label: "Emissor da Moeda",
      description: "Países soberanos emitem sua própria moeda. O limite do gasto público é a inflação e a capacidade produtiva, não a falta de 'papel'.",
      icon: "fa-coins"
    }
  },
  {
    title: "O que é 'Prejuízo'?",
    company: {
      label: "Falha de Gestão",
      description: "Gastar mais do que arrecada é um erro que leva à morte da empresa.",
      icon: "fa-circle-xmark"
    },
    state: {
      label: "Investimento Social",
      description: "Uma escola pública 'dá prejuízo' financeiro, mas gera cidadãos produtivos que moverão a economia por décadas.",
      icon: "fa-heart-pulse"
    }
  }
];

const CountryVsCompany: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-16 mt-12 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-8 mb-10 text-center md:text-left">
        <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
          Conceito Macroeconômico
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-2">País não é Empresa</h2>
        <p className="text-gray-500 max-w-2xl">
          Por que tratar o governo como uma corporação privada é um erro técnico que ignora a função social do Estado.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row px-8 gap-8">
        <div className="lg:w-1/3 flex flex-col gap-2">
          {points.map((point, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`p-4 rounded-2xl text-left transition-all flex items-center justify-between border-2 ${
                activeIndex === idx 
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                : 'bg-gray-50 border-transparent text-gray-600 hover:border-indigo-100'
              }`}
            >
              <span className="font-bold text-sm">{point.title}</span>
              <i className={`fa-solid ${activeIndex === idx ? 'fa-chevron-right' : 'fa-lightbulb opacity-30'} text-xs`}></i>
            </button>
          ))}
          
          <div className="mt-6 p-6 bg-amber-50 rounded-2xl border border-amber-100">
             <h4 className="text-amber-800 font-bold text-xs uppercase mb-2">O Mito do CEO</h4>
             <p className="text-[11px] text-amber-700 leading-relaxed italic">
               "Um CEO pode demitir funcionários ineficientes; um governante não pode 'demitir' cidadãos pobres. A política é a arte de gerir conflitos e direitos, não apenas balanços."
             </p>
          </div>
        </div>

        <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-4 duration-500">
          {/* Lado Empresa */}
          <div className="bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-building"></i>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center text-xl text-gray-400">
                <i className={`fa-solid ${points[activeIndex].company.icon}`}></i>
              </div>
              <h3 className="text-lg font-bold text-gray-400">Lógica Corporativa</h3>
            </div>
            <h4 className="text-2xl font-black mb-4 text-white">
              {points[activeIndex].company.label}
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed">
              {points[activeIndex].company.description}
            </p>
          </div>

          {/* Lado Estado */}
          <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden group shadow-xl">
             <div className="absolute top-0 right-0 p-4 opacity-20 text-6xl group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-landmark"></i>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-xl text-white">
                <i className={`fa-solid ${points[activeIndex].state.icon}`}></i>
              </div>
              <h3 className="text-lg font-bold text-indigo-200">Lógica Pública</h3>
            </div>
            <h4 className="text-2xl font-black mb-4 text-white">
              {points[activeIndex].state.label}
            </h4>
            <p className="text-sm text-indigo-50 leading-relaxed">
              {points[activeIndex].state.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mx-8 mt-12 p-8 bg-gray-50 rounded-3xl border border-gray-100 flex flex-col md:flex-row items-center gap-8">
        <div className="text-4xl text-indigo-600">
          <i className="fa-solid fa-brain"></i>
        </div>
        <div className="flex-grow">
          <h4 className="font-bold text-gray-900 mb-1">A "Empresa" é apenas uma ferramenta do Estado</h4>
          <p className="text-xs text-gray-600 leading-relaxed">
            O setor privado é fundamental para gerar inovação e empregos, mas ele opera dentro de um ecossistema garantido pelo Estado. O Estado provê a infraestrutura, a justiça, a defesa e a moeda para que a empresa possa lucrar. Por isso, o gestor público deve focar na **estabilidade do sistema todo**, e não no lucro individual do governo.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CountryVsCompany;
