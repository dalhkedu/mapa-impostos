
import React from 'react';

interface SalaryProfile {
  id: string;
  label: string;
  salary: number;
  consumptionTax: number; // % da renda em consumo
  incomeTax: number; // % da renda em IRPF
  proposedTax?: number; // % de imposto proposto (Super Ricos)
  description: string;
  lifestyle: string;
  icon: string;
  isSpecial?: boolean;
}

const profiles: SalaryProfile[] = [
  {
    id: 'minimo',
    label: '1 Salário Mínimo',
    salary: 1412,
    consumptionTax: 26,
    incomeTax: 0,
    icon: 'fa-person-digging',
    description: '100% da renda vai para sobrevivência.',
    lifestyle: 'O peso do imposto está no prato. Como ele consome tudo o que ganha, paga o máximo de imposto sobre consumo proporcionalmente.'
  },
  {
    id: 'classe-media',
    label: 'Média Brasil (R$ 5k)',
    salary: 5000,
    consumptionTax: 18,
    incomeTax: 8,
    icon: 'fa-laptop-code',
    description: 'Classe média que sustenta o IRPF.',
    lifestyle: 'Paga IRPF no contracheque e ainda gasta muito com consumo. É o perfil que mais sente a "mordida" direta e indireta.'
  },
  {
    id: 'politico',
    label: 'Deputado / Senador',
    salary: 44000,
    consumptionTax: 3, // O gasto em mercado/energia é minúsculo frente a 44k
    incomeTax: 27.5,
    icon: 'fa-building-columns',
    isSpecial: true,
    description: 'Elite do funcionalismo federal.',
    lifestyle: 'Embora pague a alíquota máxima de IR, o custo de vida básico não afeta seu patrimônio. Sobram 70% para investir ou poupar.'
  },
  {
    id: 'super-rico',
    label: 'Super Rico (R$ 500k+)',
    salary: 500000,
    consumptionTax: 0.5,
    incomeTax: 7, // Frequentemente baixa devido a dividendos isentos
    proposedTax: 15,
    icon: 'fa-crown',
    isSpecial: true,
    description: 'Viver de Renda e Capital.',
    lifestyle: 'Hoje, quem vive de dividendos paga menos imposto real que um professor. O projeto de taxação quer corrigir essa distorção.'
  }
];

const IncomeImpactComparison: React.FC = () => {
  return (
    <section className="py-16 bg-white rounded-3xl border border-gray-100 shadow-sm mt-12 overflow-hidden">
      <div className="px-8 mb-12">
        <div className="flex items-center gap-3 mb-4">
           <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center text-2xl">
              <i className="fa-solid fa-users-viewfinder"></i>
           </div>
           <div>
              <h2 className="text-3xl font-black text-gray-900">A Pirâmide da Injustiça</h2>
              <p className="text-gray-500 text-sm">Compare quanto cada classe realmente entrega para o Estado.</p>
           </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-red-50 p-6 rounded-2xl border border-red-100 text-red-800 text-sm leading-relaxed">
             <strong>Regressividade (Base):</strong> Quem ganha pouco gasta tudo em comida e luz, pagando muito imposto embutido.
          </div>
          <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100 text-purple-800 text-sm leading-relaxed">
             <strong>Taxação de Grandes Fortunas:</strong> Propostas visam tributar lucros e dividendos (hoje isentos) para aliviar o imposto no consumo dos mais pobres.
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-8">
        {profiles.map((profile) => {
          const consumptionVal = (profile.salary * profile.consumptionTax) / 100;
          const incomeTaxVal = (profile.salary * profile.incomeTax) / 100;
          const proposedVal = profile.proposedTax ? (profile.salary * profile.proposedTax) / 100 : 0;
          const totalTax = profile.consumptionTax + profile.incomeTax + (profile.proposedTax || 0);
          const remaining = 100 - totalTax;

          return (
            <div key={profile.id} className={`flex flex-col h-full p-4 rounded-3xl border-2 transition-all ${profile.isSpecial ? 'bg-gray-50 border-indigo-100 shadow-lg' : 'border-transparent'}`}>
              <div className="mb-6 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${profile.isSpecial ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                  <i className={`fa-solid ${profile.icon}`}></i>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900 leading-tight">{profile.label}</h4>
                  <p className="text-lg font-black text-indigo-600">
                    {profile.salary > 100000 ? 'R$ 500k+' : new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(profile.salary)}
                  </p>
                </div>
              </div>

              {/* Stacked Bar Visual */}
              <div className="w-full h-80 bg-white rounded-2xl overflow-hidden flex flex-col-reverse shadow-inner border border-gray-200">
                <div 
                  className="bg-green-500 transition-all duration-1000 flex items-center justify-center text-[9px] text-white font-bold"
                  style={{ height: `${remaining}%` }}
                >
                  {Math.round(remaining)}% SOBRA
                </div>
                <div 
                  className="bg-red-500 transition-all duration-1000 flex items-center justify-center text-[9px] text-white font-bold border-b border-red-400"
                  style={{ height: `${profile.consumptionTax}%` }}
                >
                  {profile.consumptionTax}% CONS.
                </div>
                <div 
                  className="bg-blue-600 transition-all duration-1000 flex items-center justify-center text-[9px] text-white font-bold border-b border-blue-500"
                  style={{ height: `${profile.incomeTax}%` }}
                >
                  {profile.incomeTax}% RENDA
                </div>
                {profile.proposedTax && (
                  <div 
                    className="bg-purple-600 transition-all duration-1000 flex items-center justify-center text-[9px] text-white font-bold border-b border-purple-500 animate-pulse"
                    style={{ height: `${profile.proposedTax}%` }}
                  >
                    +{profile.proposedTax}% PROPOSTO
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-3 flex-grow">
                <div className="flex justify-between text-[10px] font-bold border-b border-gray-100 pb-2">
                   <span className="text-gray-400 uppercase">Imposto Real Atual</span>
                   <span className={profile.id === 'minimo' ? 'text-red-600' : 'text-gray-800'}>
                    {profile.consumptionTax + profile.incomeTax}%
                   </span>
                </div>
                <p className="text-[11px] text-gray-600 leading-relaxed italic">
                  "{profile.lifestyle}"
                </p>
                <div className={`p-3 rounded-xl text-[9px] font-bold uppercase tracking-tighter ${profile.isSpecial ? 'bg-indigo-100 text-indigo-700' : 'bg-gray-100 text-gray-500'}`}>
                   <i className="fa-solid fa-circle-info mr-1"></i> {profile.description}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-12 mx-8 p-8 bg-indigo-900 rounded-3xl text-white relative overflow-hidden">
         <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="flex items-center gap-4">
              <div className="text-4xl text-amber-400">
                 <i className="fa-solid fa-hand-holding-dollar"></i>
              </div>
              <div>
                 <h4 className="text-xl font-bold">O Projeto "Super Ricos"</h4>
                 <p className="text-indigo-200 text-xs">Tributação de Lucros, Dividendos e Offshores.</p>
              </div>
            </div>
            <div className="text-sm text-gray-300 leading-relaxed col-span-1 md:col-span-2">
              Hoje, o Brasil é um dos únicos países da OCDE que não tributa dividendos na pessoa física (regra de 1995). 
              A proposta é taxar o topo da pirâmide para reduzir o imposto no consumo e na folha de salários, 
              tornando o sistema **Progressivo** (quem ganha mais, paga proporcionalmente mais).
            </div>
         </div>
      </div>
    </section>
  );
};

export default IncomeImpactComparison;
