import { Calculator, Plus, Trash2, Save, Tractor, CheckCircle2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useFarm } from '../context/FarmContext';
import { useAuth } from '../context/AuthContext';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export default function ProjectView() {
  const { farmData } = useFarm();
  const { user } = useAuth();
  const [area, setArea] = useState<number>(1);
  const [items, setItems] = useState<{ id: string, category: string, name: string, unitCost: number, quantity: number }[]>([
    { id: '1', category: 'Sementes', name: `Semente de ${farmData.crop}`, unitCost: 1500, quantity: 2 },
    { id: '2', category: 'Fertilizante', name: 'Ureia (50kg)', unitCost: 2500, quantity: 4 },
  ]);

  const [newItem, setNewItem] = useState({ category: 'Sementes', name: '', unitCost: 0, quantity: 1 });
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (!user) {
      // Fallback local storage for unauthenticated users
      const saved = localStorage.getItem('agromind_projects');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          setArea(parsed.area || 1);
          setItems(parsed.items || []);
        } catch (e) {
          console.error('Failed to parse saved projects', e);
        }
      }
      return;
    }

    async function loadProject() {
      try {
        const docRef = doc(db, 'users', user!.uid, 'projects', 'default');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setArea(data.area || 1);
          setItems(data.items || []);
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, `users/${user!.uid}/projects/default`);
      }
    }
    loadProject();
  }, [user]);

  const addItem = () => {
    if (newItem.name && newItem.unitCost > 0) {
      setItems([...items, { ...newItem, id: Math.random().toString() }]);
      setNewItem({ category: 'Sementes', name: '', unitCost: 0, quantity: 1 });
      setIsSaved(false);
    }
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    setIsSaved(false);
  };

  const saveProject = async () => {
    if (!user) {
      localStorage.setItem('agromind_projects', JSON.stringify({ area, items }));
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
      return;
    }

    try {
      const docRef = doc(db, 'users', user.uid, 'projects', 'default');
      await setDoc(docRef, {
        userId: user.uid,
        area,
        items,
        updatedAt: Date.now()
      });
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/projects/default`);
    }
  };

  const totalCost = items.reduce((acc, item) => acc + (item.unitCost * item.quantity), 0) * area;

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-2">
            <Calculator className="w-8 h-8 text-indigo-600" />
            Cotação & Projeto
          </h2>
          <p className="text-slate-500 mt-1">Simule custos de produção agrícola para a sua área.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
            <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Tractor className="w-5 h-5 text-slate-400" />
              Tamanho do Projeto
            </h3>
            <div>
              <label className="block text-sm font-semibold text-slate-600 mb-1">Área de Plantio (Hectares)</label>
              <input 
                type="number" 
                min="0.1" 
                step="0.1" 
                value={area} 
                onChange={(e) => setArea(Number(e.target.value))} 
                className="w-full max-w-xs bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500" 
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Adicionar Insumos/ Serviços</h3>
              <div className="flex flex-wrap gap-4 items-end">
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Categoria</label>
                  <select value={newItem.category} onChange={e => setNewItem({...newItem, category: e.target.value})} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                    <option>Sementes</option>
                    <option>Fertilizante</option>
                    <option>Defensivos</option>
                    <option>Mão de Obra</option>
                    <option>Equipamento</option>
                  </select>
                </div>
                <div className="flex-1 min-w-[200px]">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Descrição</label>
                  <input type="text" placeholder="Ex: Trator (hora)" value={newItem.name} onChange={e => setNewItem({...newItem, name: e.target.value})} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div className="w-24">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Qtd / ha</label>
                  <input type="number" min="1" value={newItem.quantity} onChange={e => setNewItem({...newItem, quantity: Number(e.target.value)})} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <div className="w-32">
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Custo Un. (MZN)</label>
                  <input type="number" min="0" value={newItem.unitCost} onChange={e => setNewItem({...newItem, unitCost: Number(e.target.value)})} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
                </div>
                <button onClick={addItem} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center h-[38px]">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-0">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50/50 text-slate-500 border-b border-slate-100">
                  <tr>
                    <th className="font-semibold p-4">Categoria</th>
                    <th className="font-semibold p-4">Descrição</th>
                    <th className="font-semibold p-4">Qtd/ha</th>
                    <th className="font-semibold p-4">Custo Un.</th>
                    <th className="font-semibold p-4">Subtotal/ha</th>
                    <th className="font-semibold p-4 w-10"></th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 text-slate-500">{item.category}</td>
                      <td className="p-4 font-medium text-slate-800">{item.name}</td>
                      <td className="p-4">{item.quantity}</td>
                      <td className="p-4">{item.unitCost.toLocaleString('pt-MZ')} MZN</td>
                      <td className="p-4 font-semibold text-slate-700">{(item.unitCost * item.quantity).toLocaleString('pt-MZ')} MZN</td>
                      <td className="p-4">
                        <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 p-1 rounded-md hover:bg-red-50">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {items.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-slate-400">Nenhum custo adicionado.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl flex flex-col h-fit sticky top-6">
          <h3 className="text-xl font-bold mb-6">Resumo Financeiro</h3>
          
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center text-slate-400">
              <span>Área Total</span>
              <span className="font-medium text-white">{area} hectares</span>
            </div>
            <div className="flex justify-between items-center text-slate-400">
              <span>Custo Médio / ha</span>
              <span className="font-medium text-white">{(totalCost / area).toLocaleString('pt-MZ')} MZN</span>
            </div>
          </div>

          <div className="mt-auto border-t border-slate-700 pt-6">
            <p className="text-sm text-slate-400 uppercase tracking-widest font-semibold mb-2">Investimento Total Estimado</p>
            <p className="text-4xl font-bold text-emerald-400">{totalCost.toLocaleString('pt-MZ')} MZN</p>
          </div>

          <button onClick={saveProject} className={`w-full mt-8 font-medium py-3 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 ${isSaved ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-indigo-600 hover:bg-indigo-500 text-white'}`}>
            {isSaved ? <><CheckCircle2 className="w-5 h-5" /> Salvo com Sucesso!</> : <><Save className="w-5 h-5" /> Salvar Projeto (Base de Dados)</>}
          </button>
        </div>
      </div>
    </div>
  );
}
