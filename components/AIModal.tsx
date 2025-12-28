
import React, { useMemo } from 'react';
import { X, Loader2, Bot } from 'lucide-react';

interface AIModalProps {
  title: string;
  content: string;
  isLoading: boolean;
  onClose: () => void;
}

const AIModal: React.FC<AIModalProps> = ({ title, content, isLoading, onClose }) => {
  // Memoize el contenido HTML para evitar re-procesamientos innecesarios
  const htmlContent = useMemo(() => {
    if (!content) return '';
    // @ts-ignore - marked viene del CDN global
    return typeof marked !== 'undefined' ? marked.parse(content) : content;
  }, [content]);

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-[110] flex items-center justify-center p-4 backdrop-blur-md transition-all duration-300">
      <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-lg max-h-[85vh] flex flex-col overflow-hidden border border-white/20 animate-in fade-in zoom-in duration-300">
        <div className="p-6 bg-gradient-to-r from-emerald-600 to-teal-700 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Bot className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl tracking-tight">{title}</h3>
          </div>
          <button 
            onClick={onClose} 
            className="text-white/80 hover:text-white hover:bg-white/10 p-2 rounded-xl transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto bg-slate-50/30 flex-1 scroll-smooth custom-scrollbar">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="w-12 h-12 text-emerald-600 animate-spin" />
              <p className="text-slate-400 font-bold animate-pulse tracking-widest uppercase text-xs">Gemini está cocinando ideas...</p>
            </div>
          ) : (
            <div 
              className="prose prose-slate prose-emerald max-w-none text-slate-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          )}
        </div>
        
        {!isLoading && (
          <div className="p-6 bg-white border-t border-slate-100 flex justify-center">
            <button 
              onClick={onClose}
              className="bg-slate-900 text-white px-10 py-3.5 rounded-2xl font-black hover:bg-black transition-all active:scale-95 shadow-xl shadow-slate-200"
            >
              ¡Genial, gracias!
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIModal;
