
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ShoppingBasket, 
  ShoppingCart, 
  Lock, 
  LogOut, 
  Search, 
  Flame, 
  Plus, 
  X, 
  Sparkles, 
  MessageCircle,
  LayoutDashboard,
  ShieldCheck,
  Bot,
  Send,
  ArrowRight
} from 'lucide-react';
import { Product, CartItem, Category } from './types';
import { MOCK_PRODUCTS, WHATSAPP_NUMBERS } from './constants';
import { generateRecipe, getProductFact, chatWithConcierge } from './services/gemini';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import AdminDashboard from './components/AdminDashboard';
import ProductFormModal from './components/ProductFormModal';
import AIModal from './components/AIModal';

const App: React.FC = () => {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('joselyn_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('joselyn_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isAdmin, setIsAdmin] = useState(() => sessionStorage.getItem('joselyn_admin') === 'true');
  const [view, setView] = useState<'catalog' | 'admin'>('catalog');
  const [currentCategory, setCurrentCategory] = useState<Category>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
  const [aiModal, setAiModal] = useState({ isOpen: false, title: '', content: '', isLoading: false });
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');

  // AI Concierge State
  const [isConciergeOpen, setIsConciergeOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<{role: string, parts: {text: string}[]}[]>([]);
  const [userMsg, setUserMsg] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { localStorage.setItem('joselyn_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('joselyn_cart', JSON.stringify(cart)); }, [cart]);
  
  useEffect(() => { 
    if (isConciergeOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, isConciergeOpen, isChatLoading]);

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = currentCategory === 'todas' 
        ? true 
        : currentCategory === 'ofertas' ? p.isOffer : p.category === currentCategory;
      return matchesSearch && matchesCategory && (isAdmin || p.available);
    });
  }, [products, searchQuery, currentCategory, isAdmin]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const handleChatSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userMsg.trim() || isChatLoading) return;

    const currentMsg = userMsg;
    setUserMsg('');
    const newHistoryEntry = { role: "user", parts: [{ text: currentMsg }] };
    const updatedHistory = [...chatHistory, newHistoryEntry];
    setChatHistory(updatedHistory);
    setIsChatLoading(true);

    const inventoryStr = products.filter(p => p.available).map(p => `${p.name} (S/ ${p.price})`).join(", ");
    // Pasamos el historial actualizado incluyendo el mensaje actual del usuario
    const response = await chatWithConcierge(updatedHistory, currentMsg, inventoryStr);
    
    setChatHistory(prev => [...prev, { role: "model", parts: [{ text: response }] }]);
    setIsChatLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9FBFF]">
      {/* Navbar Premium */}
      <nav className="glass-nav sticky top-0 z-50 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('catalog')}>
            <div className="bg-emerald-600 p-2.5 rounded-2xl text-white shadow-xl shadow-emerald-100 group-hover:rotate-12 transition-all duration-500">
              <ShoppingBasket className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-black text-2xl tracking-tighter text-slate-800 leading-none">JOSELYN</h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-bold tracking-widest text-emerald-600 uppercase">Minimarket Digital</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-3 text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 rounded-2xl transition-all active:scale-90"
              aria-label="Ver Carrito"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-rose-500 text-white text-[10px] font-black w-6 h-6 rounded-full flex items-center justify-center border-4 border-white animate-pulse-badge">
                  {cartCount}
                </span>
              )}
            </button>
            
            {!isAdmin ? (
              <button onClick={() => setIsLoginModalOpen(true)} className="p-3 text-slate-400 hover:text-slate-600 rounded-2xl bg-white border border-slate-100 transition-all shadow-sm" aria-label="Acceso Admin">
                <Lock className="w-5 h-5" />
              </button>
            ) : (
              <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
                <button onClick={() => setIsAdmin(false)} className="text-red-500 hover:bg-red-50 p-3 rounded-2xl transition-all" title="Cerrar Admin">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        {view === 'catalog' ? (
          <div className="animate-in fade-in duration-700">
            {/* Search & Categories */}
            <div className="mb-10 space-y-6">
              <div className="relative group max-w-2xl mx-auto">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-focus-within:text-emerald-600 transition-colors" />
                <input 
                  type="text" 
                  placeholder="Busca productos o pide consejos a la IA..."
                  className="w-full pl-14 pr-6 py-5 rounded-[2rem] border-none bg-white shadow-xl shadow-slate-100 ring-1 ring-slate-100 focus:ring-4 focus:ring-emerald-500/10 focus:outline-none transition-all text-slate-700 font-medium placeholder:text-slate-300"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {isAdmin && (
                <div className="bg-slate-900 rounded-3xl p-6 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-2xl border border-white/10 animate-in slide-in-from-top-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-blue-500/20 p-3 rounded-2xl text-blue-400"><ShieldCheck className="w-6 h-6" /></div>
                    <div>
                      <p className="text-white font-bold text-lg">Panel Administrador Activo</p>
                      <p className="text-slate-400 text-xs">Gestiona tu stock y usa la IA para editar fotos.</p>
                    </div>
                  </div>
                  <button onClick={() => setView('admin')} className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-900 px-8 py-3.5 rounded-2xl text-sm font-black flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95">
                    <LayoutDashboard className="w-4 h-4" /> Ver Dashboard
                  </button>
                </div>
              )}

              <div className="flex overflow-x-auto no-scrollbar gap-3 pb-2 pt-2 -mx-6 px-6">
                <button onClick={() => setCurrentCategory('ofertas')} className={`flex items-center gap-2 px-6 py-3 rounded-2xl whitespace-nowrap transition-all font-black text-sm ${currentCategory === 'ofertas' ? 'bg-orange-500 text-white shadow-xl shadow-orange-100' : 'bg-white text-orange-600 border border-orange-50 hover:bg-orange-50'}`}>
                  <Flame className="w-4 h-4" /> Ofertas Wow
                </button>
                <div className="w-px h-8 bg-slate-200 my-auto mx-2 flex-shrink-0"></div>
                {(['todas', 'frutas', 'verduras', 'menestras', 'enlatados'] as Category[]).map(cat => (
                  <button key={cat} onClick={() => setCurrentCategory(cat)} className={`px-6 py-3 rounded-2xl whitespace-nowrap transition-all font-bold text-sm capitalize ${currentCategory === cat ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-100' : 'bg-white text-slate-500 border border-slate-100 hover:bg-slate-50'}`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Grid de Productos */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-8">
              {filteredProducts.map(product => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAdd={addToCart}
                  onEdit={isAdmin ? () => { setEditingProduct(product); setIsProductModalOpen(true); } : undefined}
                  onInfo={async () => {
                    setAiModal({ isOpen: true, title: `Curiosidades: ${product.name}`, content: '', isLoading: true });
                    const fact = await getProductFact(product.name);
                    setAiModal(prev => ({ ...prev, content: fact, isLoading: false }));
                  }}
                />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-32 animate-in fade-in zoom-in">
                <div className="bg-slate-100 w-24 h-24 rounded-[2rem] flex items-center justify-center mx-auto mb-6 text-slate-300">
                   <ShoppingBasket className="w-12 h-12" />
                </div>
                <p className="font-black text-slate-400 uppercase tracking-widest text-xs">No hay productos en esta categoría</p>
              </div>
            )}
          </div>
        ) : (
          <AdminDashboard 
            products={products}
            onEdit={(p) => { setEditingProduct(p); setIsProductModalOpen(true); }}
            onDelete={(id) => setProducts(prev => prev.filter(p => p.id !== id))}
            onAdd={() => { setEditingProduct(undefined); setIsProductModalOpen(true); }}
            onClose={() => setView('catalog')}
          />
        )}
      </main>

      {/* Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        items={cart}
        total={cartTotal}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={(id, d) => setCart(prev => prev.map(i => i.id === id ? {...i, quantity: Math.max(0, i.quantity + d)} : i).filter(i => i.quantity > 0))}
        onAskChef={async () => {
          setAiModal({ isOpen: true, title: 'Chef Gemini 👨‍🍳', content: '', isLoading: true });
          const recipe = await generateRecipe(cart.map(i => i.name));
          setAiModal(prev => ({ ...prev, content: recipe, isLoading: false }));
        }}
        onCheckout={() => setIsWhatsAppModalOpen(true)}
      />

      {/* AI Concierge Float - Posición mejorada para móvil */}
      <div className={`fixed bottom-6 right-6 sm:left-6 sm:right-auto z-[60] flex flex-col items-start transition-all duration-500 ${isConciergeOpen ? 'w-[90vw] sm:w-80 h-[70vh] sm:h-[32rem]' : 'w-16 h-16'}`}>
        {isConciergeOpen ? (
          <div className="w-full h-full bg-white rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] border border-slate-100 flex flex-col overflow-hidden animate-in zoom-in slide-in-from-bottom-10">
            <div className="p-5 bg-emerald-600 text-white flex justify-between items-center shadow-lg shrink-0">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-xl"><Bot className="w-5 h-5" /></div>
                <div>
                   <span className="font-black text-sm block leading-none tracking-tight">Asistente Joselyn</span>
                   <span className="text-[9px] opacity-80 font-bold uppercase tracking-widest">IA Conectada</span>
                </div>
              </div>
              <button onClick={() => setIsConciergeOpen(false)} className="hover:bg-white/20 p-2 rounded-xl transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4 scroll-smooth custom-scrollbar bg-slate-50/50">
              {chatHistory.length === 0 && (
                <div className="bg-white p-4 rounded-2xl rounded-bl-none text-xs text-slate-700 max-w-[85%] shadow-sm border border-slate-100">
                  ¡Hola! Soy tu asistente de Minimarket JOSELYN. ¿En qué puedo ayudarte hoy? ¿Buscas una receta o información nutricional?
                </div>
              )}
              {chatHistory.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`p-4 rounded-2xl text-xs max-w-[85%] shadow-sm ${m.role === 'user' ? 'bg-emerald-600 text-white rounded-br-none shadow-emerald-200' : 'bg-white text-slate-700 rounded-bl-none border border-slate-100'}`}>
                    {m.parts[0].text}
                  </div>
                </div>
              ))}
              {isChatLoading && (
                <div className="flex justify-start">
                   <div className="bg-slate-200 w-12 h-6 rounded-full flex items-center justify-center gap-1">
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                   </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <form onSubmit={handleChatSend} className="p-4 bg-white border-t flex gap-3">
              <input 
                value={userMsg} 
                onChange={e => setUserMsg(e.target.value)}
                placeholder="Escribe tu mensaje..." 
                className="flex-1 text-xs bg-slate-50 border-none focus:ring-2 focus:ring-emerald-500 rounded-2xl p-3.5 outline-none transition-all"
                autoFocus
              />
              <button disabled={!userMsg.trim() || isChatLoading} className="bg-emerald-600 text-white p-3.5 rounded-2xl active:scale-90 transition-all shadow-lg shadow-emerald-100 disabled:opacity-30"><Send className="w-4 h-4" /></button>
            </form>
          </div>
        ) : (
          <button 
            onClick={() => setIsConciergeOpen(true)}
            className="w-16 h-16 bg-emerald-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-90 transition-all ring-4 ring-white group"
            title="Chat con IA"
          >
            <Bot className="w-8 h-8 group-hover:rotate-12 transition-transform" />
          </button>
        )}
      </div>

      {/* Login Modal */}
      {isLoginModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-xs p-8 text-center animate-in zoom-in duration-300 border border-slate-100">
            <div className="bg-slate-100 w-16 h-16 rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-800 shadow-inner"><Lock className="w-7 h-7" /></div>
            <h3 className="font-black text-2xl text-slate-800 mb-2">Acceso Admin</h3>
            <p className="text-slate-400 text-[10px] mb-8 uppercase tracking-[0.2em] font-black">Área Restringida</p>
            <form onSubmit={(e) => { e.preventDefault(); if(adminPassword === '1234') { setIsAdmin(true); sessionStorage.setItem('joselyn_admin', 'true'); setIsLoginModalOpen(false); setAdminPassword(''); } else { alert("Clave Incorrecta (Usa 1234)"); } }}>
              <input 
                type="password" 
                placeholder="Pin: 1234"
                className="w-full bg-slate-50 border-2 border-slate-100 p-4 rounded-2xl text-center text-xl tracking-widest focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none mb-6 transition-all font-bold"
                value={adminPassword}
                onChange={e => setAdminPassword(e.target.value)}
                autoFocus
              />
              <button type="submit" className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black shadow-xl active:scale-95 transition-all">Acceder</button>
            </form>
            <button onClick={() => setIsLoginModalOpen(false)} className="mt-6 text-slate-400 text-xs font-bold hover:text-slate-600 transition-colors">Cerrar</button>
          </div>
        </div>
      )}

      {/* WhatsApp Modal */}
      {isWhatsAppModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white rounded-[3rem] shadow-2xl w-full max-w-sm p-10 text-center animate-in zoom-in border border-slate-50">
            <div className="bg-emerald-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600 shadow-inner"><MessageCircle className="w-10 h-10 fill-current" /></div>
            <h3 className="font-black text-2xl text-slate-800 mb-2">Finalizar Pedido</h3>
            <p className="text-slate-500 mb-8 text-sm leading-relaxed px-2">Selecciona un número para coordinar el delivery y pago.</p>
            <div className="space-y-4">
              {WHATSAPP_NUMBERS.map(contact => (
                <button key={contact.number} onClick={() => {
                  let msg = `*Pedido de Minimarket JOSELYN*\n\n`;
                  cart.forEach(i => msg += `• ${i.quantity} ${i.unit} ${i.name} (S/ ${i.price*i.quantity})\n`);
                  msg += `\n*TOTAL: S/ ${cartTotal.toFixed(2)}*`;
                  window.open(`https://wa.me/${contact.number}?text=${encodeURIComponent(msg)}`, '_blank');
                  setIsWhatsAppModalOpen(false);
                }} className="w-full bg-white border-2 border-slate-100 hover:border-emerald-500 hover:bg-emerald-50 p-5 rounded-[2rem] flex items-center justify-between group transition-all shadow-sm">
                  <span className="font-black text-slate-800 group-hover:text-emerald-700">{contact.label}</span>
                  <div className="bg-slate-100 p-2 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-all">
                     <ArrowRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
            <button onClick={() => setIsWhatsAppModalOpen(false)} className="mt-8 text-slate-400 text-xs font-bold hover:text-slate-600 tracking-widest uppercase">Seguir Comprando</button>
          </div>
        </div>
      )}

      {isProductModalOpen && <ProductFormModal product={editingProduct} onSave={(p) => { 
        setProducts(prev => {
          const idx = prev.findIndex(x => x.id === p.id);
          if (idx !== -1) { const n = [...prev]; n[idx] = p; return n; }
          return [...prev, p];
        });
        setIsProductModalOpen(false);
      }} onClose={() => setIsProductModalOpen(false)} />}

      {aiModal.isOpen && <AIModal title={aiModal.title} content={aiModal.content} isLoading={aiModal.isLoading} onClose={() => setAiModal(p => ({...p, isOpen: false}))} />}
    </div>
  );
};

export default App;
