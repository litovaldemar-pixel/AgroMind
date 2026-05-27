import { BarChart3, Download, FileText, Calendar, TrendingUp } from 'lucide-react';

export default function ReportView() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <FileText className="w-8 h-8 text-indigo-600" />
            Relatórios Agrícolas
          </h2>
          <p className="text-slate-500 mt-1">Análise histórica, previsão de safra e produtividade.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm w-full md:w-auto">
          <Download className="w-4 h-4" /> Exportar PDF
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-emerald-100 p-3 rounded-xl text-emerald-600">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md mb-1 border border-emerald-100">+14% vs. passado</span>
          </div>
          <h4 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Produtividade Esperada</h4>
          <p className="text-3xl font-bold text-slate-800">8.5 ton/ha</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-blue-100 p-3 rounded-xl text-blue-600">
              <Calendar className="w-6 h-6" />
            </div>
          </div>
          <h4 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Estimativa de Colheita</h4>
          <p className="text-3xl font-bold text-slate-800">12 a 18 Ago</p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-purple-100 p-3 rounded-xl text-purple-600">
              <BarChart3 className="w-6 h-6" />
            </div>
          </div>
          <h4 className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Eficiência Hídrica</h4>
          <p className="text-3xl font-bold text-slate-800">92%</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
         <div className="p-6 border-b border-slate-100">
           <h3 className="text-lg font-bold text-slate-800">Relatórios Recentes</h3>
         </div>
         
         <div className="divide-y divide-slate-100">
           {[
             { title: 'Análise de Solo Trimensal', date: '10 Maio 2026', status: 'Concluído', type: 'Solo' },
             { title: 'Balanço de Defensivos - Abril', date: '01 Maio 2026', status: 'Revisão', type: 'Insumos' },
             { title: 'Mapeamento de Pragas via Drone', date: '28 Abr 2026', status: 'Crítico', type: 'Sanidade' },
           ].map((report, idx) => (
             <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 hover:bg-slate-50 transition-colors">
               <div className="flex items-center gap-4">
                 <div className="bg-slate-100 p-3 rounded-xl text-slate-500 hidden sm:block">
                   <FileText className="w-5 h-5" />
                 </div>
                 <div>
                   <h4 className="font-semibold text-slate-800 text-base">{report.title}</h4>
                   <div className="flex items-center gap-2 mt-1">
                     <span className="text-sm text-slate-500">{report.date}</span>
                     <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                     <span className="text-sm font-medium text-slate-600">{report.type}</span>
                   </div>
                 </div>
               </div>
               <div className="mt-4 sm:mt-0 flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                 <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                   report.status === 'Concluído' ? 'bg-emerald-100 text-emerald-700' :
                   report.status === 'Revisão' ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                 }`}>
                   {report.status}
                 </span>
                 <button className="text-indigo-600 hover:text-indigo-800 font-medium text-sm px-3 py-1.5 hover:bg-indigo-50 rounded-lg transition-colors">
                   Visualizar
                 </button>
               </div>
             </div>
           ))}
         </div>
      </div>
    </div>
  );
}
