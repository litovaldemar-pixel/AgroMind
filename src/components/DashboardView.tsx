import { TabType } from '../types';
import { Activity, Droplets, Leaf, ShieldAlert, Camera, MessageSquare, ShoppingBag, Settings2 } from 'lucide-react';
import { useFarm } from '../context/FarmContext';
import { useState } from 'react';

interface Props {
  onNavigate: (tab: TabType) => void;
}

export default function DashboardView({ onNavigate }: Props) {
  const { farmData, updateFarmData } = useFarm();
  const [showSettings, setShowSettings] = useState(false);

  const scores = [
    { label: 'Irrigação', value: 82, color: 'bg-blue-500' },
    { label: 'Nutrição', value: 90, color: 'bg-emerald-500' },
    { label: 'Sanidade', value: 68, color: 'bg-rose-500' },
    { label: 'Solo', value: 74, color: 'bg-amber-500' },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Visão Geral</h2>
        <p className="text-slate-500 mt-1">Acompanhamento inteligente em tempo real da sua produção.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Score Agro */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400 mb-4">Score Agro (Geral)</h3>
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-slate-100"
                strokeWidth="3"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-emerald-500"
                strokeWidth="3"
                strokeDasharray="78, 100"
                strokeLinecap="round"
                stroke="currentColor"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-slate-800">78</span>
              <span className="text-xs font-medium text-slate-400 mt-1">/100</span>
            </div>
          </div>
          <p className="mt-4 text-emerald-600 font-medium">Atenção Moderada</p>
        </section>

        {/* Breakdown */}
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center space-y-5">
          {scores.map((score) => (
            <div key={score.label}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-slate-600">{score.label}</span>
                <span className="text-sm font-bold text-slate-800">{score.value}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2">
                <div className={`${score.color} h-2 rounded-full`} style={{ width: `${score.value}%` }}></div>
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* Camada 1 — Coleta de Dados */}
      <div className="flex items-center justify-between mt-8 mb-4">
        <h3 className="text-xl font-bold text-slate-800">Sensores em Tempo Real</h3>
        <button onClick={() => setShowSettings(!showSettings)} className="text-slate-500 hover:text-emerald-600 flex items-center gap-2 text-sm font-medium">
          <Settings2 className="w-4 h-4" /> Ajustar Dados Manuais
        </button>
      </div>

      {showSettings && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-6 animate-in slide-in-from-top-4">
          <h4 className="font-bold text-slate-800 mb-4">Configuração da Fazenda (Simulação de Sensores)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Temperatura (°C)</label>
              <input type="number" value={farmData.temperature} onChange={e => updateFarmData({ temperature: Number(e.target.value) })} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Humidade do Solo (%)</label>
              <input type="number" value={farmData.humidity} onChange={e => updateFarmData({ humidity: Number(e.target.value) })} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Precipitação (mm)</label>
              <input type="number" value={farmData.precipitation} onChange={e => updateFarmData({ precipitation: Number(e.target.value) })} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500" />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Cultura</label>
              <select value={farmData.crop} onChange={e => updateFarmData({ crop: e.target.value })} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500">
                <option value="Milho (Variedade Matuba)">Milho (Variedade Matuba)</option>
                <option value="Mapira / Sorgo">Mapira / Sorgo</option>
                <option value="Mandioca">Mandioca (Tubérculo)</option>
                <option value="Batata Doce">Batata Doce (Tubérculo)</option>
                <option value="Tomate">Tomate (Vegetal)</option>
                <option value="Cebola">Cebola (Vegetal)</option>
                <option value="Couve">Couve (Vegetal)</option>
                <option value="Algodão">Algodão (Cultura de Rendimento)</option>
                <option value="Caju">Caju (Frutífera/Rendimento)</option>
                <option value="Gergelim">Gergelim (Cultura de Rendimento)</option>
                <option value="Macadâmia">Macadâmia (Cultura de Rendimento)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-sm">
          <div className="bg-red-50 text-red-500 p-2 rounded-xl mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-thermometer"><path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/></svg>
          </div>
          <span className="text-2xl font-bold text-slate-800">{farmData.temperature}°C</span>
          <span className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wider">Temperatura</span>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-sm">
          <div className="bg-blue-50 text-blue-500 p-2 rounded-xl mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-droplet"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>
          </div>
          <span className="text-2xl font-bold text-slate-800">{farmData.humidity}%</span>
          <span className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wider">Humidade do Solo</span>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-sm">
          <div className="bg-blue-50 text-blue-400 p-2 rounded-xl mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud-rain"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>
          </div>
          <span className="text-2xl font-bold text-slate-800">{farmData.precipitation}mm</span>
          <span className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wider">Precipitação</span>
        </div>

        <div className="bg-white border border-slate-100 rounded-2xl p-4 flex flex-col justify-center items-center text-center shadow-sm">
          <div className="bg-emerald-50 text-emerald-600 p-2 rounded-xl mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
          </div>
          <span className="text-2xl font-bold text-slate-800">Ativo</span>
          <span className="text-xs font-medium text-slate-500 mt-1 uppercase tracking-wider">Conexão GPS / IoT</span>
        </div>
      </div>

      {/* Ciclo Completo Em Destaque */}
      <div onClick={() => onNavigate('gemeo')} className="mt-8 bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-8 cursor-pointer shadow-xl relative overflow-hidden group">
        <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Motor de Decisão (Gêmeo Digital)</h3>
            <p className="text-slate-300 max-w-2xl">O AgroMind acompanha a sua planta 24 horas por dia. Veja em tempo real nossa IA <strong>Monitorar, Diagnosticar, Prever, Decidir e Aprender</strong> com a sua produção.</p>
          </div>
          <div className="shrink-0 flex items-center gap-3 bg-emerald-500/20 px-6 py-3 rounded-xl border border-emerald-500/40 text-emerald-400 group-hover:bg-emerald-500/30 transition-colors">
            <span className="font-bold uppercase tracking-wider text-sm">Visualizar Ciclo</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </div>
        </div>
      </div>

      {/* Quick Actions / Alerts */}
      <h3 className="text-xl font-bold mt-8 mb-4 text-slate-800">Ações Inteligentes</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <button onClick={() => onNavigate('diagnostico')} className="text-left bg-gradient-to-br from-indigo-500 to-purple-600 p-5 rounded-2xl text-white shadow-md hover:shadow-lg transition-transform hover:-translate-y-1">
          <Camera className="w-6 h-6 mb-3 text-white/80" />
          <h4 className="font-semibold text-lg">Diagnóstico por Foto</h4>
          <p className="text-indigo-100 text-sm mt-1 mb-2">Detecte doenças e pragas pela câmera.</p>
        </button>

        <button onClick={() => onNavigate('irrigacao')} className="text-left bg-gradient-to-br from-blue-500 to-cyan-500 p-5 rounded-2xl text-white shadow-md hover:shadow-lg transition-transform hover:-translate-y-1">
          <Droplets className="w-6 h-6 mb-3 text-white/80" />
          <h4 className="font-semibold text-lg">Irrigação Precisa</h4>
          <p className="text-blue-100 text-sm mt-1 mb-2">Veja a recomendação ideal para hoje.</p>
        </button>

        <button onClick={() => onNavigate('chat')} className="text-left bg-gradient-to-br from-emerald-500 to-teal-600 p-5 rounded-2xl text-white shadow-md hover:shadow-lg transition-transform hover:-translate-y-1 border border-emerald-400/50">
          <MessageSquare className="w-6 h-6 mb-3 text-white/80" />
          <h4 className="font-semibold text-lg">Consultor IA</h4>
          <p className="text-teal-100 text-sm mt-1">Converse com seu agrônomo digital agora.</p>
        </button>

        <button onClick={() => onNavigate('marketplace')} className="text-left bg-gradient-to-br from-orange-500 to-amber-600 p-5 rounded-2xl text-white shadow-md hover:shadow-lg transition-transform hover:-translate-y-1">
          <ShoppingBag className="w-6 h-6 mb-3 text-white/80" />
          <h4 className="font-semibold text-lg">Loja Agro</h4>
          <p className="text-orange-100 text-sm mt-1">Ofertas adaptadas à sua safra.</p>
        </button>

      </div>
    </div>
  );
}
