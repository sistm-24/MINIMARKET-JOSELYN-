
import React from 'react';
import { X, ShoppingBag, ShoppingCart, Sparkles, ArrowRight, Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  total: number;
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onAskChef: () => void;
  onCheckout: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, items, total, onClose, onUpdateQty, onAskChef, onCheckout }) => {
  return (
    <>
      <div className={`fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[70] transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose} />
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-[80] shadow-2xl flex flex-col transition-transform duration-500 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2.5 rounded-2xl text-emerald-600"><ShoppingBag className="w-6 h-6" /></div>
            <h2 className="font-black text-2xl text-slate-800">Mi Canasta</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 p-2.5 rounded-2xl hover:bg-slate-50 transition-all"><X className="w-6 h-6" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-6 bg-slate-50/30">
          {items.length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-slate-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300"><ShoppingCart className="w-12 h-12" /></div>
              <p className="font-bold text-slate-400 uppercase tracking-widest text-xs">Tu canasta está vacía</p>
              <button onClick={onClose} className="mt-4 text-emerald-600 font-black text-sm hover:underline">Explorar productos</button>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-5 bg-white p-5 rounded-3xl shadow-sm border border-slate-50 group hover:shadow-lg transition-all">
                <div className="relative w-20 h-20 shrink-0">
                  <img src={item.imageUrl} className="w-full h-full object-cover rounded-2xl bg-slate-100" alt={item.name} />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">{item.name}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">{item.unit}</p>
                    </div>
                    <button onClick={() => onUpdateQty(item.id, -item.quantity)} className="text-slate-200 hover:text-rose-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                  </div>
                  <div className="flex justify-between items-end mt-2">
                    <span className="font-black text-emerald-600 text-sm">S/ {(item.price * item.quantity).toFixed(2)}</span>
                    <div className="flex items-center gap-3 bg-slate-100 p-1 rounded-xl">
                      <button onClick={() => onUpdateQty(item.id, -1)} className="w-7 h-7 flex items-center justify-center hover:bg-white hover:text-rose-500 rounded-lg transition-all"><Minus className="w-4 h-4" /></button>
                      <span className="text-xs font-black text-slate-700">{item.quantity}</span>
                      <button onClick={() => onUpdateQty(item.id, 1)} className="w-7 h-7 flex items-center justify-center hover:bg-white hover:text-emerald-500 rounded-lg transition-all"><Plus className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-8 bg-white border-t border-slate-50 space-y-4">
          <button 
            onClick={onAskChef}
            disabled={items.length === 0}
            className="w-full bg-indigo-600 text-white py-4 rounded-3xl font-black text-sm flex items-center justify-center gap-3 shadow-xl shadow-indigo-100 active:scale-95 transition-all disabled:opacity-20"
          >
            <Sparkles className="w-5 h-5" /> Chef Gemini: Crear Receta
          </button>

          <div className="pt-2">
            <div className="flex justify-between items-end mb-6">
              <span className="text-slate-400 font-black uppercase text-[10px] tracking-widest">Total a pagar</span>
              <span className="text-4xl font-black text-slate-900 tracking-tighter leading-none">S/ {total.toFixed(2)}</span>
            </div>
            <button 
              onClick={onCheckout}
              disabled={items.length === 0}
              className="w-full bg-slate-900 text-white py-5 rounded-[2rem] font-black shadow-2xl active:scale-95 transition-all disabled:opacity-20 flex items-center justify-center gap-3"
            >
              <span>Pedir por WhatsApp</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartDrawer;
