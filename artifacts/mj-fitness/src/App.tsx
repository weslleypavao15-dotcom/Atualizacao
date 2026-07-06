import React, { useState } from 'react';
import { Menu, Dumbbell, Home, Users, DollarSign, X } from 'lucide-react';
import { MenuPrincipal } from './pages/MenuPrincipal';
import { Alunos } from './pages/Alunos';
import { Financeiro } from './pages/Financeiro';
import { ToastContainer } from './components/Toast';

// DIAGNÓSTICO TEMPORÁRIO – remover após identificar o problema
alert('URL do Banco: ' + import.meta.env.VITE_SUPABASE_URL);

function App() {
  const [currentView, setCurrentView] = useState<'home' | 'alunos' | 'financeiro'>('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  const navItems = [
    { id: 'home', label: 'Menu Principal', icon: Home },
    { id: 'alunos', label: 'Alunos', icon: Users },
    { id: 'financeiro', label: 'Financeiro', icon: DollarSign },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out flex flex-col
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Mobile Header in Sidebar */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-100 bg-[#5A0B13] md:hidden">
          <div className="flex items-center gap-2 text-white">
            <Dumbbell size={24} />
            <span className="font-bold text-lg tracking-tight">MJ Fitness</span>
          </div>
          <button onClick={closeSidebar} className="text-white p-1">
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  closeSidebar();
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-[#5A0B13] text-white' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 bg-[#5A0B13] text-white flex items-center px-4 sticky top-0 z-30 shadow-md">
          <button 
            onClick={toggleSidebar}
            className="p-2 -ml-2 mr-2 md:hidden hover:bg-white/10 rounded-md transition-colors"
          >
            <Menu size={24} />
          </button>
          
          <div className="flex items-center justify-center gap-2 w-full md:w-auto">
            <Dumbbell size={28} />
            <span className="font-bold text-xl tracking-tight">MJ Fitness</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto w-full max-w-7xl mx-auto">
          {currentView === 'home' && <MenuPrincipal />}
          {currentView === 'alunos' && <Alunos />}
          {currentView === 'financeiro' && <Financeiro />}
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}

export default App;
