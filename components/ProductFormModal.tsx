
import React, { useState, useEffect } from 'react';
import { X, ImagePlus, Loader2, Sparkles, Wand2, Plus, Flame } from 'lucide-react';
import { Product, Category } from '../types';
import { editProductImage } from '../services/gemini';

interface ProductFormModalProps {
  product?: Product;
  onSave: (p: Product) => void;
  onClose: () => void;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({ product, onSave, onClose }) => {
  const [formData, setFormData] = useState<Omit<Product, 'id' | 'updatedAt'>>({
    name: '',
    category: 'verduras',
    unit: 'kg',
    price: 0,
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400',
    available: true,
    isOffer: false
  });
  
  const [magicPrompt, setMagicPrompt] = useState('');
  const [isMagicLoading, setIsMagicLoading] = useState(false);

  useEffect(() => {
    if (product) setFormData({ ...product });
  }, [product]);

  const handleMagicEdit = async () => {
    if (!magicPrompt.trim() || isMagicLoading) return;
    setIsMagicLoading(true);
    try {
      const newImg = await editProductImage(formData.imageUrl, magicPrompt);
      setFormData(prev => ({ ...prev, imageUrl: newImg }));
      setMagicPrompt('');
    } catch (e) {
      alert("Hubo un error con la edición mágica. Intenta con otra instrucción.");
    } finally {
      setIsMagicLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-md overflow-y-auto">
      <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-xl p-8 m-auto animate-in zoom-in slide-in-from-bottom-5">
        <div className="flex justify-between items-center mb-8">
          <h3 className="font-black text-2xl text-slate-800">{product ? 'Editar Producto' : 'Nuevo Tesoro'}</h3>
          <button onClick={onClose} className="bg-slate-100 p-2.5 rounded-2xl hover:bg-slate-200 transition-all"><X className="w-6 h-6 text-slate-500" /></button>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); onSave({ id: product?.id || Math.random().toString(36).substr(2, 9), ...formData, updatedAt: new Date().toISOString() }); }} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Nombre Comercial</label>
                <input required className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold focus:border-emerald-500 outline-none transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Categoría</label>
                  <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value as Category})}>
                    <option value="frutas">Frutas</option>
                    <option value="verduras">Verduras</option>
                    <option value="menestras">Menestras</option>
                    <option value="enlatados">Enlatados</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Unidad</label>
                  <select className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none" value={formData.unit} onChange={e => setFormData({...formData, unit: e.target.value})}>
                    <option value="kg">Kg</option>
                    <option value="unid">Unid</option>
                    <option value="bolsa">Bolsa</option>
                    <option value="lata">Lata</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Precio de Venta (S/.)</label>
                <input type="number" step="0.01" required className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl p-4 text-2xl font-black text-emerald-600 outline-none" value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Imagen del Producto</label>
              <div className="relative group rounded-3xl overflow-hidden aspect-square shadow-inner bg-slate-100">
                <img src={formData.imageUrl} className="w-full h-full object-cover transition-transform group-hover:scale-105" alt="Preview" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <label className="cursor-pointer bg-white px-5 py-2.5 rounded-2xl text-xs font-black shadow-2xl flex items-center gap-2">
                    <ImagePlus className="w-4 h-4" /> Cargar Foto
                    <input type="file" accept="image/*" className="hidden" onChange={e => {
                      const file = e.target.files?.[0];
                      if(file) {
                        const r = new FileReader();
                        r.onload = () => setFormData({...formData, imageUrl: r.result as string});
                        r.readAsDataURL(file);
                      }
                    }} />
                  </label>
                </div>
              </div>
              
              {/* Magic Image Editor */}
              <div className="bg-indigo-50/50 border-2 border-indigo-100 rounded-3xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Sparkles className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Magic Edit AI</span>
                  </div>
                  {isMagicLoading && <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />}
                </div>
                <div className="flex gap-2">
                  <input 
                    placeholder="Ej: 'Añade un fondo de cocina'..." 
                    className="flex-1 bg-white border-none text-[10px] p-2.5 rounded-xl outline-none" 
                    value={magicPrompt}
                    onChange={e => setMagicPrompt(e.target.value)}
                  />
                  <button type="button" onClick={handleMagicEdit} className="bg-indigo-600 text-white p-2.5 rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"><Wand2 className="w-4 h-4" /></button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-8 py-2">
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.available ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200'}`}>
                <input type="checkbox" className="hidden" checked={formData.available} onChange={e => setFormData({...formData, available: e.target.checked})} />
                {formData.available && <Plus className="w-4 h-4" />}
              </div>
              <span className="text-xs font-black text-slate-600 group-hover:text-emerald-600">En Stock</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all ${formData.isOffer ? 'bg-orange-500 border-orange-500 text-white' : 'border-slate-200'}`}>
                <input type="checkbox" className="hidden" checked={formData.isOffer} onChange={e => setFormData({...formData, isOffer: e.target.checked})} />
                {formData.isOffer && <Flame className="w-4 h-4" />}
              </div>
              <span className="text-xs font-black text-slate-600 group-hover:text-orange-600">Oferta Activa</span>
            </label>
          </div>

          <div className="flex gap-4 pt-6 border-t border-slate-50">
            <button type="button" onClick={onClose} className="flex-1 py-4 text-slate-400 font-black text-sm hover:text-slate-600">Descartar</button>
            <button type="submit" className="flex-[2] bg-slate-900 text-white py-4 rounded-3xl font-black shadow-2xl shadow-slate-200 active:scale-95 transition-transform">Guardar Cambios</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductFormModal;
