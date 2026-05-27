import { ShoppingBag, Search, Filter, Store, ShoppingCart, CheckCircle2, X } from 'lucide-react';
import { useState } from 'react';
import { useFarm } from '../context/FarmContext';

const PRODUCTS = [
  { id: 1, name: 'Ureia Agrícola (50kg)', category: 'Fertilizantes', price: 2500, image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=300&q=80', description: 'Alta concentração de nitrogênio para a fase vegetativa.' },
  { id: 2, name: 'Semente de Milho PAN 53 (2kg)', category: 'Sementes', price: 950, image: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&w=300&q=80', description: 'Variedade resistente à seca, ideal para o clima de Moçambique.' },
  { id: 3, name: 'NPK 12-24-12 (50kg)', category: 'Fertilizantes', price: 3200, image: 'https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&w=300&q=80', description: 'Fertilizante completo para floração e frutificação.' },
  { id: 4, name: 'Inseticida Cipermetrina 200 CE (1L)', category: 'Defensivos', price: 850, image: 'https://images.unsplash.com/photo-1584483756294-f25cb7e28df4?auto=format&fit=crop&w=300&q=80', description: 'Controlo eficaz contra lagartas do cartucho e besouros.' },
  { id: 5, name: 'Sensor IoT de Humidade e Temperatura', category: 'Sensores', price: 1500, image: 'https://images.unsplash.com/photo-1581092334884-8c2212f716c0?auto=format&fit=crop&w=300&q=80', description: 'Monitorize a humidade em tempo real. Compatível com o AgroMind.' },
  { id: 6, name: 'Fungicida Mancozeb 800 WP (1kg)', category: 'Defensivos', price: 1200, image: 'https://images.unsplash.com/photo-1584483756294-f25cb7e28df4?auto=format&fit=crop&w=300&q=80', description: 'Predição e controlo de míldio e ferrugem nas culturas.' },
];

const CATEGORIES = ['Todos', 'Fertilizantes', 'Sementes', 'Defensivos', 'Sensores'];

export default function MarketplaceView() {
  const { farmData } = useFarm();
  const [activeCategory, setActiveCategory] = useState('Todos');
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<{product: typeof PRODUCTS[0], quantity: number}[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const filteredProducts = PRODUCTS.filter(prod => {
    const matchesCat = activeCategory === 'Todos' || prod.category === activeCategory;
    const matchesSearch = prod.name.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const addToCart = (product: typeof PRODUCTS[0]) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prev => prev.filter(item => item.product.id !== id));
  };

  const handleCheckout = () => {
    setCheckoutComplete(true);
    setCart([]);
    setTimeout(() => {
      setCheckoutComplete(false);
      setIsCartOpen(false);
    }, 3000);
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Store className="w-8 h-8 text-emerald-600" />
            Marketplace AgroMind
          </h2>
          <p className="text-slate-500 mt-1">Conectando agricultores de Moçambique aos melhores insumos.</p>
        </div>
        <button 
          onClick={() => setIsCartOpen(true)}
          className="relative bg-white border border-slate-200 text-slate-800 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors shadow-sm flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-5 h-5" /> 
          Carrinho
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-emerald-500 text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full">
              {cart.reduce((acc, item) => acc + item.quantity, 0)}
            </span>
          )}
        </button>
      </header>

      {/* Cart Modal Overlay */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-bold text-lg text-slate-800 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" /> Seu Carrinho
              </h3>
              <button onClick={() => setIsCartOpen(false)} className="text-slate-400 hover:text-slate-600"><X className="w-5 h-5" /></button>
            </div>
            
            <div className="p-4 max-h-96 overflow-y-auto">
              {checkoutComplete ? (
                <div className="text-center py-8">
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <h4 className="font-bold text-xl text-slate-800">Pedido Confirmado!</h4>
                  <p className="text-slate-500 mt-2">Os fornecedores locais entrarão em contato para a entrega via M-Pesa ou transferência.</p>
                </div>
              ) : cart.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <ShoppingCart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p>Seu carrinho está vazio.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.product.id} className="flex gap-4 items-center border-b border-slate-50 pb-4">
                      <img src={item.product.image} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm text-slate-800">{item.product.name}</h4>
                        <p className="text-xs text-slate-500">{item.quantity}x • {(item.product.price * item.quantity).toLocaleString('pt-MZ')} MZN</p>
                      </div>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {!checkoutComplete && cart.length > 0 && (
              <div className="p-4 bg-slate-50 border-t border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-slate-600">Total Previsto:</span>
                  <span className="font-bold text-xl text-emerald-700">{cartTotal.toLocaleString('pt-MZ')} MZN</span>
                </div>
                <button onClick={handleCheckout} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-colors shadow-sm">
                  Finalizar Compra
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Smart Alert based on crop needs */}
      <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-100 rounded-2xl p-5 shadow-sm flex gap-4 items-start">
        <div className="p-3 bg-emerald-100 rounded-xl shrink-0 text-emerald-700">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-semibold text-emerald-900">Recomendação Inteligente para Sua Safra</h4>
          <p className="text-sm text-emerald-800 mt-1">
            Baseado na fase atual do seu <strong>{farmData.crop}</strong>, e detectando umidade a <strong>{farmData.humidity}%</strong>, sugerimos certificar-se que há defensivos para evitar fungos.
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div className="relative w-full md:w-96 shrink-0">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Buscar insumos..." 
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all text-sm"
          />
        </div>
        
        <div className="flex gap-2 p-1 overflow-x-auto w-full md:w-auto hidescrollbar">
          {CATEGORIES.map(cat => (
            <button 
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${activeCategory === cat ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col">
            <div className="h-48 overflow-hidden bg-slate-100 relative">
              <span className="absolute top-3 left-3 bg-emerald-100 text-emerald-800 text-xs font-bold px-2 py-1 rounded-md z-10 uppercase tracking-wider shadow-sm">
                {product.category}
              </span>
              <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="font-bold text-slate-800 text-lg leading-tight">{product.name}</h3>
              <p className="text-sm text-slate-500 mt-2 flex-1">{product.description}</p>
              
              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase">Preço</p>
                  <p className="font-bold text-xl text-emerald-600">{product.price.toLocaleString('pt-MZ')} MZN</p>
                </div>
                <button onClick={() => addToCart(product)} className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors shadow-sm">
                  Comprar
                </button>
              </div>
            </div>
          </div>
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-2xl border border-slate-100 border-dashed">
            Nenhum insumo encontrado para essa busca.
          </div>
        )}
      </div>

    </div>
  );
}
