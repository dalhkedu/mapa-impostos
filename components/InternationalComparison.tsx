
import React from 'react';

const InternationalComparison: React.FC = () => {
  const data = [
    { country: 'Dinamarca', burden: '46.9%', focus: 'Renda' },
    { country: 'França', burden: '45.4%', focus: 'Seguridade Social' },
    { country: 'Brasil', burden: '33.5%', focus: 'Consumo', active: true },
    { country: 'Média OCDE', burden: '34.1%', focus: 'Equilibrado' },
    { country: 'Chile', burden: '22.2%', focus: 'Consumo' },
    { country: 'México', burden: '16.7%', focus: 'Consumo/Renda' },
  ];

  return (
    <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">O Brasil no Mundo (OCDE)</h2>
          <p className="text-gray-600 mt-1">Carga tributária como percentual do PIB.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-indigo-600 font-bold bg-indigo-50 px-4 py-2 rounded-full">
           <i className="fa-solid fa-earth-americas"></i>
           Dados OCDE 2024
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">País</th>
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-center">Carga (% PIB)</th>
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Principal Base</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.map((row, i) => (
                <tr key={i} className={`hover:bg-gray-50 transition ${row.active ? 'bg-indigo-50/50' : ''}`}>
                  <td className="py-4 font-bold text-gray-800">
                    {row.country} {row.active && <span className="ml-2 px-2 py-0.5 bg-indigo-600 text-white text-[8px] rounded uppercase">Você</span>}
                  </td>
                  <td className="py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <span className="font-mono text-gray-900 font-medium">{row.burden}</span>
                      <div className="w-24 h-2 bg-gray-100 rounded-full hidden sm:block">
                         <div className="h-full bg-indigo-500 rounded-full" style={{ width: row.burden }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-gray-600">{row.focus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
           <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
              <i className="fa-solid fa-circle-question text-indigo-600"></i>
              O que é a OCDE?
           </h4>
           <p className="text-xs text-gray-600 leading-relaxed mb-4">
              A <strong>OCDE</strong> (Organização para a Cooperação e Desenvolvimento Econômico) é um fórum internacional de 38 países que trabalham juntos para estabelecer padrões globais de economia, educação e tributação.
           </p>
           <p className="text-xs text-gray-600 leading-relaxed mb-6">
              O Brasil busca a entrada na organização para atrair mais investimentos e alinhar suas leis fiscais aos países mais desenvolvidos.
           </p>
           <a 
            href="https://www.oecd.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700 transition"
           >
              Visitar site oficial
              <i className="fa-solid fa-arrow-up-right-from-square"></i>
           </a>
        </div>
      </div>

      <p className="text-xs text-gray-400 italic leading-relaxed pt-6 border-t border-gray-50">
        Nota: Embora a carga brasileira seja próxima à média da OCDE, o retorno em serviços públicos e a concentração em impostos sobre consumo (em vez de renda) tornam o sistema brasileiro percebido como mais oneroso para a base da pirâmide.
      </p>
    </div>
  );
};

export default InternationalComparison;
