
import React, { useState } from 'react';
import { AppView } from '../../types';
import { Icons, MOCK_TEAM } from '../../constants';

interface Props {
  onNavigate: (v: AppView) => void;
}

export const TeamManagement: React.FC<Props> = ({ onNavigate }) => {
  const [selected, setSelected] = useState<string | null>(null);

  const member = selected ? MOCK_TEAM.find(m => m.id === selected) : null;

  if (member) {
    return (
      <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
        <div className="px-5 pt-6 pb-4">
          <button onClick={() => setSelected(null)} className="flex items-center gap-2 text-[#6B7280] text-sm mb-6">
            <Icons.ChevronLeft className="w-4 h-4" /> Equipe
          </button>

          {/* Barber profile */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-3">
              <img src={member.avatar} alt={member.name} className="w-24 h-24 rounded-2xl object-cover border-2 border-[#D4AF37]" />
              <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-[#0A0A0A] ${member.available ? 'bg-[#22C55E]' : 'bg-[#3A3A3A]'}`} />
            </div>
            <h2 className="text-white font-display font-black text-2xl">{member.name}</h2>
            <p className="text-[#9CA3AF] text-sm">{member.specialty}</p>
            <div className="flex items-center gap-1 mt-1">
              <Icons.Star className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-[#D4AF37] font-bold">{member.rating}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            {[
              { label: 'Cortes hoje', value: member.bookingsToday, icon: '✂️' },
              { label: 'Cortes no mês', value: member.bookingsMonth, icon: '📅' },
              { label: 'Faturamento', value: `R$ ${member.revenue.toLocaleString('pt-BR')}`, icon: '💰' },
              { label: 'Comissão', value: `${member.commission}%`, icon: '📊' },
            ].map(({ label, value, icon }) => (
              <div key={label} className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 text-center">
                <span className="text-2xl">{icon}</span>
                <p className="text-white font-black text-xl mt-1">{value}</p>
                <p className="text-[#6B7280] text-xs">{label}</p>
              </div>
            ))}
          </div>

          {/* Commission calc */}
          <div className="bg-gradient-to-br from-[#1A1300] to-[#2A2000] border border-[#D4AF37]/20 rounded-2xl p-4 mb-5">
            <h3 className="text-[#D4AF37] font-bold text-sm mb-3">💰 Repasse do Mês</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-[#9CA3AF] text-sm">Faturamento bruto</span>
                <span className="text-white font-semibold">R$ {member.revenue.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9CA3AF] text-sm">Comissão ({member.commission}%)</span>
                <span className="text-[#22C55E] font-bold">R$ {Math.round(member.revenue * member.commission / 100).toLocaleString('pt-BR')}</span>
              </div>
              <div className="h-px bg-[#D4AF37]/20 my-1" />
              <div className="flex justify-between">
                <span className="text-white font-bold">Repasse líquido</span>
                <span className="text-[#D4AF37] font-black text-lg">R$ {Math.round(member.revenue * member.commission / 100).toLocaleString('pt-BR')}</span>
              </div>
            </div>
          </div>

          {/* Today's schedule */}
          <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4">
            <h3 className="text-white font-bold text-sm mb-3">Agenda de Hoje</h3>
            <div className="space-y-2">
              {[
                { time: '09:00', client: 'João S.', service: 'Corte + Barba', done: true },
                { time: '10:00', client: 'Pedro M.', service: 'Corte', done: true },
                { time: '11:30', client: 'Carlos A.', service: 'Fade', done: false, current: true },
                { time: '13:00', client: 'Rafael B.', service: 'Corte + Barba', done: false },
                { time: '14:30', client: 'André L.', service: 'Barba', done: false },
              ].map((slot, i) => (
                <div key={i} className={`flex items-center gap-3 p-2 rounded-xl ${slot.current ? 'bg-[#D4AF37]/10 border border-[#D4AF37]/20' : ''}`}>
                  <span className={`text-xs font-bold w-14 flex-shrink-0 ${slot.done ? 'text-[#3A3A3A]' : slot.current ? 'text-[#D4AF37]' : 'text-[#6B7280]'}`}>{slot.time}</span>
                  <div className={`flex-1 ${slot.done ? 'opacity-40' : ''}`}>
                    <p className={`text-sm font-semibold ${slot.current ? 'text-white' : 'text-[#9CA3AF]'}`}>{slot.client}</p>
                    <p className="text-[#4A4A4A] text-xs">{slot.service}</p>
                  </div>
                  {slot.done && <Icons.CheckCircle className="w-4 h-4 text-[#22C55E] flex-shrink-0" />}
                  {slot.current && <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse flex-shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-white font-display font-black text-2xl">Equipe</h1>
          <button className="w-9 h-9 rounded-xl gold-bg flex items-center justify-center">
            <Icons.Plus className="w-5 h-5 text-[#0A0A0A]" />
          </button>
        </div>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {[
            { label: 'Online', value: MOCK_TEAM.filter(m => m.available).length, color: '#22C55E' },
            { label: 'Total', value: MOCK_TEAM.length, color: '#D4AF37' },
            { label: 'Cortes hoje', value: MOCK_TEAM.reduce((s, m) => s + m.bookingsToday, 0), color: '#9CA3AF' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-[#111111] border border-[#1A1A1A] rounded-xl p-3 text-center">
              <p className="font-black text-2xl" style={{ color }}>{value}</p>
              <p className="text-[#6B7280] text-[10px] font-medium">{label}</p>
            </div>
          ))}
        </div>

        {/* Team list */}
        <div className="space-y-3">
          {MOCK_TEAM.sort((a, b) => b.revenue - a.revenue).map((member, i) => (
            <button
              key={member.id}
              onClick={() => setSelected(member.id)}
              className="w-full bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 flex items-center gap-4 text-left card-hover"
            >
              {/* Rank badge */}
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0 ${
                i === 0 ? 'gold-bg text-[#0A0A0A]' : i === 1 ? 'bg-[#9CA3AF] text-[#0A0A0A]' : i === 2 ? 'bg-[#CD7F32] text-white' : 'bg-[#1A1A1A] text-[#6B7280]'
              }`}>
                {i + 1}
              </div>
              <div className="relative flex-shrink-0">
                <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-xl object-cover" />
                <div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-[#111111] ${member.available ? 'bg-[#22C55E]' : 'bg-[#3A3A3A]'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-bold text-sm truncate">{member.name}</p>
                <p className="text-[#6B7280] text-xs">{member.specialty}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="flex items-center gap-0.5">
                    <Icons.Star className="w-3 h-3 text-[#D4AF37]" />
                    <span className="text-[#D4AF37] text-xs font-bold">{member.rating}</span>
                  </span>
                  <span className="text-[#4A4A4A] text-xs">·</span>
                  <span className="text-[#6B7280] text-xs">{member.bookingsToday} hoje</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-[#D4AF37] font-black text-base">R$ {Math.round(member.revenue / 1000)}k</p>
                <p className="text-[#4A4A4A] text-[10px]">{member.commission}% comissão</p>
              </div>
              <Icons.ChevronRight className="w-4 h-4 text-[#3A3A3A] flex-shrink-0" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
