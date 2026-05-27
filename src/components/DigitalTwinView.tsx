import { Brain, Activity, Target, Zap, Network, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useFarm } from '../context/FarmContext';

interface TwinData {
  growthStatus: string;
  estimatedMass: string;
  rootStatus: string;
  anomaliesDetected: number;
  process: {
    monitorar: string;
    diagnosticar: string;
    prever: string;
    decidir: string;
    aprender: string;
  };
}

export default function DigitalTwinView() {
  const { farmData } = useFarm();
  const [data, setData] = useState<TwinData | null>(null);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchTwinData() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/digital-twin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            crop: farmData.crop,
            temp: farmData.temperature,
            soil: farmData.soil,
            humidity: farmData.humidity,
            precipitation: farmData.precipitation,
            phase: farmData.phase,
            plantedDays: farmData.plantedDays,
          }),
        });
        const result = await response.json();
        if (result.error || !result.process) {
          setError(result.error || 'Erro ao sincronizar Gêmeo Digital.');
          setData(null);
        } else {
          setData(result);
        }
      } catch (err) {
        console.error('Failed to parse twin', err);
        setError('Erro ao comunicar com o servidor.');
      }
      setLoading(false);
    }
    fetchTwinData();
  }, [farmData]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 min-h-[50vh]">
        <Loader2 className="w-12 h-12 text-emerald-500 animate-spin mb-4" />
        <h3 className="text-xl font-bold text-slate-800">Sincronizando Gêmeo Digital...</h3>
        <p className="text-slate-500">Calculando ciclo cognitivo com base na bateria de sensores atual.</p>
      </div>
    );
  }

  if (error || !data || !data.process) {
    return (
        <div className="flex flex-col items-center justify-center p-20 min-h-[50vh]">
          <Target className="w-12 h-12 text-rose-500 mb-4" />
          <h3 className="text-xl font-bold text-slate-800">Falha na Sincronização</h3>
          <p className="text-slate-500">{error || 'Não foi possível carregar os dados do Gêmeo Digital.'}</p>
        </div>
    );
  }

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
          <Brain className="w-8 h-8 text-purple-600" />
          Gêmeo Digital & Motor IA
        </h2>
        <p className="text-slate-500 mt-1">O ciclo vivo da sua plantação: Monitorar, Diagnosticar, Prever, Decidir e Aprender.</p>
      </header>

      {/* Hero: The Digital Twin */}
      <div className="bg-slate-900 rounded-3xl p-8 relative overflow-hidden text-white shadow-xl">
        <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="w-48 h-48 rounded-full border-4 border-emerald-500/30 flex items-center justify-center relative bg-emerald-900/40 shrink-0">
            {/* Glowing plant representation */}
            <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-xl animate-pulse"></div>
            <Activity className="w-16 h-16 text-emerald-400 z-10" />
            
            {/* Orbital dots representing data points */}
            <div className="absolute w-full h-full animate-[spin_10s_linear_infinite] pointer-events-none">
              <div className="w-3 h-3 bg-blue-400 rounded-full absolute -top-1.5 left-1/2 shadow-[0_0_10px_#60a5fa]" />
            </div>
            <div className="absolute w-full h-full animate-[spin_15s_linear_infinite_reverse] pointer-events-none">
              <div className="w-3 h-3 bg-purple-400 rounded-full absolute top-1/2 -right-1.5 shadow-[0_0_10px_#c084fc]" />
            </div>
          </div>

          <div className="flex-1 space-y-4">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> Sincronizado
              </div>
              <h3 className="text-2xl font-bold">Planta Virtual: {farmData.crop}</h3>
              <p className="text-slate-400">Dia {farmData.plantedDays} ({farmData.phase}) — Analisando dados em tempo real.</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-700/50">
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Crescimento</p>
                <p className="font-bold text-lg text-white">{data.growthStatus}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Massa Est.</p>
                <p className="font-bold text-lg text-white">{data.estimatedMass}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Raiz</p>
                <p className="font-bold text-lg text-white">{data.rootStatus}</p>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Anomalias</p>
                <p className="font-bold text-lg text-white">{data.anomaliesDetected} Detectadas</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* The 5 Pillars of Intelligence */}
      <h3 className="text-xl font-bold mt-10 mb-6 text-slate-800">Processo Cognitivo (Tempo Real)</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        
        {/* Monitorar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
            <Activity className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">1. Monitorar</h4>
          <p className="text-sm text-slate-500 mb-4">{data.process.monitorar}</p>
          <div className="mt-auto pt-4 border-t border-slate-50">
            <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded">Capturando via IoT</span>
          </div>
        </div>

        {/* Diagnosticar */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-4 group-hover:scale-110 transition-transform">
            <Target className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">2. Diagnosticar</h4>
          <p className="text-sm text-slate-500 mb-4">{data.process.diagnosticar}</p>
          <div className="mt-auto pt-4 border-t border-slate-50">
            <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded">Análise Concluída</span>
          </div>
        </div>

        {/* Prever */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-4 group-hover:scale-110 transition-transform">
            <Brain className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">3. Prever</h4>
          <p className="text-sm text-slate-500 mb-4">{data.process.prever}</p>
          <div className="mt-auto pt-4 border-t border-slate-50">
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded">IA Preditiva ativada</span>
          </div>
        </div>

        {/* Decidir */}
        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-5 border border-emerald-400 shadow-md text-white relative overflow-hidden scale-105 z-10">
          <div className="absolute -right-4 -top-4 text-emerald-400/30">
            <Zap className="w-24 h-24" />
          </div>
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white border border-white/30 mb-4">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="font-bold mb-2">4. Decidir</h4>
          <p className="text-sm text-emerald-50 mb-4 relative z-10">{data.process.decidir}</p>
          <div className="mt-auto pt-4 border-t border-emerald-400/50">
            <span className="text-xs font-bold bg-white text-emerald-700 px-2 py-1 rounded shadow-sm">Ação Automatizada</span>
          </div>
        </div>

        {/* Aprender */}
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm relative overflow-hidden group">
          <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-4 group-hover:scale-110 transition-transform">
            <Network className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-800 mb-2">5. Aprender</h4>
          <p className="text-sm text-slate-500 mb-4">{data.process.aprender}</p>
          <div className="mt-auto pt-4 border-t border-slate-50">
            <span className="text-xs font-bold text-purple-600 bg-purple-50 px-2 py-1 rounded">Peso na IA: +0.2</span>
          </div>
        </div>
      </div>
    </div>
  );
}
