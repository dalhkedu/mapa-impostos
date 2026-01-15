
import React from 'react';
import { Sphere } from '../types';

interface SphereTabsProps {
  activeSphere: Sphere | 'TODOS';
  setActiveSphere: (s: Sphere | 'TODOS') => void;
}

const SphereTabs: React.FC<SphereTabsProps> = ({ activeSphere, setActiveSphere }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">
      <button
        onClick={() => setActiveSphere('TODOS')}
        className={`p-6 rounded-2xl border-2 transition text-left flex flex-col gap-3 ${
          activeSphere === 'TODOS' 
            ? 'border-indigo-600 bg-indigo-50 shadow-md ring-4 ring-indigo-100' 
            : 'border-gray-100 bg-white hover:border-indigo-200'
        }`}
      >
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${activeSphere === 'TODOS' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
          <i className="fa-solid fa-globe"></i>
        </div>
        <div>
          <h4 className="font-bold text-gray-900">Todas Esferas</h4>
          <p className="text-xs text-gray-500">Visão geral do sistema</p>
        </div>
      </button>

      <button
        onClick={() => setActiveSphere(Sphere.FEDERAL)}
        className={`p-6 rounded-2xl border-2 transition text-left flex flex-col gap-3 ${
          activeSphere === Sphere.FEDERAL 
            ? 'border-blue-600 bg-blue-50 shadow-md ring-4 ring-blue-100' 
            : 'border-gray-100 bg-white hover:border-blue-200'
        }`}
      >
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${activeSphere === Sphere.FEDERAL ? 'bg-blue-600 text-white' : 'bg-blue-100 text-blue-600'}`}>
          <i className="fa-solid fa-building-columns"></i>
        </div>
        <div>
          <h4 className="font-bold text-gray-900">União (Federal)</h4>
          <p className="text-xs text-gray-500">Ex: IRPF, CBS, IS</p>
        </div>
      </button>

      <button
        onClick={() => setActiveSphere(Sphere.ESTADUAL)}
        className={`p-6 rounded-2xl border-2 transition text-left flex flex-col gap-3 ${
          activeSphere === Sphere.ESTADUAL 
            ? 'border-green-600 bg-green-50 shadow-md ring-4 ring-green-100' 
            : 'border-gray-100 bg-white hover:border-green-200'
        }`}
      >
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${activeSphere === Sphere.ESTADUAL ? 'bg-green-600 text-white' : 'bg-green-100 text-green-600'}`}>
          <i className="fa-solid fa-map"></i>
        </div>
        <div>
          <h4 className="font-bold text-gray-900">Estados</h4>
          <p className="text-xs text-gray-500">Ex: IPVA, IBS Estadual</p>
        </div>
      </button>

      <button
        onClick={() => setActiveSphere(Sphere.MUNICIPAL)}
        className={`p-6 rounded-2xl border-2 transition text-left flex flex-col gap-3 ${
          activeSphere === Sphere.MUNICIPAL 
            ? 'border-yellow-500 bg-yellow-50 shadow-md ring-4 ring-yellow-100' 
            : 'border-gray-100 bg-white hover:border-yellow-200'
        }`}
      >
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${activeSphere === Sphere.MUNICIPAL ? 'bg-yellow-500 text-white' : 'bg-yellow-100 text-yellow-600'}`}>
          <i className="fa-solid fa-city"></i>
        </div>
        <div>
          <h4 className="font-bold text-gray-900">Municípios</h4>
          <p className="text-xs text-gray-500">Ex: IPTU, IBS Municipal</p>
        </div>
      </button>
    </div>
  );
};

export default SphereTabs;
