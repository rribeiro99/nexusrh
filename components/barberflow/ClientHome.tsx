
import React, { useState } from 'react';
import { AppUser, AppView, Booking } from '../../types';
import { Icons, MOCK_BARBERS, MOCK_SERVICES, MOCK_BOOKINGS, MOCK_NOTIFICATIONS } from '../../constants';

interface Props {
  user: AppUser;
  onNavigate: (v: AppView, data?: unknown) => void;
}

export const ClientHome: React.FC<Props> = ({ user, onNavigate }) => {
  const [showNotifs, setShowNotifs] = useState(false);
  const nextBooking = MOCK_BOOKINGS.find(b => b.status === 'confirmed');
  const unreadCount = MOCK_NOTIFICATIONS.filter(n => !n.read).length;

  const dateLabel = (d: string) => {
    const dt = new Date(d + 'T00:00:00');
    return dt.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
      {/* Header */}
      <div className="px-5 pt-6 pb-4 bg-[#0A0A0A] sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[#6B7280] text-sm">Bom dia 👋</p>
            <h1 className="text-white font-display font-bold text-xl leading-tight">{user.name.split(' ')[0]}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setShowNotifs(!showNotifs)} className="relative w-10 h-10 rounded-xl bg-[#111111] border border-[#1A1A1A] flex items-center justify-center text-[#6B7280]">
              <Icons.Bell className="w-5 h-5" />
              {unreadCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C41E3A] rounded-full text-white text-[9px] font-bold flex items-center justify-center">{unreadCount}</span>}
            </button>
            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-xl object-cover border-2 border-[#D4AF37]" />
          </div>
        </div>

        {/* Notifications dropdown */}
        {showNotifs && (
          <div className="absolute top-20 right-5 w-80 bg-[#111111] border border-[#2A2A2A] rounded-2xl shadow-2xl z-50 overflow-hidden fade-in">
            <div className="p-4 border-b border-[#1A1A1A]">
              <h3 className="text-white font-bold text-sm">Notificações</h3>
            </div>
            {MOCK_NOTIFICATIONS.map(n => (
              <div key={n.id} className={`p-4 border-b border-[#1A1A1A] last:border-0 ${!n.read ? 'bg-[#D4AF37]/5' : ''}`}>
                <div className="flex gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${n.type === 'booking' ? 'bg-[#D4AF37]/20 text-[#D4AF37]' : n.type === 'loyalty' ? 'bg-green-500/20 text-green-400' : 'bg-[#C41E3A]/20 text-[#C41E3A]'}`}>
                    {n.type === 'booking' ? <Icons.Calendar className="w-4 h-4" /> : n.type === 'loyalty' ? <Icons.Trophy className="w-4 h-4" /> : <Icons.Zap className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-white text-xs font-semibold">{n.title}</p>
                    <p className="text-[#6B7280] text-xs mt-0.5">{n.body}</p>
                    <p className="text-[#3A3A3A] text-[10px] mt-1">{n.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showNotifs && <div className="fixed inset-0 z-40" onClick={() => setShowNotifs(false)} />}

      <div className="px-5 space-y-6 pb-6">
        {/* Smart suggestion — repeat last booking */}
        {nextBooking && (
          <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/20 bg-gradient-to-br from-[#111111] to-[#1A1400]">
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-[#22C55E] neon-glow" />
                    <span className="text-[#22C55E] text-xs font-semibold uppercase tracking-wider">Próximo agendamento</span>
                  </div>
                  <h3 className="text-white font-bold text-base">{nextBooking.serviceName}</h3>
                  <p className="text-[#9CA3AF] text-sm mt-0.5">com {nextBooking.barberName}</p>
                  <div className="flex items-center gap-3 mt-3">
                    <span className="flex items-center gap-1 text-[#D4AF37] text-xs font-medium">
                      <Icons.Calendar className="w-3.5 h-3.5" />
                      {dateLabel(nextBooking.date)} · {nextBooking.time}
                    </span>
                  </div>
                </div>
                <img src={nextBooking.barberAvatar} alt="" className="w-14 h-14 rounded-xl object-cover border-2 border-[#D4AF37]/30 flex-shrink-0" />
              </div>
              <div className="flex gap-2 mt-4">
                <button onClick={() => onNavigate(AppView.QUEUE)} className="flex-1 py-2.5 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-sm font-semibold flex items-center justify-center gap-2">
                  <Icons.MapPin className="w-4 h-4" /> Ver fila
                </button>
                <button className="flex-1 py-2.5 rounded-xl gold-bg text-[#0A0A0A] text-sm font-bold flex items-center justify-center gap-2">
                  <Icons.Repeat className="w-4 h-4" /> Repetir
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Loyalty points strip */}
        <div className="rounded-2xl bg-[#111111] border border-[#1A1A1A] p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gold-bg flex items-center justify-center">
              <Icons.Trophy className="w-5 h-5 text-[#0A0A0A]" />
            </div>
            <div>
              <p className="text-[#6B7280] text-xs">Seus pontos</p>
              <p className="text-white font-bold text-lg">{user.loyaltyPoints.toLocaleString('pt-BR')} pts</p>
            </div>
          </div>
          <button onClick={() => onNavigate(AppView.LOYALTY)} className="px-4 py-2 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-xs font-bold">
            Ver prêmios
          </button>
        </div>

        {/* Agendar Agora CTA */}
        <button
          onClick={() => onNavigate(AppView.BOOKING)}
          className="w-full py-5 rounded-2xl gold-bg flex items-center justify-center gap-3 shadow-2xl gold-glow transition-all active:scale-95"
        >
          <Icons.Scissors className="w-6 h-6 text-[#0A0A0A]" />
          <span className="font-display font-black text-[#0A0A0A] text-xl tracking-tight">Agendar Agora</span>
        </button>

        {/* Available barbers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white font-bold text-base">Disponíveis agora</h2>
            <span className="text-[#D4AF37] text-xs font-semibold">{MOCK_BARBERS.filter(b => b.available).length} online</span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1" style={{ scrollbarWidth: 'none' }}>
            {MOCK_BARBERS.map(barber => (
              <button
                key={barber.id}
                onClick={() => onNavigate(AppView.BOOKING)}
                className="flex-shrink-0 w-32 bg-[#111111] border border-[#1A1A1A] rounded-2xl p-3 text-left card-hover"
              >
                <div className="relative mb-2">
                  <img src={barber.avatar} alt={barber.name} className="w-12 h-12 rounded-xl object-cover" />
                  <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#111111] ${barber.available ? 'bg-[#22C55E]' : 'bg-[#3A3A3A]'}`} />
                </div>
                <p className="text-white font-semibold text-xs leading-tight">{barber.name.split(' ')[0]}</p>
                <p className="text-[#6B7280] text-[10px] mt-0.5 leading-tight">{barber.specialty.split('&')[0].trim()}</p>
                <div className="flex items-center gap-1 mt-2">
                  <Icons.Star className="w-3 h-3 text-[#D4AF37]" />
                  <span className="text-[#D4AF37] text-[10px] font-bold">{barber.rating}</span>
                </div>
                {barber.available ? (
                  <span className="text-[10px] text-[#22C55E] font-medium mt-1 block">
                    {barber.queueCount === 0 ? 'Livre agora' : `~${barber.waitTime} min`}
                  </span>
                ) : (
                  <span className="text-[10px] text-[#4A4A4A] font-medium mt-1 block">{barber.waitTime} min espera</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Popular services */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white font-bold text-base">Serviços populares</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {MOCK_SERVICES.filter(s => s.popular).map(service => (
              <button
                key={service.id}
                onClick={() => onNavigate(AppView.BOOKING)}
                className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 text-left card-hover active:scale-95"
              >
                <span className="text-3xl">{service.emoji}</span>
                <h3 className="text-white font-bold text-sm mt-2">{service.name}</h3>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[#D4AF37] font-bold text-sm">R$ {service.price}</span>
                  <span className="text-[#4A4A4A] text-xs">{service.duration} min</span>
                </div>
              </button>
            ))}
            <button
              onClick={() => onNavigate(AppView.BOOKING)}
              className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 border-dashed rounded-2xl p-4 text-left card-hover active:scale-95 flex flex-col items-center justify-center gap-2"
            >
              <Icons.Plus className="w-6 h-6 text-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-semibold">Ver todos</span>
            </button>
          </div>
        </div>

        {/* Promo banner */}
        <div className="rounded-2xl overflow-hidden relative" style={{ background: 'linear-gradient(135deg, #1A0A00 0%, #2A1500 100%)' }}>
          <div className="p-5 relative z-10">
            <span className="inline-block px-2 py-0.5 rounded-full bg-[#C41E3A] text-white text-[10px] font-bold uppercase tracking-wider mb-2">Promoção</span>
            <h3 className="text-white font-display font-bold text-lg leading-tight">Quinta dos<br />Fades 🔥</h3>
            <p className="text-[#9CA3AF] text-sm mt-1">20% off em todos os fades</p>
            <button
              onClick={() => onNavigate(AppView.BOOKING)}
              className="mt-4 px-5 py-2.5 rounded-xl gold-bg text-[#0A0A0A] font-bold text-sm flex items-center gap-2 w-fit"
            >
              Aproveitar <Icons.ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-28 flex items-center justify-center opacity-10">
            <Icons.Scissors className="w-28 h-28 text-[#D4AF37] rotate-45" />
          </div>
        </div>

        {/* Cut feed preview */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white font-bold text-base">Feed de Cortes</h2>
            <button onClick={() => onNavigate(AppView.FEED)} className="text-[#D4AF37] text-xs font-semibold">Ver tudo</button>
          </div>
          <button
            onClick={() => onNavigate(AppView.FEED)}
            className="w-full h-36 rounded-2xl overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg, #1a1a2e, #16213e)' }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <p className="text-5xl mb-2">💈</p>
                <p className="text-white font-bold">Ver cortes recentes</p>
                <p className="text-[#9CA3AF] text-sm">Inspire-se e agende</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
