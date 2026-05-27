import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, Camera, Droplets, MessageSquare, Sprout, ShoppingBag, Map as MapIcon, FileText, LogIn, LogOut, CheckCircle2 } from 'lucide-react';
import { TabType } from './types';
import DashboardView from './components/DashboardView';
import DiagnosticView from './components/DiagnosticView';
import IrrigationView from './components/IrrigationView';
import ChatView from './components/ChatView';
import MarketplaceView from './components/MarketplaceView';
import MapView from './components/MapView';
import ReportView from './components/ReportView';
import DigitalTwinView from './components/DigitalTwinView';
import ProjectView from './components/ProjectView';
import { Brain, Calculator } from 'lucide-react';

import { FarmProvider } from './context/FarmContext';
import { AuthProvider, useAuth } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <FarmProvider>
        <AppContent />
      </FarmProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const { user, signInWithGoogle, logout } = useAuth();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView onNavigate={setActiveTab} />;
      case 'diagnostico': return <DiagnosticView />;
      case 'irrigacao': return <IrrigationView />;
      case 'chat': return <ChatView />;
      case 'marketplace': return <MarketplaceView />;
      case 'mapa': return <MapView />;
      case 'relatorios': return <ReportView />;
      case 'gemeo': return <DigitalTwinView />;
      case 'projecto': return <ProjectView />;
    }
  };

  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Painel' },
    { id: 'projecto', icon: Calculator, label: 'Projetos' },
    { id: 'gemeo', icon: Brain, label: 'Motor IA' },
    { id: 'diagnostico', icon: Camera, label: 'Visão AI' },
    { id: 'irrigacao', icon: Droplets, label: 'Irrigação' },
    { id: 'chat', icon: MessageSquare, label: 'Agrônomo AI' },
    { id: 'marketplace', icon: ShoppingBag, label: 'Loja' },
    { id: 'mapa', icon: MapIcon, label: 'Mapa' },
    { id: 'relatorios', icon: FileText, label: 'Relatórios' },
  ] as const;

  return (
    <div className="flex h-screen w-full bg-slate-50 text-slate-800 font-sans overflow-hidden">
      
      {/* Sidebar Desktop / Navbar Mobile */}
      <nav className="flex flex-col md:w-64 bg-slate-900 text-slate-300 transition-all z-20 absolute md:relative bottom-0 md:bottom-auto w-full md:h-full border-t md:border-r border-slate-800 overflow-x-auto md:overflow-y-auto">
        <div className="hidden md:flex items-center gap-3 p-6 select-none bg-slate-950">
          <div className="p-2 bg-emerald-500 rounded-lg shadow-lg shadow-emerald-500/20">
            <Sprout className="w-6 h-6 text-slate-900" />
          </div>
          <div>
            <h1 className="font-bold text-white text-xl tracking-tight">AgroMind AI</h1>
            <p className="text-xs text-emerald-400 font-medium">Digital Agronomist</p>
          </div>
        </div>
        
        <div className="flex md:flex-col justify-around md:justify-start w-full md:p-3 md:gap-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex md:w-full items-center justify-center md:justify-start gap-3 p-4 md:px-4 md:py-3 rounded-none md:rounded-xl font-medium transition-all duration-200 ${
                  isActive 
                  ? 'bg-emerald-500/10 text-emerald-400 shadow-[inset_0_-2px_0_0_#10b981] md:shadow-none' 
                  : 'hover:bg-slate-800/50 hover:text-white'
                }`}
              >
                <item.icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : 'text-slate-500'}`} />
                <span className="hidden md:block">{item.label}</span>
              </button>
            )
          })}
        </div>
        <div className="flex justify-between items-center bg-slate-900 border-t border-slate-800 p-4 shrink-0">
          {user ? (
            <div className="flex items-center gap-3">
              {user.photoURL && <img src={user.photoURL} alt="Avatar" className="w-8 h-8 rounded-full border border-emerald-500" />}
              <button
                onClick={logout}
                className="flex items-center justify-center gap-2 px-3 py-2 bg-slate-800 hover:bg-rose-900/50 text-slate-300 hover:text-white rounded-lg transition-colors text-sm font-medium w-full"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Sair</span>
              </button>
            </div>
          ) : (
            <button
              onClick={signInWithGoogle}
              className="flex items-center justify-center gap-2 px-4 py-2 w-full bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors font-medium text-sm"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden md:inline">Entrar (Google)</span>
            </button>
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-auto pb-20 md:pb-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed">
        {/* Subtle grid background overlay */}
        <div className="absolute inset-0 bg-slate-50/90 pointer-events-none" />
        
        <div className="max-w-5xl mx-auto p-4 md:p-8 relative z-10 min-h-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
