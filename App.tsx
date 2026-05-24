
import React, { useState } from 'react';
import { AppView, AppUser, UserType } from './types';
import { WelcomeScreen } from './components/barberflow/WelcomeScreen';
import { BottomNav } from './components/barberflow/BottomNav';
import { ClientHome } from './components/barberflow/ClientHome';
import { BookingFlow } from './components/barberflow/BookingFlow';
import { QueueStatus } from './components/barberflow/QueueStatus';
import { CutsFeed } from './components/barberflow/CutsFeed';
import { LoyaltyProgram } from './components/barberflow/LoyaltyProgram';
import { ClientProfile } from './components/barberflow/ClientProfile';
import { OwnerDashboard } from './components/barberflow/OwnerDashboard';
import { TeamManagement } from './components/barberflow/TeamManagement';
import { FinancialReport } from './components/barberflow/FinancialReport';

const OwnerProfile: React.FC<{ user: AppUser; onLogout: () => void }> = ({ user, onLogout }) => (
  <div className="flex-1 overflow-y-auto bg-[#0A0A0A] px-5 pt-10 pb-6">
    <div className="flex flex-col items-center mb-8">
      <img src={user.avatar} alt={user.name} className="w-24 h-24 rounded-2xl border-2 border-[#D4AF37] mb-4" />
      <h2 className="text-white font-display font-black text-2xl">{user.name}</h2>
      <span className="mt-1 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold">Dono da Barbearia</span>
    </div>
    <div className="space-y-3">
      {[
        { emoji: '🏪', label: 'BarberFlow Centro — SP', sub: 'Sua barbearia' },
        { emoji: '📱', label: user.phone, sub: 'Telefone' },
        { emoji: '👥', label: '5 Barbeiros', sub: 'Equipe atual' },
        { emoji: '💎', label: 'Plano Pro', sub: 'Assinatura ativa' },
      ].map(({ emoji, label, sub }) => (
        <div key={label} className="bg-[#111111] border border-[#1A1A1A] rounded-2xl px-4 py-3.5 flex items-center gap-4">
          <span className="text-2xl">{emoji}</span>
          <div>
            <p className="text-white font-semibold text-sm">{label}</p>
            <p className="text-[#6B7280] text-xs">{sub}</p>
          </div>
        </div>
      ))}
      <div className="h-px bg-[#1A1A1A] my-2" />
      <button
        onClick={onLogout}
        className="w-full py-3.5 rounded-2xl border border-[#C41E3A]/30 text-[#C41E3A] font-semibold text-sm"
      >
        Sair da conta
      </button>
    </div>
  </div>
);

const App: React.FC = () => {
  const [user, setUser] = useState<AppUser | null>(null);
  const [view, setView] = useState<AppView>(AppView.HOME);

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <div className="w-full max-w-sm min-h-screen flex flex-col">
          <WelcomeScreen onLogin={(u) => {
            setUser(u);
            setView(u.type === UserType.OWNER ? AppView.OWNER_DASHBOARD : AppView.HOME);
          }} />
        </div>
      </div>
    );
  }

  const navigate = (v: AppView) => setView(v);
  const logout = () => { setUser(null); setView(AppView.HOME); };

  const isClient = user.type === UserType.CLIENT;

  const renderView = () => {
    if (isClient) {
      switch (view) {
        case AppView.HOME:      return <ClientHome user={user} onNavigate={navigate} />;
        case AppView.BOOKING:   return <BookingFlow onNavigate={navigate} />;
        case AppView.QUEUE:     return <QueueStatus onNavigate={navigate} />;
        case AppView.FEED:      return <CutsFeed onNavigate={navigate} />;
        case AppView.LOYALTY:   return <LoyaltyProgram user={user} onNavigate={navigate} />;
        case AppView.PROFILE:   return <ClientProfile user={user} onLogout={logout} onNavigate={navigate} />;
        default:                return <ClientHome user={user} onNavigate={navigate} />;
      }
    } else {
      switch (view) {
        case AppView.OWNER_DASHBOARD: return <OwnerDashboard user={user} onNavigate={navigate} />;
        case AppView.TEAM:            return <TeamManagement onNavigate={navigate} />;
        case AppView.FINANCIAL:       return <FinancialReport onNavigate={navigate} />;
        case AppView.PROFILE:         return <OwnerProfile user={user} onLogout={logout} />;
        default:                      return <OwnerDashboard user={user} onNavigate={navigate} />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center">
      {/* Phone frame on large screens */}
      <div className="w-full max-w-sm bg-[#0A0A0A] flex flex-col" style={{ minHeight: '100vh', maxHeight: '100vh' }}>
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          {renderView()}
        </div>
        {/* Bottom nav — hidden during booking confirmation and queue to allow full-screen */}
        <BottomNav current={view} userType={user.type} onNavigate={navigate} />
      </div>
    </div>
  );
};

export default App;
