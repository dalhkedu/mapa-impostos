
import React from 'react';

type AdFormat = 'leaderboard' | 'rectangle' | 'vertical' | 'in-feed';

interface AdUnitProps {
  format: AdFormat;
  className?: string;
}

const AdUnit: React.FC<AdUnitProps> = ({ format, className = '' }) => {
  const getStyles = () => {
    switch (format) {
      case 'leaderboard':
        return 'w-full max-w-[728px] h-[90px] mx-auto';
      case 'rectangle':
        return 'w-full max-w-[336px] h-[280px] mx-auto';
      case 'vertical':
        return 'w-[160px] h-[600px] hidden xl:flex';
      case 'in-feed':
        return 'w-full h-[120px]';
      default:
        return 'w-full h-[90px]';
    }
  };

  // Convert JSX to React.createElement to fix syntax errors in a non-TSX file
  // This approach is necessary because the file extension is .ts and not .tsx
  return React.createElement(
    'div',
    { className: `flex flex-col items-center justify-center my-8 ${className}` },
    React.createElement(
      'div',
      { className: 'flex items-center justify-between w-full max-w-[728px] mb-1 px-1' },
      React.createElement('span', { className: 'text-[9px] text-gray-400 font-bold uppercase tracking-tighter' }, 'Anúncio'),
      React.createElement(
        'div',
        { className: 'flex items-center gap-1 text-[9px] text-gray-300' },
        React.createElement('span', null, 'Anúncios Google'),
        React.createElement('i', { className: 'fa-solid fa-circle-info' })
      )
    ),
    React.createElement(
      'div',
      { className: `${getStyles()} bg-gray-100 border border-gray-200 rounded-md flex flex-col items-center justify-center relative overflow-hidden group hover:bg-gray-200 transition-colors cursor-pointer shadow-inner` },
      React.createElement(
        'div',
        { className: 'absolute inset-0 opacity-5 pointer-events-none flex flex-wrap gap-4 p-4 overflow-hidden' },
        [...Array(20)].map((_, i) =>
          React.createElement('i', { key: i, className: 'fa-solid fa-rectangle-ad text-2xl' })
        )
      ),
      React.createElement('i', { className: 'fa-solid fa-image text-gray-300 text-2xl mb-2 group-hover:scale-110 transition-transform' }),
      React.createElement(
        'div',
        { className: 'text-[10px] font-black text-gray-400 uppercase tracking-widest text-center px-4' },
        'Espaço Publicitário Disponível',
        React.createElement('br', null),
        React.createElement('span', { className: 'text-[8px] font-normal lowercase' }, `${format.replace('-', ' ')} unit`)
      ),
      React.createElement(
        'div',
        { className: 'absolute top-1 right-1 bg-white/80 p-0.5 rounded text-[8px] text-blue-500 shadow-sm border border-gray-100' },
        React.createElement('i', { className: 'fa-solid fa-xmark' })
      )
    )
  );
};

export default AdUnit;
