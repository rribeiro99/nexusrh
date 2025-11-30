
import React, { useState, useEffect, useRef } from 'react';
import { Icons } from './constants';
import { View, User, UserRole } from './types';
import { Dashboard } from './components/Dashboard';
import { Recruitment } from './components/Recruitment';
import { EmployeeList } from './components/EmployeeList';
import { AIChatBot } from './components/AIChatBot';
import { Login } from './components/Login';
import { LeaveManagement } from './components/LeaveManagement';
import { PerformanceManagement } from './components/PerformanceManagement';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<View>(View.DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Referência para o input de arquivo oculto
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Se não estiver logado, mostra apenas a tela de Login
  if (!user) {
    return <Login onLogin={setUser} />;
  }

  const handleLogout = () => {
    setUser(null);
    setCurrentView(View.DASHBOARD);
  };
  
  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && user) {
      const reader = new FileReader();
      reader.onloadend = () => {
        // Atualiza a foto do usuário com a string base64
        setUser({ ...user, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => (
    <button
      onClick={() => { setCurrentView(view); setSidebarOpen(false); }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        currentView === view
          ? 'bg-primary text-white shadow-lg shadow-indigo-500/20'
          : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
      }`}
    >
      <Icon className={`w-5 h-5 ${currentView === view ? 'text-white' : 'text-gray-400 group-hover:text-gray-900'}`} />
      <span className="font-medium text-sm">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-background flex text-gray-800 font-sans">
      {/* Sidebar Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 lg:hidden glass"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 z-30 h-screen w-72 bg-white border-r border-gray-100 p-6 flex flex-col transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">N</div>
          <span className="text-xl font-bold tracking-tight text-gray-900">Nexus RH</span>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto custom-scrollbar">
          <NavItem view={View.DASHBOARD} icon={Icons.LayoutDashboard} label="Dashboard" />
          
          {/* MENU PARA ADMINISTRADORES DE RH */}
          {user.role === UserRole.ADMIN && (
            <>
              <div className="pt-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider px-4">Gestão de Pessoas</div>
              <NavItem view={View.EMPLOYEES} icon={Icons.Users} label="Colaboradores" />
              <NavItem view={View.RECRUITMENT} icon={Icons.Briefcase} label="Recrutamento" />
              <NavItem view={View.DOCUMENTS} icon={Icons.FileText} label="Gestão Documental" />
              
              <div className="pt-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider px-4">Administrativo</div>
              <NavItem view={View.LEAVE_MANAGEMENT} icon={Icons.Calendar} label="Aprovações de Férias" />
              <NavItem view={View.PERFORMANCE} icon={Icons.BarChart} label="Avaliação de Desempenho" />
              <NavItem view={View.SETTINGS} icon={Icons.Settings} label="Configurações do Sistema" />
            </>
          )}

          {/* MENU PARA FUNCIONÁRIOS */}
          {user.role === UserRole.EMPLOYEE && (
            <>
              <div className="pt-4 pb-2 text-xs font-semibold text-gray-400 uppercase tracking-wider px-4">Meu Espaço</div>
              <NavItem view={View.LEAVE_MANAGEMENT} icon={Icons.Calendar} label="Minhas Solicitações" />
              <NavItem view={View.DOCUMENTS} icon={Icons.FileText} label="Meus Holerites" />
              <NavItem view={View.PERFORMANCE} icon={Icons.BarChart} label="Meu Desempenho" />
            </>
          )}
        </nav>
        
        <div className="mt-4 pt-4 border-t border-gray-100">
             <div className="bg-gray-50 p-3 rounded-xl flex items-center justify-between">
                <div 
                    className="flex items-center gap-3 group cursor-pointer relative" 
                    onClick={handleAvatarClick} 
                    title="Alterar foto de perfil"
                >
                    <div className="relative">
                        <img 
                            src={user.avatar} 
                            className="w-9 h-9 rounded-full border border-white shadow-sm object-cover" 
                            alt="User" 
                        />
                        <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <Icons.Camera className="w-4 h-4 text-white" />
                        </div>
                    </div>
                    <div className="overflow-hidden">
                        <p className="text-sm font-bold text-gray-900 truncate w-24">{user.name}</p>
                        <p className="text-[10px] text-gray-500 uppercase font-semibold">{user.role}</p>
                    </div>
                    {/* Input de arquivo oculto */}
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        className="hidden" 
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                </div>
                <button onClick={(e) => { e.stopPropagation(); handleLogout(); }} className="text-gray-400 hover:text-red-500 transition-colors" title="Sair">
                    <Icons.LogOut className="w-5 h-5" />
                </button>
            </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden bg-white border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-10">
           <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">N</div>
             <span className="font-bold text-gray-900">Nexus RH</span>
           </div>
           <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
             <Icons.Menu className="w-6 h-6" />
           </button>
        </header>

        <div className="flex-1 overflow-auto p-4 sm:p-8 bg-slate-50">
            <div className="max-w-7xl mx-auto h-full">
                {currentView === View.DASHBOARD && <Dashboard user={user} />}
                
                {/* Admin Views */}
                {user.role === UserRole.ADMIN && (
                  <>
                    {currentView === View.EMPLOYEES && <EmployeeList />}
                    {currentView === View.RECRUITMENT && <Recruitment />}
                    {currentView === View.SETTINGS && (
                      <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white rounded-xl border border-dashed border-gray-300">
                          <Icons.Settings className="w-16 h-16 text-gray-300 mb-4" />
                          <h3 className="text-xl font-semibold text-gray-900">Configurações do Sistema</h3>
                          <p className="text-gray-500 max-w-md mt-2">Área restrita a Administradores para configurar cargos, permissões e integrações.</p>
                      </div>
                    )}
                  </>
                )}

                {/* Shared/Common Views with Role Logic inside */}
                {currentView === View.LEAVE_MANAGEMENT && <LeaveManagement userRole={user.role} />}
                {currentView === View.PERFORMANCE && <PerformanceManagement user={user} />}
                
                {currentView === View.DOCUMENTS && (
                    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white rounded-xl border border-dashed border-gray-300">
                        <Icons.FileText className="w-16 h-16 text-gray-300 mb-4" />
                        <h3 className="text-xl font-semibold text-gray-900">
                           {user.role === UserRole.ADMIN ? 'Gestão de Documentos' : 'Meus Documentos'}
                        </h3>
                        <p className="text-gray-500 max-w-md mt-2">
                          {user.role === UserRole.ADMIN 
                            ? 'Repositório central para contratos, políticas e registros de funcionários.' 
                            : 'Acesse seus contracheques, contratos e comprovantes de rendimentos aqui.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
      </main>
      
      <AIChatBot />
    </div>
  );
};

export default App;
