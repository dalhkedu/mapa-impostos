
import React, { useState } from 'react';

interface StrategicSector {
  id: string;
  title: string;
  why: string;
  risk: string;
  icon: string;
}

const sectors: StrategicSector[] = [
  {
    id: 'energy',
    title: 'Energia e Combustíveis',
    why: 'Sem energia, a indústria para e a segurança nacional é comprometida. É a base de todos os preços da economia.',
    risk: 'Em crises hídricas ou de guerra, o Estado precisa intervir com subsídios para evitar inflação galopante.',
    icon: 'fa-bolt-lightning'
  },
  {
    id: 'water',
    title: 'Saneamento e Água',
    why: 'É um monopólio natural. Não existem duas redes de esgoto na mesma rua. É uma questão de saúde pública primária.',
    risk: 'Se a empresa privada foca apenas no lucro, áreas pobres podem ser negligenciadas por falta de viabilidade financeira.',
    icon: 'fa-faucet-dotted'
  },
  {
    id: 'transport',
    title: 'Portos e Aeroportos',
    why: 'São as portas de entrada e saída da riqueza do país. Controlam o fluxo do comércio exterior.',
    risk: 'Privatizações mal modeladas podem criar gargalos logísticos que encarecem as exportações brasileiras.',
    icon: 'fa-anchor'
  },
  {
    id: 'banking',
    title: 'Bancos Públicos',
    why: 'Utilizados para injetar crédito na economia quando bancos privados se retraem em momentos de crise.',
    risk: 'O uso político pode gerar rombos bilionários que o Tesouro (você) terá que cobrir anos depois.',
    icon: 'fa-building-columns'
  }
];

const PrivatizationGuide: React.FC = () => {
  const [activeSector, setActiveSector] = useState(sectors[0].id);

  return (
    <section id="privatizacoes" className="py-20 border-t border-gray-200">
      <div className="mb-12 text-center md:text-left">
        <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-widest rounded-full mb-4">
          Soberania e Gestão Estratégica
        </span>
        <h2 className="text-3xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
          Setores Estratégicos: <br />O Dilema do <span className="text-amber-600">Controle</span>.
        </h2>
        <p className="text-gray-600 max-w-3xl text-sm md:text-base leading-relaxed">
          Setores estratégicos são aqueles cujos serviços são tão vitais que sua interrupção causaria um colapso na sociedade. Quando o Estado privatiza essas áreas, ele troca a <strong>gestão direta</strong> pela <strong>regulação contratual</strong>.
        </p>
      </div>

      {/* Grid de Setores */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-12">
        {sectors.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSector(s.id)}
            className={`p-6 rounded-3xl border-2 transition-all text-left flex flex-col gap-4 ${
              activeSector === s.id 
                ? 'bg-amber-600 border-amber-600 text-white shadow-xl scale-105 z-10' 
                : 'bg-white border-gray-100 text-gray-600 hover:border-amber-200'
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${activeSector === s.id ? 'bg-amber-500 text-white' : 'bg-amber-50 text-amber-600'}`}>
              <i className={`fa-solid ${s.icon}`}></i>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-2">{s.title}</h4>
              <p className={`text-[11px] leading-relaxed ${activeSector === s.id ? 'text-amber-50' : 'text-gray-500'}`}>
                {activeSector === s.id ? s.why : 'Clique para ver por que é estratégico'}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* Lado A: A Crise e o Resgate */}
        <div className="bg-gray-900 rounded-3xl p-8 text-white relative overflow-hidden">
          <div className="absolute -right-10 -top-10 text-9xl opacity-5">
            <i className="fa-solid fa-triangle-exclamation"></i>
          </div>
          <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-red-400">
            <i className="fa-solid fa-hand-holding-dollar"></i>
            Quem paga a conta no desastre?
          </h3>
          <div className="space-y-6">
            <p className="text-sm text-gray-400 leading-relaxed">
              O maior risco de privatizar setores estratégicos é a <strong>Socialização de Prejuízos</strong>. 
            </p>
            <div className="bg-gray-800 p-6 rounded-2xl border-l-4 border-red-500">
              <h4 className="font-bold text-white mb-2 text-sm">O Conceito: Lucros Privados, Dívidas Públicas</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Quando uma empresa privada de energia ou saneamento entra em colapso financeiro ou causa um desastre ambiental (ex: rompimento de barragens), o Estado frequentemente precisa intervir com bilhões do Tesouro Nacional. Como o serviço não pode parar, o governo "socorre" a empresa para salvar a população, assumindo dívidas que eram privadas.
              </p>
            </div>
            <ul className="space-y-3">
              <li className="flex gap-3 text-xs items-start">
                <i className="fa-solid fa-circle-exclamation text-red-500 mt-1"></i>
                <span><strong>Risco Moral:</strong> Sabendo que o Estado vai salvar em caso de colapso, empresas podem arriscar demais na busca por lucro.</span>
              </li>
              <li className="flex gap-3 text-xs items-start">
                <i className="fa-solid fa-circle-exclamation text-red-500 mt-1"></i>
                <span><strong>Subsídios Cruzados:</strong> O lucro da operação eficiente fica com acionistas; a despesa da crise fica com o pagador de impostos.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Lado B: Balanço Prós e Contras */}
        <div className="bg-white rounded-3xl border border-gray-100 p-8 shadow-sm">
           <h3 className="text-xl font-black mb-6 flex items-center gap-3 text-indigo-600">
            <i className="fa-solid fa-scale-balanced"></i>
            Balanço de Interesses
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-green-600 border-b pb-2">Vantagens (Prós)</h4>
              <ul className="space-y-3">
                <li className="flex gap-2 text-xs items-start">
                  <i className="fa-solid fa-circle-check text-green-500 mt-0.5"></i>
                  <span><strong>Eficiência Operacional:</strong> Decisões técnicas e rápidas, sem a lentidão da burocracia pública.</span>
                </li>
                <li className="flex gap-2 text-xs items-start">
                  <i className="fa-solid fa-circle-check text-green-500 mt-0.5"></i>
                  <span><strong>Capacidade de Investimento:</strong> Acesso a capital global para obras que o Estado, endividado, não poderia fazer.</span>
                </li>
                <li className="flex gap-2 text-xs items-start">
                  <i className="fa-solid fa-circle-check text-green-500 mt-0.5"></i>
                  <span><span>Fim do <strong>Cabide de Empregos</strong> e uso político da empresa.</span></span>
                </li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-red-600 border-b pb-2">Desvantagens (Contras)</h4>
              <ul className="space-y-3">
                <li className="flex gap-2 text-xs items-start">
                  <i className="fa-solid fa-circle-xmark text-red-500 mt-0.5"></i>
                  <span><strong>Perda de Soberania:</strong> O país perde o controle direto sobre preços e investimentos em áreas críticas.</span>
                </li>
                <li className="flex gap-2 text-xs items-start">
                  <i className="fa-solid fa-circle-xmark text-red-500 mt-0.5"></i>
                  <span><strong>Maximização de Tarifas:</strong> A busca pelo lucro pode levar a reajustes acima da inflação se a regulação for fraca.</span>
                </li>
                <li className="flex gap-2 text-xs items-start">
                  <i className="fa-solid fa-circle-xmark text-red-500 mt-0.5"></i>
                  <span><strong>Risco de Desinvestimento:</strong> Abandono de serviços em áreas pouco lucrativas (interior ou periferias).</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 flex flex-col md:flex-row items-center gap-8">
        <div className="w-16 h-16 bg-amber-500 rounded-2xl flex items-center justify-center text-3xl text-white shadow-lg shrink-0">
          <i className="fa-solid fa-gavel"></i>
        </div>
        <div className="flex-grow">
          <h4 className="text-xl font-black text-amber-900 mb-2">Conclusão Técnica</h4>
          <p className="text-sm text-amber-800 leading-relaxed">
            Privatizar um setor estratégico não significa que o Estado "se livrou" dele. Significa que o Estado mudou de função: de <strong>dono</strong> para <strong>vigilante</strong>. Se as agências reguladoras (ANEEL, ANP, ANA) forem fracas ou capturadas pelos interesses das empresas, o cidadão acaba pagando duas vezes: na tarifa mensal e no imposto usado para socorrer a empresa em crises.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PrivatizationGuide;
