
import React, { useState } from 'react';
import { AppView } from '../../types';
import { Icons, MOCK_WEEKLY_REVENUE, MOCK_TEAM } from '../../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface Props {
  onNavigate: (v: AppView) => void;
}

const MONTHS = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'];
const MONTHLY_DATA = [
  { month: 'Jan', revenue: 28400, expenses: 8200 },
  { month: 'Fev', revenue: 31200, expenses: 7800 },
  { month: 'Mar', revenue: 29800, expenses: 9100 },
  { month: 'Abr', revenue: 35600, expenses: 8400 },
  { month: 'Mai', revenue: 22100, expenses: 6300 },
];

const CATEGORIES = [
  { name: 'Cortes', value: 52, color: '#D4AF37' },
  { name: 'Barba', value: 24, color: '#F0D060' },
  { name: 'Pigmentação', value: 14, color: '#A8892A' },
  { name: 'Outros', value: 10, color: '#2A2A2A' },
];

const EXPENSES_ITEMS = [
  { name: 'Aluguel', value: 3500, category: 'Fixo' },
  { name: 'Comissões equipe', value: 12840, category: 'Pessoal' },
  { name: 'Produtos e insumos', value: 1850, category: 'Operacional' },
  { name: 'Marketing / Anúncios', value: 600, category: 'Marketing' },
  { name: 'Manutenção', value: 320, category: 'Operacional' },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-3 py-2 text-xs">
        <p className="text-[#6B7280]">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="font-bold">
            {p.name === 'revenue' ? 'Receita' : 'Despesas'}: R$ {p.value.toLocaleString('pt-BR')}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const FinancialReport: React.FC<Props> = ({ onNavigate }) => {
  const [period, setPeriod] = useState<'week' | 'month' | 'year'>('month');

  const currentMonth = MONTHLY_DATA[MONTHLY_DATA.length - 1];
  const previousMonth = MONTHLY_DATA[MONTHLY_DATA.length - 2];
  const revChange = (((currentMonth.revenue - previousMonth.revenue) / previousMonth.revenue) * 100).toFixed(1);
  const netProfit = currentMonth.revenue - currentMonth.expenses;

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
      <div className="px-5 pt-6 pb-6">
        <h1 className="text-white font-display font-black text-2xl mb-6">Financeiro</h1>

        {/* Period picker */}
        <div className="flex gap-1 bg-[#111111] rounded-xl p-1 mb-6">
          {(['week', 'month', 'year'] as const).map(p => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${period === p ? 'gold-bg text-[#0A0A0A]' : 'text-[#6B7280]'}`}
            >
              {p === 'week' ? 'Semana' : p === 'month' ? 'Mês' : 'Ano'}
            </button>
          ))}
        </div>

        {/* Key metrics */}
        <div className="space-y-3 mb-6">
          <div className="bg-gradient-to-br from-[#1A1300] to-[#2A2000] border border-[#D4AF37]/20 rounded-2xl p-5">
            <p className="text-[#9CA3AF] text-xs font-semibold uppercase tracking-wider">Receita bruta (Maio)</p>
            <p className="text-white font-display font-black text-4xl mt-1">
              R$ {currentMonth.revenue.toLocaleString('pt-BR')}
            </p>
            <p className={`text-sm font-semibold mt-1 ${parseFloat(revChange) > 0 ? 'text-[#22C55E]' : 'text-[#C41E3A]'}`}>
              {parseFloat(revChange) > 0 ? '▲' : '▼'} {Math.abs(parseFloat(revChange))}% vs mês anterior
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4">
              <p className="text-[#6B7280] text-xs">Despesas</p>
              <p className="text-white font-black text-2xl mt-0.5">R$ {currentMonth.expenses.toLocaleString('pt-BR')}</p>
              <p className="text-[#C41E3A] text-xs font-semibold mt-1">▼ 8% vs anterior</p>
            </div>
            <div className="bg-[#111111] border border-[#22C55E]/20 rounded-2xl p-4">
              <p className="text-[#6B7280] text-xs">Lucro líquido</p>
              <p className="text-[#22C55E] font-black text-2xl mt-0.5">R$ {netProfit.toLocaleString('pt-BR')}</p>
              <p className="text-[#22C55E] text-xs font-semibold mt-1">Margem {((netProfit / currentMonth.revenue) * 100).toFixed(0)}%</p>
            </div>
          </div>
        </div>

        {/* Revenue vs expenses chart */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 mb-5">
          <h2 className="text-white font-bold text-sm mb-4">Receita × Despesas (5 meses)</h2>
          <div className="h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MONTHLY_DATA} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                <XAxis dataKey="month" tick={{ fill: '#4A4A4A', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#4A4A4A', fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" fill="#D4AF37" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expenses" fill="#2A2A2A" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex gap-4 mt-2">
            <span className="flex items-center gap-1.5 text-xs text-[#6B7280]"><span className="w-3 h-3 rounded-sm bg-[#D4AF37]" />Receita</span>
            <span className="flex items-center gap-1.5 text-xs text-[#6B7280]"><span className="w-3 h-3 rounded-sm bg-[#2A2A2A] border border-[#3A3A3A]" />Despesas</span>
          </div>
        </div>

        {/* Service breakdown */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 mb-5">
          <h2 className="text-white font-bold text-sm mb-4">Receita por serviço</h2>
          <div className="flex items-center gap-6">
            <div className="w-28 h-28 flex-shrink-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={CATEGORIES} cx="50%" cy="50%" innerRadius={28} outerRadius={50} dataKey="value" strokeWidth={0}>
                    {CATEGORIES.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-2">
              {CATEGORIES.map(cat => (
                <div key={cat.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                    <span className="text-[#9CA3AF] text-xs">{cat.name}</span>
                  </div>
                  <span className="text-white text-xs font-bold">{cat.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Expenses breakdown */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4 mb-5">
          <h2 className="text-white font-bold text-sm mb-4">Despesas detalhadas</h2>
          <div className="space-y-3">
            {EXPENSES_ITEMS.map(exp => (
              <div key={exp.name}>
                <div className="flex justify-between items-center mb-1">
                  <div>
                    <span className="text-white text-sm font-medium">{exp.name}</span>
                    <span className="text-[#4A4A4A] text-[10px] ml-2">{exp.category}</span>
                  </div>
                  <span className="text-[#9CA3AF] text-sm font-bold">R$ {exp.value.toLocaleString('pt-BR')}</span>
                </div>
                <div className="w-full h-1 bg-[#1A1A1A] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#D4AF37]"
                    style={{ width: `${(exp.value / EXPENSES_ITEMS.reduce((s, e) => s + e.value, 0)) * 100}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="flex justify-between items-center pt-2 border-t border-[#1A1A1A]">
              <span className="text-white font-bold text-sm">Total despesas</span>
              <span className="text-[#C41E3A] font-black">R$ {EXPENSES_ITEMS.reduce((s, e) => s + e.value, 0).toLocaleString('pt-BR')}</span>
            </div>
          </div>
        </div>

        {/* Barber commissions */}
        <div className="bg-[#111111] border border-[#1A1A1A] rounded-2xl p-4">
          <h2 className="text-white font-bold text-sm mb-4">Repasses da equipe</h2>
          <div className="space-y-3">
            {MOCK_TEAM.map(member => {
              const commission = Math.round(member.revenue * member.commission / 100);
              return (
                <div key={member.id} className="flex items-center gap-3">
                  <img src={member.avatar} alt={member.name} className="w-9 h-9 rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-semibold truncate">{member.name}</p>
                    <p className="text-[#4A4A4A] text-xs">{member.commission}% · {member.bookingsMonth} cortes</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-[#D4AF37] font-black">R$ {commission.toLocaleString('pt-BR')}</p>
                    <p className="text-[#4A4A4A] text-[10px]">de R$ {member.revenue.toLocaleString('pt-BR')}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
