
import React, { useState } from 'react';

interface FundingDetail {
  tax: string;
  role: string;
  history: string;
}

interface InvestmentItem {
  id: string;
  title: string;
  icon: string;
  color: string;
  bgColor: string;
  purpose: string;
  history: string;
  maintenance: string;
  details: FundingDetail[];
}

const SocialInvestment: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string | null>(null);

  const investments: InvestmentItem[] = [
    {
      id: 'sus',
      title: 'SUS - Saúde Universal',
      icon: 'fa-hand-holding-medical',
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      purpose: 'Garantir acesso integral, universal e gratuito à saúde para todos os brasileiros.',
      history: 'Criado pela Constituição de 1988, inspirado no modelo britânico (NHS). Antes dele, apenas quem contribuía para o INPS tinha direito a atendimento.',
      maintenance: 'O Governo Federal repassa verbas mensais via Fundo Nacional de Saúde, enquanto Municípios aplicam obrigatoriamente 15% de sua receita.',
      details: [
        {
          tax: 'CBS (Contribuição sobre Bens e Serviços)',
          role: 'Financia a Seguridade Social em nível federal, cobrindo hospitais de alta complexidade e centros de pesquisa.',
          history: 'Substitui o PIS e a COFINS, que historicamente nasceram com a missão exclusiva de financiar a previdência e a saúde pública.'
        },
        {
          tax: 'IBS (Imposto sobre Bens e Serviços)',
          role: 'Estados e Municípios devem destinar fatias obrigatórias (12% e 15% respectivamente) do IBS para a rede de saúde local.',
          history: 'Unifica o antigo repasse do ICMS e ISS, mantendo a regra de "mínimos constitucionais" para evitar desabastecimento em hospitais regionais.'
        }
      ]
    },
    {
      id: 'educacao',
      title: 'Escolas e Educação',
      icon: 'fa-graduation-cap',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      purpose: 'Promover o desenvolvimento humano, preparo para o exercício da cidadania e qualificação para o trabalho.',
      history: 'A obrigatoriedade de investimento mínimo foi consolidada na CF/88 para combater o analfabetismo histórico.',
      maintenance: 'Estados investem 25% de sua receita. O FUNDEB redistribui recursos para garantir que escolas de cidades pobres tenham o mesmo nível das ricas.',
      details: [
        {
          tax: 'IBS + Salário-Educação',
          role: 'O IBS compõe os 25% obrigatórios de Estados/Municípios. O Salário-Educação é uma contribuição social das empresas.',
          history: 'O Salário-Educação existe desde a década de 60 para que empresas auxiliassem no financiamento do ensino básico de seus empregados e dependentes.'
        },
        {
          tax: 'FUNDEB (Fundo Especial)',
          role: 'Um fundo contábil que usa 20% de vários impostos (agora centralizado via IBS) para pagar professores e reformar escolas.',
          history: 'Evoluiu do FUNDEF (1996) para o FUNDEB (2007), tornando-se permanente em 2020 para reduzir a desigualdade educacional entre regiões.'
        }
      ]
    },
    {
      id: 'infra',
      title: 'Vias, Praças e Infraestrutura',
      icon: 'fa-road',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      purpose: 'Zeladoria urbana, segurança no deslocamento e bem-estar da comunidade local.',
      history: 'A manutenção urbana evoluiu de simples calçamento para o conceito de "Cidade para Pessoas" e acessibilidade.',
      maintenance: 'Feita através de contratos de zeladoria urbana geridos pelas Prefeituras, financiados principalmente pela arrecadação municipal.',
      details: [
        {
          tax: 'IPTU',
          role: 'A principal fonte para iluminação, pavimentação de ruas, calçadas e manutenção de praças locais.',
          history: 'É um dos impostos mais antigos do Brasil (derivado da Décima Urbana do Império), focado na valorização do espaço comum da cidade.'
        },
        {
          tax: 'CIDE-Combustíveis',
          role: 'Encargo federal destinado especificamente a programas de infraestrutura de transportes e recuperação ambiental.',
          history: 'Criada em 2001 para garantir que o uso intensivo de vias (por carros e caminhões) gerasse recursos para sua própria manutenção e mitigação ambiental.'
        }
      ]
    }
  ];

  return (
    <section id="investimento-social" className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Para onde vai o seu dinheiro?</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          O imposto não termina no pagamento. Ele se transforma em serviços que garantem a vida em sociedade. Veja como cada encargo financia seu cotidiano.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {investments.map((item) => (
          <div key={item.id} className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300">
            <div className={`p-8 ${item.bgColor} flex flex-col items-center text-center relative`}>
              <div className={`w-16 h-16 ${item.color} bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm mb-4`}>
                <i className={`fa-solid ${item.icon}`}></i>
              </div>
              <h3 className="text-xl font-black text-gray-900">{item.title}</h3>
            </div>
            
            <div className="p-8 space-y-6 flex-grow">
              <div>
                <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-2">Finalidade</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{item.purpose}</p>
              </div>

              <div className="pt-4 border-t border-gray-50">
                <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4">Origem Detalhada das Verbas</h4>
                <div className="space-y-4">
                  {item.details.map((detail, idx) => (
                    <div key={idx} className="bg-gray-50 p-4 rounded-2xl border border-gray-100 group/item hover:bg-white hover:border-indigo-200 transition-colors">
                      <div className="flex items-center gap-2 mb-2">
                         <div className={`w-2 h-2 rounded-full ${item.color} animate-pulse`}></div>
                         <span className="text-xs font-bold text-gray-800">{detail.tax}</span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed mb-2">
                        <strong className="text-gray-900">Papel:</strong> {detail.role}
                      </p>
                      <p className="text-[10px] text-gray-400 italic bg-white/50 p-2 rounded-lg border border-gray-50 group-hover/item:border-indigo-50">
                        <strong className="text-gray-500 uppercase tracking-tighter not-italic mr-1">Histórico:</strong>
                        {detail.history}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-50">
                <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-2 flex items-center gap-2">
                   <i className="fa-solid fa-screwdriver-wrench text-gray-400"></i>
                   Manutenção Operacional
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed italic">
                  {item.maintenance}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-indigo-900 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
         <div className="flex items-center gap-6">
            <div className="text-5xl opacity-30">
               <i className="fa-solid fa-chart-line"></i>
            </div>
            <div>
               <h4 className="text-xl font-bold">O Ciclo da Cidadania Fiscal</h4>
               <p className="text-indigo-200 text-sm max-w-xl">
                 A arrecadação é apenas o começo. O controle social — feito por você — garante que esses encargos (CBS, IBS, IPTU) sejam aplicados com eficiência e transparência.
               </p>
            </div>
         </div>
         <a 
           href="https://portaldatransparencia.gov.br/" 
           target="_blank" 
           rel="noopener noreferrer"
           className="whitespace-nowrap bg-white text-indigo-900 px-8 py-3 rounded-2xl font-bold hover:bg-indigo-50 transition shadow-lg active:scale-95"
         >
            Fiscalizar Orçamento
         </a>
      </div>
    </section>
  );
};

export default SocialInvestment;
