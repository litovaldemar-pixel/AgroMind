import React, { useState, useRef } from 'react';
import { Camera, Upload, AlertCircle, Loader2 } from 'lucide-react';
import { DiagnosticResult } from '../types';

export default function DiagnosticView() {
  const [file, setFile] = useState<File | null>(null);
  const [previewURL, setPreviewURL] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreviewURL(URL.createObjectURL(selected));
      setResult(null);
      setError(null);
    }
  };

  const handleDiagnose = async () => {
    if (!file) return;

    setLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch('/api/diagnose', {
        method: 'POST',
        body: formData,
      });

      if (!res.ok) {
        throw new Error('Falha ao analisar a imagem. Tente novamente.');
      }

      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Erro inesperado.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      <header>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">IA Diagnóstico</h2>
        <p className="text-slate-500 mt-1">Identifique pragas e doenças com precisão enviando uma foto.</p>
      </header>

      <div 
        className={`border-2 border-dashed rounded-2xl p-8 text-center transition-colors ${previewURL ? 'border-indigo-500 bg-indigo-50/50' : 'border-slate-300 hover:border-slate-400 bg-white'}`}
      >
        {previewURL ? (
          <div className="relative mx-auto w-full max-w-md">
            <img src={previewURL} alt="Preview" className="rounded-xl shadow-md w-full object-cover max-h-96" />
            <button 
              onClick={() => { setFile(null); setPreviewURL(null); setResult(null); }}
              className="absolute -top-3 -right-3 bg-white text-slate-500 hover:text-red-500 rounded-full p-1 shadow-md border border-slate-100"
            >
              &times;
            </button>
          </div>
        ) : (
          <div 
            onClick={() => fileInputRef.current?.click()}
            className="cursor-pointer flex flex-col items-center py-12"
          >
            <div className="bg-indigo-100 p-4 rounded-full text-indigo-600 mb-4">
              <Camera className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800">Toque ou Arraste uma Foto</h3>
            <p className="text-sm text-slate-500 mt-2 max-w-xs mx-auto">Dê zoom no foco do problema. Suporta focos foliares, pragas ou análise de solo.</p>
          </div>
        )}
        <input 
          type="file" 
          accept="image/*" 
          className="hidden" 
          ref={fileInputRef} 
          onChange={handleFileChange}
        />
      </div>

      {previewURL && !result && !loading && (
        <button 
          onClick={handleDiagnose}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-4 px-6 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
        >
          <Upload className="w-5 h-5" />
          Analisar Imagem
        </button>
      )}

      {loading && (
        <div className="bg-white rounded-2xl p-8 border border-slate-100 shadow-sm flex flex-col items-center">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-4" />
          <h4 className="font-semibold text-slate-800">Analisando Padrões Biológicos...</h4>
          <p className="text-sm text-slate-500 text-center mt-2">Aguarde enquanto a IA processa milhões de características morfológicas.</p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3 text-red-800">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm">{error}</p>
        </div>
      )}

      {result && (
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className={`p-6 ${result.confidenceScore > 75 ? 'bg-amber-50 border-b border-amber-100' : 'bg-emerald-50 border-b border-emerald-100'}`}>
            <div className="flex items-start justify-between">
              <div>
                <h3 className={`text-xl font-bold ${result.confidenceScore > 75 ? 'text-amber-900' : 'text-emerald-900'}`}>Diagnóstico Concluído</h3>
                <p className={`text-sm mt-1 ${result.confidenceScore > 75 ? 'text-amber-700' : 'text-emerald-700'}`}>Confiança do Modelo: {result.confidenceScore}%</p>
              </div>
              <div className={`flex items-center justify-center w-14 h-14 rounded-full font-bold text-xl ${result.confidenceScore > 75 ? 'bg-amber-200 text-amber-900' : 'bg-emerald-200 text-emerald-900'}`}>
                {result.confidenceScore}
              </div>
            </div>
          </div>
          <div className="p-6 space-y-6">
            <div>
              <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">
                <AlertCircle className="w-4 h-4" /> Observação
              </h4>
              <p className="text-slate-800 text-lg leading-relaxed">{result.diagnostic}</p>
            </div>
            
            <div className="bg-indigo-50 rounded-xl p-5 border border-indigo-100">
              <h4 className="text-sm font-bold uppercase tracking-wider text-indigo-800 mb-2">Recomendação Especializada</h4>
              <p className="text-indigo-900">{result.solution}</p>
            </div>
            
            <button onClick={() => { setFile(null); setPreviewURL(null); setResult(null); }} className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-xl transition-colors">
              Fazer Nova Análise
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
