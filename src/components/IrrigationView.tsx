import { useState, useEffect } from 'react';
import { Droplets, CloudRain, Sun, Loader2 } from 'lucide-react';
import { useFarm } from '../context/FarmContext';

export default function IrrigationView() {
  const { farmData } = useFarm();
  const [crop, setCrop] = useState(farmData.crop);
  const [temp, setTemp] = useState(farmData.temperature.toString());
  const [soil, setSoil] = useState(farmData.soil);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ recommendation: string; note: string } | null>(null);

  useEffect(() => {
    setCrop(farmData.crop);
    setTemp(farmData.temperature.toString());
    setSoil(farmData.soil);
  }, [farmData]);

  const calculate = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/irrigate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ crop, temp: Number(temp), soil })
      });
      const data = await res.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Irrigação Dinâmica</h2>
        <p className="text-slate-500 mt-1">Cálculo de estresse hídrico e lâmina ajustada para hoje.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Cultura Atual</label>
            <select 
              value={crop}
              onChange={(e) => setCrop(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option>Milho (Fase Vegetativa)</option>
              <option>Soja (Floração)</option>
              <option>Tomate (Frutificação)</option>
              <option>Café (Maturação)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Tipo de Solo</label>
            <select 
              value={soil}
              onChange={(e) => setSoil(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            >
              <option value="arenoso">Arenoso</option>
              <option value="argiloso">Argiloso</option>
              <option value="siltoso">Siltoso</option>
            </select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-sm font-semibold text-slate-700 flex justify-between">
              <span>Temperatura Atual (°C)</span>
              <span className="text-blue-600">{temp}°C</span>
            </label>
            <input 
              type="range" 
              min="15" max="45" 
              value={temp} 
              onChange={(e) => setTemp(e.target.value)}
              className="w-full accent-blue-500"
            />
          </div>
        </div>

        <button 
          onClick={calculate}
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-4 px-6 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Droplets className="w-5 h-5" />}
          Calcular Lâmina Ideal
        </button>

      </div>

      {result && (
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl shadow-lg p-8 text-white animate-in expand-in zoom-in-95 duration-300">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Droplets className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-blue-100 font-medium">Recomendação Diária</h3>
              <p className="text-4xl font-bold tracking-tight">{result.recommendation}</p>
            </div>
          </div>
          
          <div className="mt-6 bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20 flex gap-4 items-start">
            {Number(temp) > 32 ? <Sun className="w-6 h-6 text-yellow-300 shrink-0" /> : <CloudRain className="w-6 h-6 text-blue-200 shrink-0" />}
            <div>
              <p className="font-medium text-white/90">Ajuste Dinâmico IA</p>
              <p className="text-blue-100 text-sm mt-1">{result.note}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
