
import React, { useState, useEffect } from 'react';
import { AppView } from '../../types';
import { Icons, MOCK_BOOKINGS, MOCK_BARBERS } from '../../constants';

interface Props {
  onNavigate: (v: AppView) => void;
}

export const QueueStatus: React.FC<Props> = ({ onNavigate }) => {
  const [waitTime, setWaitTime] = useState(25);
  const [checkedIn, setCheckedIn] = useState(false);
  const booking = MOCK_BOOKINGS[0];
  const barber = MOCK_BARBERS[0];
  const position = booking.queuePosition ?? 3;
  const total = 5;

  useEffect(() => {
    if (!checkedIn) return;
    const id = setInterval(() => setWaitTime(t => Math.max(0, t - 1)), 60000);
    return () => clearInterval(id);
  }, [checkedIn]);

  const radius = 64;
  const circ = 2 * Math.PI * radius;
  const progress = checkedIn ? ((total - position + 1) / total) : 0.1;
  const offset = circ * (1 - progress);

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => onNavigate(AppView.HOME)} className="w-9 h-9 rounded-xl bg-[#111111] border border-[#1A1A1A] flex items-center justify-center text-[#6B7280]">
            <Icons.ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-white font-display font-bold text-xl">Sua Fila</h1>
        </div>

        {/* Queue ring */}
        <div className="flex flex-col items-center py-8">
          <div className="relative">
            <svg width="160" height="160" className="-rotate-90">
              <circle cx="80" cy="80" r={radius} fill="none" stroke="#1A1A1A" strokeWidth="10" />
              <circle
                cx="80" cy="80" r={radius}
                fill="none"
                stroke={checkedIn ? '#D4AF37' : '#2A2A2A'}
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                style={{ transition: 'stroke-dashoffset 0.8s ease, stroke 0.4s' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-display font-black text-white leading-none">{position}</span>
              <span className="text-[#6B7280] text-xs font-semibold uppercase tracking-wider mt-1">na fila</span>
            </div>
          </div>

          <div className="text-center mt-4">
            {checkedIn ? (
              <>
                <p className="text-white font-bold text-lg">{position === 1 ? 'Sua vez é a próxima!' : `${position - 1} ${position - 1 === 1 ? 'pessoa' : 'pessoas'} na sua frente`}</p>
                <p className="text-[#D4AF37] text-3xl font-black mt-1">{waitTime} min</p>
                <p className="text-[#6B7280] text-sm">tempo estimado de espera</p>
              </>
            ) : (
              <>
                <p className="text-white font-bold text-lg">Faça check-in para entrar na fila</p>
                <p className="text-[#6B7280] text-sm mt-1">Avise quando você chegou na barbearia</p>
              </>
            )}
          </div>
        </div>

        {/* Barber card */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 mb-4 flex items-center gap-4">
          <div className="relative">
            <img src={barber.avatar} alt={barber.name} className="w-14 h-14 rounded-xl object-cover" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#22C55E] border-2 border-[#111111] neon-glow" />
          </div>
          <div className="flex-1">
            <p className="text-white font-bold">{barber.name}</p>
            <p className="text-[#6B7280] text-sm">{barber.specialty}</p>
            <div className="flex items-center gap-1 mt-1">
              <Icons.Star className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs font-bold">{barber.rating}</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[#6B7280] text-xs">Atendendo</p>
            <div className="flex items-center gap-1 mt-1">
              <div className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-[#22C55E] text-xs font-semibold">Em andamento</span>
            </div>
          </div>
        </div>

        {/* Booking info */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 mb-4">
          <h3 className="text-[#6B7280] text-xs font-semibold uppercase tracking-wider mb-3">Detalhes do agendamento</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[#6B7280] text-sm flex items-center gap-2">
                <Icons.Scissors className="w-4 h-4" /> Serviço
              </span>
              <span className="text-white font-semibold text-sm">{booking.serviceName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#6B7280] text-sm flex items-center gap-2">
                <Icons.Clock className="w-4 h-4" /> Horário
              </span>
              <span className="text-white font-semibold text-sm">{booking.time}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-[#6B7280] text-sm flex items-center gap-2">
                <Icons.DollarSign className="w-4 h-4" /> Valor
              </span>
              <span className="text-[#D4AF37] font-bold">R$ {booking.price}</span>
            </div>
          </div>
        </div>

        {/* Queue progress */}
        {checkedIn && (
          <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 mb-4">
            <h3 className="text-[#6B7280] text-xs font-semibold uppercase tracking-wider mb-3">Posições na fila</h3>
            <div className="space-y-3">
              {Array.from({ length: total }).map((_, i) => {
                const pos = i + 1;
                const isMe = pos === position;
                const isDone = pos < position;
                return (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      isDone ? 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30' :
                      isMe ? 'gold-bg text-[#0A0A0A] gold-glow' :
                      'bg-[#1A1A1A] text-[#3A3A3A] border border-[#2A2A2A]'
                    }`}>
                      {isDone ? <Icons.Check className="w-4 h-4" /> : pos}
                    </div>
                    <div className={`flex-1 text-sm font-medium ${isMe ? 'text-[#D4AF37]' : isDone ? 'text-[#3A3A3A] line-through' : 'text-[#6B7280]'}`}>
                      {isMe ? 'Você 👈' : isDone ? 'Atendido' : `Cliente ${pos}`}
                    </div>
                    {isMe && <span className="text-[#D4AF37] text-xs font-bold">Você!</span>}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* QR / Check-in */}
        {!checkedIn ? (
          <div className="space-y-3">
            <button
              onClick={() => setCheckedIn(true)}
              className="w-full py-4 rounded-2xl gold-bg font-display font-bold text-[#0A0A0A] text-lg flex items-center justify-center gap-3 gold-glow"
            >
              <Icons.QrCode className="w-6 h-6" /> Fazer Check-in
            </button>
            <p className="text-center text-[#4A4A4A] text-xs">Mostre o QR na entrada da barbearia</p>
          </div>
        ) : (
          <div className="space-y-3">
            <button
              onClick={() => onNavigate(AppView.HOME)}
              className="w-full py-3 rounded-2xl border border-[#2A2A2A] text-[#6B7280] font-medium text-sm"
            >
              Voltar ao início
            </button>
            <p className="text-center text-[#22C55E] text-xs font-semibold">
              ✓ Check-in realizado · O barbeiro foi notificado
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
