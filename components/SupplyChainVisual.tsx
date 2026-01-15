
import React, { useState } from 'react';

interface Stage {
  id: string;
  title: string;
  icon: string;
  taxes: string[];
  description: string;
  impact: string;
  addedCost: number;
}

const stages: Stage[] = [
  {
    id: 'raw',
    title: 'Insumos',
    icon: 'fa-bolt',
    taxes: ['ICMS Energia', 'Royalties Mineração', 'PIS/COFINS Insumos'],
    description: 'Tudo começa com a extração de aço, borracha e o alto consumo de energia elétrica.',
    impact: 'A energia no Brasil tem uma das maiores cargas tributárias do mundo, encarecendo o produto antes mesmo dele existir.',
    addedCost: 12
  },
  {
    id: 'import',
    title: 'Tecnologia',
    icon: 'fa-microchip',
    taxes: ['II (Importação)', 'IOF Câmbio', 'Software Royalties'],
    description: 'Chips, sensores e softwares de robôs da linha de montagem costumam vir de fora.',
    impact: 'O Imposto de Importação protege a indústria nacional, mas encarece a tecnologia necessária para produzir carros modernos.',
    addedCost: 15
  },
  {
    id: 'labor',
    title: 'Trabalho',
    icon: 'fa-helmet-safety',
    taxes: ['INSS Patronal', 'FGTS', 'RAT / Sistema S'],
    description: 'O custo de manter engenheiros e operários na fábrica.',
    impact: 'Para cada R$ 1.000 pagos ao trabalhador, a empresa desembolsa quase R$ 1.800 em tributos e encargos sociais.',
    addedCost: 18
  },
  {
    id: 'factory',
    title: 'Fábrica',
    icon: 'fa-industry',
    taxes: ['IPI (Industrializados)', 'IRPJ', 'CSLL Lucro'],
    description: 'A transformação das peças em um automóvel pronto.',
    impact: 'Aqui incide o IPI, um imposto que varia conforme a potência e o tipo de combustível do veículo.',
    addedCost: 20
  },
  {
    id: 'logistics',
    title: 'Logística',
    icon: 'fa-truck-fast',
    taxes: ['IBS/CBS sobre Frete', 'ICMS Combustíveis'],
    description: 'O transporte da fábrica até as concessionárias em todo o país.',
    impact: 'O custo Brasil: estradas precárias e impostos sobre o diesel elevam o valor final de cada unidade transportada.',
    addedCost: 8
  },
  {
    id: 'sale',
    title: 'Venda',
    icon: 'fa-shop',
    taxes: ['IBS (Estadual/Mun)', 'CBS (Federal)', 'Margem com Impostos'],
    description: 'A última etapa: o lucro da loja e a nota fiscal para o cliente.',
    impact: 'Na Reforma Tributária 2026, o IVA Dual (IBS+CBS) unifica as taxas de consumo para dar transparência ao comprador.',
    addedCost: 27
  }
];

const SupplyChainVisual: React.FC = () => {
  const [activeStage, setActiveStage] = useState<string>(stages[0].id);

  const currentStage = stages.find(s => s.id === activeStage)!;
  const cumulativeTax = stages
    .slice(0, stages.findIndex(s => s.id === activeStage) + 1)
    .reduce((acc, curr) => acc + curr.addedCost, 0);

  return (
    <section className="py-16 bg-gray-50 rounded-3xl border border-gray-200 mt-12 overflow-hidden shadow-inner">
      <div className="px-6 md:px-8 mb-10 text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">A Jornada do Preço Final</h2>
        <p className="text-gray-600 max-w-2xl text-sm md:text-base">
          Entenda como um carro de <strong>R$ 100.000</strong> acumula impostos em cada estação da "fábrica Brasil".
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 px-4 md:px-8">
        {/* Visual Pipeline */}
        <div className="lg:w-2/3 flex flex-col justify-between">
          <div className="relative flex items-center justify-between py-12 before:absolute before:h-1 md:before:h-2 before:w-full before:bg-gray-200 before:z-0">
            {stages.map((stage, index) => (
              <div 
                key={stage.id} 
                className="relative z-10 flex flex-col items-center group cursor-pointer"
                onClick={() => setActiveStage(stage.id)}
              >
                {/* Tooltip para Mobile / Hover */}
                <div className={`absolute -top-10 scale-90 md:scale-100 whitespace-nowrap bg-gray-900 text-white px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all duration-300 pointer-events-none shadow-xl ${
                  activeStage === stage.id ? 'opacity-100 -translate-y-2' : 'opacity-0 translate-y-0 group-hover:opacity-100 group-hover:-translate-y-2'
                }`}>
                  {stage.title}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-gray-900"></div>
                </div>

                <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center text-base md:text-xl transition-all duration-300 border-2 md:border-4 ${
                  activeStage === stage.id 
                    ? 'bg-indigo-600 text-white border-white scale-110 md:scale-125 shadow-xl shadow-indigo-200' 
                    : 'bg-white text-gray-400 border-gray-100 hover:border-indigo-200 group-hover:text-indigo-600'
                }`}>
                  <i className={`fa-solid ${stage.icon}`}></i>
                </div>
                
                {/* Connector pulse (apenas desktop para não poluir mobile) */}
                {index < stages.length - 1 && (
                   <div className="absolute left-full w-full h-1 bg-indigo-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform hidden md:block"></div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-16 bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-50"></div>
             
             <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start relative z-10">
                <div className="flex-grow w-full">
                   <div className="flex items-center gap-3 mb-4">
                      <div className="bg-indigo-100 text-indigo-600 px-3 py-1 rounded-lg text-[10px] font-black uppercase">
                        Estágio: {currentStage.title}
                      </div>
                   </div>
                   <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 leading-tight">{currentStage.description}</h3>
                   <p className="text-xs md:text-sm text-gray-600 leading-relaxed mb-6">{currentStage.impact}</p>
                   
                   <div className="flex flex-wrap gap-2">
                      {currentStage.taxes.map(tax => (
                        <span key={tax} className="bg-red-50 text-red-700 px-2 py-1 md:px-3 md:py-1.5 rounded-xl text-[9px] md:text-[10px] font-bold border border-red-100 flex items-center gap-2">
                           <i className="fa-solid fa-receipt opacity-50"></i>
                           {tax}
                        </span>
                      ))}
                   </div>
                </div>

                <div className="w-full md:w-64 bg-gray-900 p-5 md:p-6 rounded-2xl text-white shrink-0">
                   <span className="text-[9px] md:text-[10px] font-bold text-gray-500 uppercase tracking-widest block mb-4">Taxação Acumulada</span>
                   <div className="text-3xl md:text-4xl font-black text-amber-400 mb-1">
                      {cumulativeTax}%
                   </div>
                   <div className="w-full h-1.5 md:h-2 bg-gray-800 rounded-full mb-4 overflow-hidden">
                      <div 
                        className="h-full bg-amber-400 transition-all duration-1000" 
                        style={{ width: `${cumulativeTax}%` }}
                      ></div>
                   </div>
                   <p className="text-[9px] md:text-[10px] text-gray-400 leading-tight">
                     Até aqui, {cumulativeTax}% do valor do carro já foi revertido em tributos e encargos.
                   </p>
                </div>
             </div>
          </div>
        </div>

        {/* Info Panel */}
        <div className="lg:w-1/3 space-y-4">
           <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
              <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                 <i className="fa-solid fa-calculator text-indigo-600"></i>
                 Anatomia do Preço
              </h4>
              <div className="space-y-3">
                 <div className="flex justify-between items-center text-xs md:text-sm">
                    <span className="text-gray-500">Custo de Produção Real</span>
                    <span className="font-bold">R$ 52.000</span>
                 </div>
                 <div className="flex justify-between items-center text-xs md:text-sm">
                    <span className="text-gray-500">Impostos Totais (48%)</span>
                    <span className="font-bold text-red-600">R$ 48.000</span>
                 </div>
                 <div className="pt-3 border-t flex justify-between items-center">
                    <span className="text-sm md:text-base font-black">Preço na Prateleira</span>
                    <span className="text-base md:text-lg font-black text-indigo-600">R$ 100.000</span>
                 </div>
              </div>
           </div>

           <div className="bg-indigo-600 p-6 rounded-3xl text-white shadow-lg">
              <h4 className="font-bold mb-2 flex items-center gap-2 text-sm md:text-base">
                 <i className="fa-solid fa-circle-info"></i>
                 Por que é assim?
              </h4>
              <p className="text-[10px] md:text-xs text-indigo-100 leading-relaxed">
                 O Brasil tributa a <strong>Cadeia Produtiva</strong> em cascata. Mesmo que a Reforma 2026 reduza o efeito dominó, os impostos embutidos em cada estágio de fabricação e energia compõem quase metade do valor.
              </p>
           </div>
        </div>
      </div>
    </section>
  );
};

export default SupplyChainVisual;
