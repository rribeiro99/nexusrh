
import React, { useState } from 'react';
import { AppUser, AppView } from '../../types';
import { Icons, MOCK_TEAM, MOCK_WEEKLY_REVENUE, MOCK_BOOKINGS } from '../../constants';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

interface Props {
  user: AppUser;
  onNavigate: (v: AppView) => void;
}

const StatCard: React.FC<{ icon: React.FC<React.SVGProps<SVGSVGElement>>; label: string; value: string; change: string; positive: boolean }> = ({ icon: Icon, label, value, change, positive }) => (
  <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4">
    <div className="flex items-center justify-between mb-3">
      <div className="w-9 h-9 rounded-xl gold-bg flex items-center justify-center">
        <Icon className="w-4 h-4 text-[#0A0A0A]" />
      </div>
      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${positive ? 'text-[#22C55E] bg-[#22C55E]/10' : 'text-[#C41E3A] bg-[#C41E3A]/10'}`}>
        {change}
      </span>
    </div>
    <p className="text-[#6B7280] text-xs font-medium">{label}</p>
    <p className="text-white font-display font-black text-2xl mt-0.5">{value}</p>
  </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3 py-2">
        <p className="text-[#6B7280] text-xs">{label}</p>
        <p className="text-[#D4AF37] font-bold text-sm">R$ {payload[0].value.toLocaleString('pt-BR')}</p>
      </div>
    );
  }
  return null;
};

export const OwnerDashboard: React.FC<Props> = ({ user, onNavigate }) => {
  const [period, setPeriod] = useState<'week' | 'month'>('week');

  const totalRevToday = MOCK_TEAM.reduce((s, m) => s + (m.revenue / 30), 0);
  const totalBookingsToday = MOCK_TEAM.reduce((s, m) => s + m.bookingsToday, 0);
  const topBarber = [...MOCK_TEAM].sort((a, b) => b.revenue - a.revenue)[0];

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
      {/* Header */}
      <div className="px-5 pt-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[#6B7280] text-sm">Bom dia, {user.name.split(' ')[0]} 👋</p>
            <h1 className="text-white font-display font-black text-2xl">Dashboard</h1>
          </div>
          <img src={user.avatar} alt="" className="w-11 h-11 rounded-xl border-2 border-[#D4AF37]" />
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <StatCard icon={Icons.DollarSign} label="Faturamento hoje" value={`R$ ${Math.round(totalRevToday).toLocaleString('pt-BR')}`} change="+18%" positive />
          <StatCard icon={Icons.Calendar} label="Agendamentos hoje" value={String(totalBookingsToday)} change="+5" positive />
          <StatCard icon={Icons.Users} label="Barbeiros ativos" value={String(MOCK_TEAM.filter(m => m.available).length)} change="de 5" positive />
          <StatCard icon={Icons.Star} label="Avaliação média" value="4.8" change="+0.1" positive />
        </div>

        {/* Revenue chart */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-sm">Faturamento</h2>
            <div className="flex gap-1 bg-[#1A1A1A] rounded-lg p-0.5">
              {(['week', 'month'] as const).map(p => (
                <button key={p} onClick={() => setPeriod(p)} className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${period === p ? 'gold-bg text-[#0A0A0A]' : 'text-[#6B7280]'}`}>
                  {p === 'week' ? 'Semana' : 'Mês'}
                </button>
              ))}
            </div>
          </div>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_WEEKLY_REVENUE} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                <XAxis dataKey="day" tick={{ fill: '#4A4A4A', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#4A4A4A', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="income" stroke="#D4AF37" strokeWidth={2} fill="url(#goldGrad)" dot={false} activeDot={{ r: 4, fill: '#D4AF37' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#1A1A1A]">
            <div>
              <p className="text-[#6B7280] text-xs">Total na semana</p>
              <p className="text-[#D4AF37] font-black text-xl">R$ {MOCK_WEEKLY_REVENUE.reduce((s, d) => s + d.income, 0).toLocaleString('pt-BR')}</p>
            </div>
            <div className="text-right">
              <p className="text-[#6B7280] text-xs">Agendamentos</p>
              <p className="text-white font-black text-xl">{MOCK_WEEKLY_REVENUE.reduce((s, d) => s + d.bookings, 0)}</p>
            </div>
          </div>
        </div>

        {/* Top barber */}
        <div className="bg-gradient-to-r from-[#1A1300] to-[#2A2000] border border-[#D4AF37]/20 rounded-2xl p-4 mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Icons.Trophy className="w-4 h-4 text-[#D4AF37]" />
            <h2 className="text-[#D4AF37] font-bold text-sm uppercase tracking-wider">Destaque da semana</h2>
          </div>
          <div className="flex items-center gap-4">
            <img src={topBarber.avatar} alt={topBarber.name} className="w-14 h-14 rounded-xl object-cover border-2 border-[#D4AF37]/50" />
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg">{topBarber.name}</h3>
              <p className="text-[#9CA3AF] text-xs">{topBarber.specialty}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-[#D4AF37] font-black">R$ {topBarber.revenue.toLocaleString('pt-BR')}</span>
                <span className="text-[#6B7280] text-xs">{topBarber.bookingsMonth} cortes este mês</span>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Icons.Star className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-white font-bold">{topBarber.rating}</span>
            </div>
          </div>
        </div>

        {/* Bookings by barber */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-bold text-sm">Agendamentos hoje</h2>
            <button onClick={() => onNavigate(AppView.TEAM)} className="text-[#D4AF37] text-xs font-semibold">Ver equipe</button>
          </div>
          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_TEAM.map(m => ({ name: m.name.split(' ')[0], count: m.bookingsToday }))} margin={{ top: 0, right: 0, left: -35, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                <XAxis dataKey="name" tick={{ fill: '#4A4A4A', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#4A4A4A', fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill="#D4AF37" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent bookings */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4">
          <h2 className="text-white font-bold text-sm mb-3">Últimos agendamentos</h2>
          <div className="space-y-3">
            {[
              { client: 'João S.', service: 'Corte + Barba', barber: 'Gabriel', time: '14:00', value: 70 },
              { client: 'Carlos M.', service: 'Corte', barber: 'Marcus', time: '13:30', value: 45 },
              { client: 'Pedro A.', service: 'Pigmentação', barber: 'Felipe', time: '12:00', value: 80 },
              { client: 'Rafael B.', service: 'Barba', barber: 'Diego', time: '11:30', value: 35 },
            ].map((bk, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg gold-bg flex items-center justify-center text-[#0A0A0A] font-bold text-xs">{bk.client[0]}</div>
                  <div>
                    <p className="text-white text-xs font-semibold">{bk.client} · {bk.service}</p>
                    <p className="text-[#4A4A4A] text-[10px]">{bk.barber} · {bk.time}</p>
                  </div>
                </div>
                <span className="text-[#D4AF37] font-bold text-sm">R$ {bk.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
