
import React, { useState } from 'react';
import { AppUser, AppView } from '../../types';
import { Icons, MOCK_BOOKINGS, MOCK_BARBERS } from '../../constants';

interface Props {
  user: AppUser;
  onLogout: () => void;
  onNavigate: (v: AppView) => void;
}

const STATUS_STYLES: Record<string, string> = {
  confirmed: 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20',
  'in-progress': 'text-[#D4AF37] bg-[#D4AF37]/10 border-[#D4AF37]/20',
  completed: 'text-[#6B7280] bg-[#1A1A1A] border-[#2A2A2A]',
  cancelled: 'text-[#C41E3A] bg-[#C41E3A]/10 border-[#C41E3A]/20',
};

const STATUS_LABELS: Record<string, string> = {
  confirmed: 'Confirmado',
  'in-progress': 'Em andamento',
  completed: 'Concluído',
  cancelled: 'Cancelado',
};

export const ClientProfile: React.FC<Props> = ({ user, onLogout, onNavigate }) => {
  const [tab, setTab] = useState<'history' | 'prefs'>('history');
  const faveBarber = MOCK_BARBERS[0];

  const formatDate = (d: string) => {
    const dt = new Date(d + 'T00:00:00');
    return dt.toLocaleDateString('pt-BR', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
      {/* Profile header */}
      <div className="relative overflow-hidden">
        <div className="h-28" style={{ background: 'linear-gradient(135deg, #1A1300, #2A2000, #1A1000)' }} />
        <div className="px-5 pb-4 bg-[#0A0A0A]">
          <div className="flex items-end justify-between -mt-10 mb-4">
            <div className="relative">
              <img src={user.avatar} alt={user.name} className="w-20 h-20 rounded-2xl border-4 border-[#0A0A0A] object-cover" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg gold-bg flex items-center justify-center">
                <span className="text-[#0A0A0A] text-xs font-black">✓</span>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[#2A2A2A] text-[#6B7280] text-sm"
            >
              <Icons.LogOut className="w-4 h-4" /> Sair
            </button>
          </div>

          <h2 className="text-white font-display font-black text-2xl">{user.name}</h2>
          <p className="text-[#6B7280] text-sm">{user.phone}</p>
          <p className="text-[#4A4A4A] text-xs mt-0.5">Membro desde {user.memberSince}</p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3 mt-5">
            {[
              { label: 'Cortes', value: user.totalBookings, icon: '✂️' },
              { label: 'Pontos', value: user.loyaltyPoints, icon: '🏆' },
              { label: 'Barbeiro fav.', value: faveBarber.name.split(' ')[0], icon: '⭐' },
            ].map(({ label, value, icon }) => (
              <div key={label} className="bg-[#111111] border border-[#1A1A1A] rounded-xl p-3 text-center">
                <span className="text-xl">{icon}</span>
                <p className="text-white font-bold text-lg mt-1">{value}</p>
                <p className="text-[#6B7280] text-[10px] font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-5 pb-6">
        {/* Tabs */}
        <div className="flex gap-1 bg-[#111111] rounded-xl p-1 mb-5">
          {(['history', 'prefs'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                tab === t ? 'gold-bg text-[#0A0A0A]' : 'text-[#6B7280]'
              }`}
            >
              {t === 'history' ? '📋 Histórico' : '⚙️ Preferências'}
            </button>
          ))}
        </div>

        {/* History */}
        {tab === 'history' && (
          <div className="space-y-3">
            {MOCK_BOOKINGS.map(bk => (
              <div key={bk.id} className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 flex-1">
                    <img src={bk.barberAvatar} alt="" className="w-11 h-11 rounded-xl object-cover flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-white font-bold text-sm truncate">{bk.serviceName}</p>
                      <p className="text-[#6B7280] text-xs">com {bk.barberName}</p>
                      <p className="text-[#4A4A4A] text-xs mt-0.5">{formatDate(bk.date)} · {bk.time}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2 flex-shrink-0">
                    <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${STATUS_STYLES[bk.status]}`}>
                      {STATUS_LABELS[bk.status]}
                    </span>
                    <span className="text-[#D4AF37] font-bold text-sm">R$ {bk.price}</span>
                  </div>
                </div>
                {bk.status === 'completed' && (
                  <div className="flex gap-2 mt-3 pt-3 border-t border-[#1A1A1A]">
                    <button
                      onClick={() => onNavigate(AppView.BOOKING)}
                      className="flex-1 py-2 rounded-xl gold-bg text-[#0A0A0A] text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Icons.Repeat className="w-3.5 h-3.5" /> Repetir
                    </button>
                    <button className="flex-1 py-2 rounded-xl bg-[#1A1A1A] border border-[#2A2A2A] text-[#6B7280] text-xs font-medium">
                      Avaliar
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Preferences */}
        {tab === 'prefs' && (
          <div className="space-y-3">
            {[
              { icon: Icons.Bell, label: 'Notificações', desc: 'Lembretes de agendamento e promoções', active: true },
              { icon: Icons.CreditCard, label: 'Pagamentos', desc: 'Pix cadastrado · Cartão final 4321', active: false },
              { icon: Icons.MapPin, label: 'Barbearia favorita', desc: 'BarberFlow Centro — São Paulo', active: false },
              { icon: Icons.Phone, label: 'Whatsapp', desc: user.phone, active: false },
            ].map(({ icon: Icon, label, desc, active }) => (
              <div key={label} className="bg-[#111111] border border-[#1A1A1A] rounded-2xl px-4 py-3.5 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#1A1A1A] flex items-center justify-center text-[#D4AF37] flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold text-sm">{label}</p>
                  <p className="text-[#6B7280] text-xs mt-0.5">{desc}</p>
                </div>
                {active ? (
                  <div className="w-10 h-6 rounded-full gold-bg flex items-center justify-end pr-0.5">
                    <div className="w-5 h-5 rounded-full bg-[#0A0A0A]" />
                  </div>
                ) : (
                  <Icons.ChevronRight className="w-4 h-4 text-[#3A3A3A] flex-shrink-0" />
                )}
              </div>
            ))}

            <div className="h-px bg-[#1A1A1A] my-2" />

            <button onClick={onLogout} className="w-full py-3.5 rounded-2xl border border-[#C41E3A]/30 text-[#C41E3A] font-semibold text-sm flex items-center justify-center gap-2">
              <Icons.LogOut className="w-4 h-4" /> Sair da conta
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
