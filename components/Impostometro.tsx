
import React, { useState, useEffect } from 'react';

const Impostometro: React.FC = () => {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // Estimativa de arrecadação total no ano: R$ 3.2 Trilhões
    // Arrecadação por segundo aprox: R$ 101.471
    const baseDate = new Date();
    baseDate.setHours(0, 0, 0, 0);
    const msSinceStartOfDay = Date.now() - baseDate.getTime();
    const startOfDayValue = 8767123287; // Valor hipotético inicial do dia
    
    let current = startOfDayValue + (msSinceStartOfDay / 1000) * 101471;
    setTotal(current);

    const interval = setInterval(() => {
      setTotal(prev => prev + 101.47); // Incremento visual suave
    }, 10);

    return () => clearInterval(interval);
  }, []);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
      <div className="bg-gray-900 rounded-3xl p-8 shadow-2xl border-4 border-indigo-500 flex flex-col items-center">
        <div className="flex items-center gap-3 text-indigo-400 mb-4 uppercase tracking-[0.2em] font-bold text-xs">
          <i className="fa-solid fa-bolt-lightning animate-pulse"></i>
          Arrecadação Federal, Estadual e Municipal
        </div>
        <div className="text-4xl md:text-6xl font-mono font-bold text-white tracking-tighter">
          {formatCurrency(total)}
        </div>
        <p className="mt-4 text-gray-400 text-sm flex items-center gap-2">
          Impostômetro em tempo real <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        </p>
      </div>
    </div>
  );
};

export default Impostometro;
