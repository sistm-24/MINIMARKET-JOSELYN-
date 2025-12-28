
import React from 'react';
import { Plus, Pencil, Sparkles, Flame, Info } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (p: Product) => void;
  onEdit?: () => void;
  onInfo: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd, onEdit, onInfo }) => {
  return (
    <div className="group bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col h-full relative overflow-hidden border border-slate-50 hover:-translate-y-2">
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img 
          src={product.imageUrl} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {!product.available && (
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center">
            <span className="bg-white text-slate-900 font-black px-6 py-2 rounded-2xl text-[10px] uppercase tracking-widest shadow-2xl">Agotado</span>
          </div>
        )}

        {product.isOffer && product.available && (
          <div className="absolute top-4 left-4">
            <div className="bg-orange-500 text-white p-2.5 rounded-2xl shadow-xl shadow-orange-500/20 animate-bounce">
              <Flame className="w-4 h-4 fill-current" />
            </div>
          </div>
        )}

        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
          {onEdit && (
            <button 
              onClick={(e) => { e.stopPropagation(); onEdit(); }}
              className="bg-white text-slate-800 p-3 rounded-2xl shadow-xl hover:bg-slate-900 hover:text-white transition-all"
            >
              <Pencil className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={(e) => { e.stopPropagation(); onInfo(); }}
            className="bg-white text-indigo-600 p-3 rounded-2xl shadow-xl hover:bg-indigo-600 hover:text-white transition-all"
          >
            <Sparkles className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="mb-4">
          <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{product.category}</span>
          <h3 className="font-bold text-slate-800 text-lg leading-tight mt-1 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
          <p className="text-[10px] font-bold text-slate-400 mt-1">Suministro por {product.unit}</p>
        </div>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-400 uppercase leading-none">Precio</span>
            <span className="text-2xl font-black text-slate-900 tracking-tighter">S/ {product.price.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => onAdd(product)}
            disabled={!product.available}
            className="bg-slate-900 text-white w-12 h-12 rounded-[1.2rem] flex items-center justify-center hover:bg-emerald-600 hover:rotate-90 transition-all shadow-xl active:scale-90 disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <Plus className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
