import { MapPin, Navigation, Focus } from 'lucide-react';

export default function MapView() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto h-[calc(100vh-8rem)] md:h-full flex flex-col pb-8">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Mapa Inteligente da Fazenda</h2>
        <p className="text-slate-500 mt-1">Visão aérea, GPS e saúde dos talhões.</p>
      </header>

      <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden min-h-[400px]">
        {/* Placeholder for Map */}
        <div className="absolute inset-0 bg-slate-200" style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1200&q=80")', 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          opacity: 0.8
        }}></div>
        
        {/* Mock Map Markers */}
        <div className="absolute top-1/4 left-1/4 group cursor-pointer z-10">
          <div className="relative">
            <div className="w-4 h-4 bg-emerald-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
              <p className="font-bold">Talhão A - Milho</p>
              <p className="text-emerald-400">Saúde: 92%</p>
            </div>
          </div>
        </div>

        <div className="absolute top-1/2 left-2/3 group cursor-pointer z-10">
          <div className="relative">
            <div className="w-4 h-4 bg-amber-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
              <p className="font-bold">Talhão B - Soja</p>
              <p className="text-amber-400">Alerta: Umidade baixa</p>
            </div>
          </div>
        </div>

        <div className="absolute bottom-1/3 left-1/2 group cursor-pointer z-10">
          <div className="relative">
            <div className="w-4 h-4 bg-rose-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-xs px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-xl pointer-events-none">
              <p className="font-bold">Talhão C - Tomate</p>
              <p className="text-rose-400">Risco: Pragas detectadas</p>
            </div>
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute bottom-6 right-6 flex flex-col gap-2 z-10">
          <button className="p-3 bg-white text-slate-800 rounded-xl shadow-lg hover:bg-slate-50 transition-colors">
            <Focus className="w-5 h-5" />
          </button>
          <button className="p-3 bg-white text-slate-800 rounded-xl shadow-lg hover:bg-slate-50 transition-colors">
            <Navigation className="w-5 h-5 block" style={{ transform: 'rotate(45deg)' }} />
          </button>
        </div>

        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-white z-10">
          <h4 className="font-bold text-slate-800 text-sm mb-2 uppercase tracking-wider">Legenda de Saúde</h4>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-slate-600 font-medium"><div className="w-3 h-3 rounded-full bg-emerald-500 shadow-sm" /> Saudável</div>
            <div className="flex items-center gap-2 text-sm text-slate-600 font-medium"><div className="w-3 h-3 rounded-full bg-amber-500 shadow-sm" /> Atenção</div>
            <div className="flex items-center gap-2 text-sm text-slate-600 font-medium"><div className="w-3 h-3 rounded-full bg-rose-500 shadow-sm" /> Risco Crítico</div>
          </div>
        </div>

      </div>
    </div>
  );
}
