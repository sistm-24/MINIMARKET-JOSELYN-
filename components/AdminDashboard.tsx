
import React from 'react';
import { Plus, Database, Pencil, Trash2, ChevronLeft, BarChart3, TrendingUp, AlertCircle } from 'lucide-react';
import { Product } from '../types';

interface AdminDashboardProps {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
  onAdd: () => void;
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ products, onEdit, onDelete, onAdd, onClose }) => {
  const stats = {
    total: products.length,
    available: products.filter(p => p.available).length,
    offers: products.filter(p => p.isOffer).length,
    outOfStock: products.filter(p => !p.available).length,
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-right-10 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-slate-900 p-8 rounded-[3rem] text-white shadow-2xl">
        <div>
          <button onClick={onClose} className="text-emerald-400 flex items-center gap-2 text-xs font-black uppercase tracking-widest mb-4 hover:text-emerald-300 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Volver a la Tienda
          </button>
          <h2 className="font-black text-3xl tracking-tight">Gestión de Inventario</h2>
          <div className="flex items-center gap-3 mt-2">
            <div className="bg-emerald-500/20 px-3 py-1 rounded-xl flex items-center gap-2">
              <Database className="w-3 h-3 text-emerald-400" />
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Base de Datos Local</span>
            </div>
            <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">Sincronizado</span>
          </div>
        </div>
        <button 
          onClick={onAdd}
          className="bg-white text-slate-900 px-8 py-4 rounded-3xl font-black shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
        >
          <Plus className="w-6 h-6" /> Añadir Nuevo
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-50">
          <div className="bg-slate-50 w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 mb-4"><BarChart3 className="w-5 h-5" /></div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Total Ítems</p>
          <p className="text-3xl font-black text-slate-800 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-50">
          <div className="bg-emerald-50 w-10 h-10 rounded-xl flex items-center justify-center text-emerald-500 mb-4"><TrendingUp className="w-5 h-5" /></div>
          <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">En Venta</p>
          <p className="text-3xl font-black text-emerald-700 mt-1">{stats.available}</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-50">
          <div className="bg-orange-50 w-10 h-10 rounded-xl flex items-center justify-center text-orange-500 mb-4"><Plus className="w-5 h-5" /></div>
          <p className="text-[10px] text-orange-600 font-black uppercase tracking-widest">Ofertas</p>
          <p className="text-3xl font-black text-orange-700 mt-1">{stats.offers}</p>
        </div>
        <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-50">
          <div className="bg-rose-50 w-10 h-10 rounded-xl flex items-center justify-center text-rose-500 mb-4"><AlertCircle className="w-5 h-5" /></div>
          <p className="text-[10px] text-rose-600 font-black uppercase tracking-widest">Agotados</p>
          <p className="text-3xl font-black text-rose-700 mt-1">{stats.outOfStock}</p>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] shadow-sm border border-slate-50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-400 border-b border-slate-50">
              <tr>
                <th className="p-6 font-black uppercase tracking-widest text-[10px]">Producto</th>
                <th className="p-6 font-black uppercase tracking-widest text-[10px] text-right">Precio</th>
                <th className="p-6 font-black uppercase tracking-widest text-[10px] text-center">Estado</th>
                <th className="p-6 font-black uppercase tracking-widest text-[10px] text-center">Gestión</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-slate-700">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <img src={product.imageUrl} className="w-14 h-14 rounded-2xl object-cover bg-slate-100 shadow-sm" />
                      <div>
                        <div className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">{product.name}</div>
                        <div className="text-[10px] text-slate-400 uppercase font-black">{product.category} • {product.unit}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-6 text-right font-black text-slate-800 text-lg">
                    S/ {product.price.toFixed(2)}
                  </td>
                  <td className="p-6 text-center">
                    <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${product.available ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      {product.available ? 'Stock OK' : 'Sin Stock'}
                    </span>
                  </td>
                  <td className="p-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button onClick={() => onEdit(product)} className="p-3 bg-slate-100 text-slate-600 hover:bg-slate-900 hover:text-white rounded-2xl transition-all">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => { if(confirm('¿Seguro?')) onDelete(product.id); }} className="p-3 bg-slate-100 text-rose-500 hover:bg-rose-500 hover:text-white rounded-2xl transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
