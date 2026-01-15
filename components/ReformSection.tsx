
import React from 'react';

const ReformSection: React.FC = () => {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-lg">
      <div className="p-8 md:p-12 bg-indigo-600 text-white flex flex-col md:flex-row gap-8 items-center">
        <div className="flex-1">
          <div className="inline-block px-4 py-1 bg-indigo-500 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
            Especial Reforma Tributária
          </div>
          <h2 className="text-4xl font-bold mb-4">Entenda o IVA Dual</h2>
          <p className="text-indigo-100 text-lg leading-relaxed">
            Em 2026, o Brasil inicia o período de transição para o modelo de Imposto sobre Valor Agregado (IVA). 
            A mudança unifica impostos antigos em duas frentes para simplificar o consumo.
          </p>
        </div>
        <div className="w-full md:w-auto flex justify-center">
           <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
              <div className="flex items-center gap-4 text-3xl font-bold">
                 <span>PIS/COFINS/IPI/ICMS/ISS</span>
                 <i className="fa-solid fa-arrow-right-long text-indigo-300"></i>
                 <span className="text-amber-300">IVA</span>
              </div>
           </div>
        </div>
      </div>

      <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl">1</div>
            <div>
              <h3 className="text-xl font-bold mb-2">CBS - Federal</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                A Contribuição sobre Bens e Serviços substitui os federais PIS, COFINS e parcialmente o IPI. 
                Será o braço da União no novo sistema.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-green-100 text-green-600 rounded-xl flex items-center justify-center font-bold text-xl">2</div>
            <div>
              <h3 className="text-xl font-bold mb-2">IBS - Estados e Municípios</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                O Imposto sobre Bens e Serviços substitui o ICMS (Estadual) e o ISS (Municipal). 
                Estados e Municípios dividirão essa fatia.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center font-bold text-xl">3</div>
            <div>
              <h3 className="text-xl font-bold mb-2">Imposto Seletivo</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Conhecido como "Imposto do Pecado", servirá para onerar produtos nocivos à saúde e ao meio ambiente.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
           <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
             <i className="fa-solid fa-calendar-days text-indigo-600"></i>
             Linha do Tempo de Transição
           </h4>
           <div className="space-y-6 relative before:absolute before:inset-0 before:left-3 before:border-l-2 before:border-gray-200 before:pointer-events-none">
              <div className="relative pl-10">
                 <div className="absolute left-0 top-1 w-6 h-6 bg-indigo-600 rounded-full border-4 border-white shadow-sm"></div>
                 <span className="text-sm font-bold text-indigo-600">2026</span>
                 <p className="text-xs text-gray-500 mt-1">Início da CBS e IBS com alíquotas de teste (0,1% e 0,9%).</p>
              </div>
              <div className="relative pl-10">
                 <div className="absolute left-0 top-1 w-6 h-6 bg-indigo-400 rounded-full border-4 border-white shadow-sm"></div>
                 <span className="text-sm font-bold text-indigo-400">2027</span>
                 <p className="text-xs text-gray-500 mt-1">PIS e COFINS são extintos. Início pleno da CBS.</p>
              </div>
              <div className="relative pl-10">
                 <div className="absolute left-0 top-1 w-6 h-6 bg-gray-300 rounded-full border-4 border-white shadow-sm"></div>
                 <span className="text-sm font-bold text-gray-400">2029 - 2032</span>
                 <p className="text-xs text-gray-500 mt-1">Extinção gradual de ICMS e ISS.</p>
              </div>
              <div className="relative pl-10">
                 <div className="absolute left-0 top-1 w-6 h-6 bg-gray-300 rounded-full border-4 border-white shadow-sm"></div>
                 <span className="text-sm font-bold text-gray-400">2033</span>
                 <p className="text-xs text-gray-500 mt-1">Vigência total do novo sistema.</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ReformSection;
