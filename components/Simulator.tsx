
import React, { useState } from 'react';
import { Sphere } from '../types';

type ProductType = 'CARRO' | 'GASOLINA' | 'CASA' | 'EMPRESTIMO' | 'CESTA_BASICA' | 'STREAMING';

interface Breakdown {
  tax: string;
  percent: number;
  description: string;
  sphere: Sphere | 'DUAL'; // DUAL para casos como o IVA que envolve mais de uma
}

const Simulator: React.FC = () => {
  const [value, setValue] = useState(100);
  const [category, setCategory] = useState<ProductType>('GASOLINA');

  const getBreakdown = (): { total: number; list: Breakdown[] } => {
    switch (category) {
      case 'GASOLINA':
        return {
          total: 0.46,
          list: [
            { tax: 'CBS (Federal)', percent: 14, description: 'Parte federal do IVA.', sphere: Sphere.FEDERAL },
            { tax: 'IBS (Estadual/Mun.)', percent: 13, description: 'Parte local do IVA.', sphere: Sphere.ESTADUAL },
            { tax: 'CIDE Combustíveis', percent: 8, description: 'Contribuição federal específica.', sphere: Sphere.FEDERAL },
            { tax: 'Margem e Distribuição', percent: 11, description: 'Custo logístico com impostos indiretos.', sphere: Sphere.FEDERAL }
          ]
        };
      case 'CARRO':
        return {
          total: 0.44,
          list: [
            { tax: 'CBS (Federal)', percent: 14, description: 'Incidência federal sobre venda.', sphere: Sphere.FEDERAL },
            { tax: 'IBS (Estadual/Mun.)', percent: 13, description: 'Incidência estadual/municipal.', sphere: Sphere.ESTADUAL },
            { tax: 'IPVA (Estimado)', percent: 4, description: 'Custo de propriedade estadual.', sphere: Sphere.ESTADUAL },
            { tax: 'Produção e Peças', percent: 13, description: 'IPI e encargos de fabricação.', sphere: Sphere.FEDERAL }
          ]
        };
      case 'CASA':
        return {
          total: 0.15,
          list: [
            { tax: 'ITBI (Municipal)', percent: 3, description: 'Pago na transferência do imóvel.', sphere: Sphere.MUNICIPAL },
            { tax: 'IBS Construção', percent: 10, description: 'Tributação sobre materiais.', sphere: Sphere.ESTADUAL },
            { tax: 'Taxas Municipais', percent: 2, description: 'Encargos de cartório e prefeitura.', sphere: Sphere.MUNICIPAL }
          ]
        };
      case 'EMPRESTIMO':
        return {
          total: 0.06,
          list: [
            { tax: 'IOF Crédito', percent: 5.5, description: 'Imposto Federal sobre crédito.', sphere: Sphere.FEDERAL },
            { tax: 'CBS/IBS Serviços', percent: 0.5, description: 'IVA sobre taxa bancária.', sphere: Sphere.FEDERAL }
          ]
        };
      case 'CESTA_BASICA':
        return {
          total: 0.04,
          list: [
            { tax: 'IBS + CBS (Isento)', percent: 0, description: 'Alíquota zero na Reforma.', sphere: Sphere.FEDERAL },
            { tax: 'Indiretos (Logística)', percent: 4, description: 'Impostos na cadeia de transporte.', sphere: Sphere.FEDERAL }
          ]
        };
      case 'STREAMING':
        return {
          total: 0.27,
          list: [
            { tax: 'CBS (Federal)', percent: 14, description: 'IVA Federal sobre serviços.', sphere: Sphere.FEDERAL },
            { tax: 'IBS (Estadual)', percent: 13, description: 'IVA Estadual sobre serviços.', sphere: Sphere.ESTADUAL }
          ]
        };
      default:
        return { total: 0, list: [] };
    }
  };

  const breakdown = getBreakdown();
  const taxValue = value * breakdown.total;

  const categoryLabels: Record<ProductType, { label: string, icon: string }> = {
    GASOLINA: { label: 'Gasolina', icon: 'fa-gas-pump' },
    CARRO: { label: 'Carro', icon: 'fa-car' },
    CASA: { label: 'Casa', icon: 'fa-house-chimney' },
    EMPRESTIMO: { label: 'Empréstimo', icon: 'fa-hand-holding-dollar' },
    CESTA_BASICA: { label: 'Cesta Básica', icon: 'fa-basket-shopping' },
    STREAMING: { label: 'Streaming', icon: 'fa-play' },
  };

  const getSphereStyles = (sphere: Sphere | 'DUAL') => {
    switch(sphere) {
      case Sphere.FEDERAL: return 'border-blue-200 bg-blue-50/50 text-blue-700';
      case Sphere.ESTADUAL: return 'border-green-200 bg-green-50/50 text-green-700';
      case Sphere.MUNICIPAL: return 'border-yellow-200 bg-yellow-50/50 text-yellow-700';
      default: return 'border-gray-100 bg-gray-50 text-gray-700';
    }
  };

  const getSphereBadge = (sphere: Sphere | 'DUAL') => {
    switch(sphere) {
      case Sphere.FEDERAL: return 'bg-blue-600';
      case Sphere.ESTADUAL: return 'bg-green-600';
      case Sphere.MUNICIPAL: return 'bg-yellow-500';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <i className="fa-solid fa-receipt text-indigo-600"></i>
          O que compõe o preço?
        </h2>
        <span className="text-[10px] font-bold bg-indigo-100 text-indigo-600 px-2 py-1 rounded-lg uppercase tracking-widest">
          Simulador 2026
        </span>
      </div>
      
      <p className="text-gray-500 text-sm mb-6">
        Selecione uma categoria e veja a origem de cada tributo.
      </p>

      <div className="flex-grow space-y-6">
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {(Object.keys(categoryLabels) as ProductType[]).map((cat) => (
            <button 
              key={cat}
              onClick={() => {
                setCategory(cat);
                if (cat === 'CARRO') setValue(95000);
                if (cat === 'GASOLINA') setValue(350);
                if (cat === 'CASA') setValue(420000);
                if (cat === 'EMPRESTIMO') setValue(15000);
                if (cat === 'CESTA_BASICA') setValue(800);
                if (cat === 'STREAMING') setValue(50);
              }}
              className={`p-2 text-[9px] font-black rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                category === cat 
                  ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                  : 'border-gray-50 bg-gray-50 text-gray-400 hover:border-indigo-200 hover:bg-white'
              }`}
            >
              <i className={`fa-solid ${categoryLabels[cat].icon} text-base`}></i>
              <span className="truncate w-full text-center">{categoryLabels[cat].label}</span>
            </button>
          ))}
        </div>

        <div className="bg-gray-100 p-4 rounded-2xl border border-gray-200">
          <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Valor da Operação</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-gray-400">R$</span>
            <input
              type="number"
              className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-transparent focus:border-indigo-500 outline-none font-black text-black bg-white transition text-xl shadow-inner"
              value={value}
              onChange={(e) => setValue(Number(e.target.value))}
            />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center mb-1">
             <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Decomposição por Esfera</label>
             <div className="flex gap-3">
                <div className="flex items-center gap-1 text-[8px] font-bold text-blue-600"><div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div> UNIÃO</div>
                <div className="flex items-center gap-1 text-[8px] font-bold text-green-600"><div className="w-1.5 h-1.5 rounded-full bg-green-600"></div> ESTADOS</div>
                <div className="flex items-center gap-1 text-[8px] font-bold text-yellow-600"><div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div> MUNICÍPIOS</div>
             </div>
          </div>
          
          {breakdown.list.map((item, idx) => (
            <div key={idx} className={`flex items-center justify-between p-3 rounded-xl border-l-4 transition hover:shadow-md ${getSphereStyles(item.sphere)}`}>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                   <span className="text-xs font-black">{item.tax}</span>
                   <span className={`text-[7px] text-white font-bold px-1 rounded ${getSphereBadge(item.sphere)}`}>{item.sphere}</span>
                </div>
                <span className="text-[10px] opacity-70">{item.description}</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-mono font-black">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value * (item.percent / 100))}
                </div>
                <div className="text-[9px] font-bold opacity-60">{item.percent}%</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Carga Tributária Total Estimada</span>
            <span className="text-3xl font-black text-gray-900 leading-tight">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(taxValue)}
            </span>
          </div>
          <div className="w-16 h-16 rounded-full border-4 border-indigo-100 flex flex-col items-center justify-center bg-indigo-50">
            <span className="text-xs font-black text-indigo-700">{(breakdown.total * 100).toFixed(0)}%</span>
            <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-tighter">Impacto</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Simulator;
