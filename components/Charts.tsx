
import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from 'recharts';

interface TaxSector {
  name: string;
  value: number;
  color: string;
  title: string;
  impact: string;
  lifeEffect: string;
  example: string;
}

const data: TaxSector[] = [
  { 
    name: 'Consumo', 
    value: 45, 
    color: '#4f46e5',
    title: 'Impostos sobre o que você compra',
    impact: 'É o imposto mais injusto, pois não vê renda. O bilionário e o desempregado pagam o mesmo imposto no quilo do arroz.',
    lifeEffect: 'Afeta diretamente o seu poder de compra. Quando o imposto sobre consumo sobe, tudo no mercado encarece imediatamente.',
    example: 'ICMS, ISS, IPI e os novos IBS/CBS.'
  },
  { 
    name: 'Folha Salarial', 
    value: 25, 
    color: '#3b82f6',
    title: 'Encargos sobre o Trabalho',
    impact: 'É a diferença entre o que a empresa paga e o que cai na sua conta. Financia a sua aposentadoria e segurança social.',
    lifeEffect: 'Reduz o seu salário líquido mensal, mas garante benefícios como FGTS, Seguro-Desemprego e Aposentadoria no futuro.',
    example: 'INSS Patronal, FGTS e Contribuições Previdenciárias.'
  },
  { 
    name: 'Renda', 
    value: 20, 
    color: '#10b981',
    title: 'Imposto sobre o que você ganha',
    impact: 'Deveria ser o motor principal. No Brasil, é focado em salários e menos em lucros e dividendos de grandes empresas.',
    lifeEffect: 'É descontado diretamente na fonte (IRRF). Se a tabela não for ajustada, você paga mais imposto apenas porque seu salário subiu com a inflação.',
    example: 'IRPF (Pessoa Física) e IRPJ (Empresas).'
  },
  { 
    name: 'Patrimônio', 
    value: 4, 
    color: '#f59e0b',
    title: 'Impostos sobre o que você possui',
    impact: 'Representa uma fatia pequena no Brasil comparado a países desenvolvidos. Foca em bens visíveis (carros e casas).',
    lifeEffect: 'É aquele boleto que chega todo começo de ano. Afeta quem tem casa própria ou veículo, independentemente se teve lucro ou não.',
    example: 'IPVA, IPTU e ITCMD (Heranças).'
  },
  { 
    name: 'Outros', 
    value: 6, 
    color: '#94a3b8',
    title: 'Taxas e Contribuições Diversas',
    impact: 'Inclui taxas de iluminação, vistorias e selos que pagamos por serviços específicos.',
    lifeEffect: 'São custos menores e picados que muitas vezes nem percebemos no dia a dia.',
    example: 'IOF, Taxas de Licenciamento e Taxas de Incêndio.'
  },
];

const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill } = props;

  return (
    <g>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 12}
        outerRadius={outerRadius + 15}
        fill={fill}
      />
    </g>
  );
};

const Charts: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  const activeSector = data[activeIndex];

  return (
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm h-full flex flex-col">
      <div className="mb-6">
        <h2 className="text-2xl font-black text-gray-900 flex items-center gap-2">
          <i className="fa-solid fa-chart-pie text-indigo-600"></i>
          Onde o Leão morde mais?
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Passe o mouse ou clique nas fatias para entender como cada tipo de imposto afeta sua vida de cidadão.
        </p>
      </div>

      <div className="flex flex-col xl:flex-row items-center gap-8 flex-grow">
        <div className="w-full xl:w-1/2 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={renderActiveShape}
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={95}
                paddingAngle={5}
                dataKey="value"
                onMouseEnter={onPieEnter}
                onClick={onPieEnter}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap justify-center gap-4 mt-2">
             {data.map((item, idx) => (
               <button 
                key={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`flex items-center gap-2 text-[10px] font-bold uppercase tracking-tighter transition-opacity ${activeIndex === idx ? 'opacity-100' : 'opacity-40'}`}
               >
                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                 {item.name}
               </button>
             ))}
          </div>
        </div>

        <div className="w-full xl:w-1/2">
          <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between mb-4">
               <span className="text-[10px] font-black text-white px-2 py-1 rounded-md uppercase tracking-widest" style={{ backgroundColor: activeSector.color }}>
                 {activeSector.value}% da Arrecadação
               </span>
               <i className="fa-solid fa-circle-info text-gray-300"></i>
            </div>
            
            <h3 className="text-lg font-bold text-gray-900 mb-2">{activeSector.title}</h3>
            
            <div className="space-y-4">
               <div>
                  <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-1">Impacto Social</h4>
                  <p className="text-xs text-gray-600 leading-relaxed">{activeSector.impact}</p>
               </div>
               
               <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                  <h4 className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1 flex items-center gap-1">
                     <i className="fa-solid fa-user-check"></i>
                     Como afeta sua vida
                  </h4>
                  <p className="text-xs text-gray-800 font-medium leading-relaxed">{activeSector.lifeEffect}</p>
               </div>

               <div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Exemplos Práticos</h4>
                  <p className="text-xs text-gray-500 italic">{activeSector.example}</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-indigo-50 rounded-2xl border border-indigo-100 flex items-center gap-4">
         <div className="text-2xl text-indigo-600">
            <i className="fa-solid fa-triangle-exclamation"></i>
         </div>
         <p className="text-[11px] text-indigo-800 leading-tight">
           <strong className="block mb-1">A Curiosidade da Regressividade:</strong>
           No Brasil, focamos no <strong>Consumo (45%)</strong>, o que faz com que o sistema seja "regressivo": quem ganha 1 salário mínimo gasta quase tudo em consumo e paga proporcionalmente muito mais imposto que quem ganha 50 salários mínimos.
         </p>
      </div>
    </div>
  );
};

export default Charts;
