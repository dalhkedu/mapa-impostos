
import React, { useState } from 'react';
import { askTaxAssistant } from '../services/geminiService';

const AISearch: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim()) return;
    
    setIsLoading(true);
    const res = await askTaxAssistant(question);
    setAnswer(res);
    setIsLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-indigo-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition flex items-center gap-3 border-2 border-white"
      >
        <span className="hidden sm:inline font-bold text-xs uppercase tracking-widest">IA Fiscal</span>
        <i className="fa-solid fa-robot"></i>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col transform animate-in zoom-in duration-300">
            <div className="p-6 bg-indigo-600 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <i className="fa-solid fa-robot text-2xl"></i>
                <div>
                  <h3 className="font-bold">Assistente Fiscal IA</h3>
                  <p className="text-[10px] text-indigo-200 uppercase tracking-widest">Powered by Gemini</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white">&times;</button>
            </div>
            
            <div className="p-6 flex-grow flex flex-col gap-4 overflow-y-auto max-h-[60vh]">
              {answer ? (
                <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 text-gray-800 leading-relaxed text-sm">
                  {answer}
                </div>
              ) : (
                <div className="text-center py-10">
                   <p className="text-gray-400 text-sm">"Como funciona o IVA Dual?"<br/>"O que é o Imposto do Pecado?"</p>
                </div>
              )}

              {isLoading && (
                <div className="flex justify-center py-4">
                  <div className="w-6 h-6 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                </div>
              )}
            </div>

            <div className="p-4 border-t bg-gray-50">
              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Tire sua dúvida sobre impostos..."
                  className="flex-grow px-4 py-3 rounded-xl border border-gray-200 bg-white text-black focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
                <button 
                  disabled={isLoading}
                  className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50 shadow-md"
                >
                  <i className="fa-solid fa-paper-plane"></i>
                </button>
              </form>
              <button 
                onClick={() => { setAnswer(''); setQuestion(''); }}
                className="mt-2 text-xs text-indigo-600 font-medium hover:underline"
              >
                Limpar conversa
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AISearch;
