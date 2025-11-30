
import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { MOCK_METRICS, Icons, MOCK_ACTIVITY_LOGS } from '../constants';
import { GeminiService } from '../services/geminiService';
import { User, UserRole } from '../types';

const CHART_DATA = [
  { name: 'Jan', attrition: 4, hires: 2 },
  { name: 'Fev', attrition: 3, hires: 5 },
  { name: 'Mar', attrition: 2, hires: 6 },
  { name: 'Abr', attrition: 5, hires: 4 },
  { name: 'Mai', attrition: 1, hires: 8 },
  { name: 'Jun', attrition: 2, hires: 7 },
];

const PIE_DATA = [
  { name: 'Engenharia', value: 45 },
  { name: 'Produto', value: 25 },
  { name: 'Vendas', value: 20 },
  { name: 'RH', value: 10 },
];

const COLORS = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b'];

interface DashboardProps {
  user: User;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [aiInsights, setAiInsights] = useState<string>('');
  const [loadingInsights, setLoadingInsights] = useState(false);

  const handleGenerateInsights = async () => {
    setLoadingInsights(true);
    const insights = await GeminiService.getDashboardInsights(MOCK_METRICS);
    setAiInsights(insights);
    setLoadingInsights(false);
  };

  // --- DASHBOARD DO FUNCIONÁRIO ---
  if (user.role === UserRole.EMPLOYEE) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center">
          <div>
              <h1 className="text-2xl font-bold text-gray-900">Olá, {user.name.split(' ')[0]}! 👋</h1>
              <p className="text-gray-500 text-sm">Bem-vindo ao seu portal do colaborador.</p>
          </div>
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-900">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
             <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <Icons.Calendar className="w-6 h-6" />
             </div>
             <div>
               <p className="text-sm text-gray-500 font-medium">Saldo de Férias</p>
               <h3 className="text-2xl font-bold text-gray-900">18 dias</h3>
               <p className="text-xs text-green-600">Vencimento: Nov/2024</p>
             </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
             <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600">
                <Icons.Sparkles className="w-6 h-6" />
             </div>
             <div>
               <p className="text-sm text-gray-500 font-medium">Próximo Feriado</p>
               <h3 className="text-xl font-bold text-gray-900">Dia do Trabalho</h3>
               <p className="text-xs text-gray-500">1 de Maio (Quarta-feira)</p>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Announcements */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Mural de Avisos</h3>
            <div className="space-y-4">
               <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-100">
                  <div className="flex items-start gap-3">
                     <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded">RH</span>
                     <div>
                        <h4 className="font-bold text-gray-900 text-sm">Avaliação de Desempenho 2024.1</h4>
                        <p className="text-sm text-gray-600 mt-1">O ciclo de avaliações começa na próxima segunda-feira. Não esqueça de preencher sua autoavaliação até o dia 15.</p>
                     </div>
                  </div>
               </div>
               <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                  <div className="flex items-start gap-3">
                     <span className="bg-orange-500 text-white text-xs font-bold px-2 py-1 rounded">Eventos</span>
                     <div>
                        <h4 className="font-bold text-gray-900 text-sm">Happy Hour Mensal</h4>
                        <p className="text-sm text-gray-600 mt-1">Nesta sexta-feira às 18h no terraço. Confirme sua presença no link do convite.</p>
                     </div>
                  </div>
               </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
             <h3 className="text-lg font-semibold text-gray-900 mb-4">Acesso Rápido</h3>
             <div className="grid grid-cols-1 gap-3">
                <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 border border-gray-200 transition-colors text-left group">
                   <div className="bg-blue-100 text-blue-600 p-2 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition-colors">
                     <Icons.FileText className="w-4 h-4" />
                   </div>
                   <span className="text-sm font-medium text-gray-700">Baixar Último Holerite</span>
                </button>
                <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 border border-gray-200 transition-colors text-left group">
                   <div className="bg-green-100 text-green-600 p-2 rounded-lg group-hover:bg-green-600 group-hover:text-white transition-colors">
                     <Icons.Calendar className="w-4 h-4" />
                   </div>
                   <span className="text-sm font-medium text-gray-700">Solicitar Férias</span>
                </button>
                <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 border border-gray-200 transition-colors text-left group">
                   <div className="bg-purple-100 text-purple-600 p-2 rounded-lg group-hover:bg-purple-600 group-hover:text-white transition-colors">
                     <Icons.Users className="w-4 h-4" />
                   </div>
                   <span className="text-sm font-medium text-gray-700">Atualizar Dados Cadastrais</span>
                </button>
             </div>
          </div>
        </div>
      </div>
    );
  }

  // --- DASHBOARD DO ADMIN (RH) ---
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard de RH</h1>
            <p className="text-gray-500 text-sm">Visão estratégica e indicadores de performance.</p>
        </div>
        <button className="bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm hover:bg-gray-50">
            Exportar Relatório
        </button>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {MOCK_METRICS.map((metric, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <h3 className="text-sm font-medium text-gray-500">{metric.label}</h3>
            <div className="mt-2 flex items-baseline">
              <span className="text-2xl font-bold text-gray-900">{metric.value}</span>
              <span className={`ml-2 text-xs font-medium px-2 py-0.5 rounded-full ${
                metric.trend === 'up' && metric.change > 0 ? 'bg-green-100 text-green-800' : 
                metric.trend === 'down' && metric.change < 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}>
                {metric.change > 0 ? '+' : ''}{metric.change}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content: Charts & AI */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Attrition vs Hires Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Fluxo de Talentos (Contratações vs Saídas)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={CHART_DATA}>
                <defs>
                  <linearGradient id="colorHires" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAtt" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <CartesianGrid vertical={false} stroke="#e2e8f0" strokeDasharray="3 3" />
                <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="hires" stroke="#4f46e5" fillOpacity={1} fill="url(#colorHires)" strokeWidth={2} name="Contratações" />
                <Area type="monotone" dataKey="attrition" stroke="#ef4444" fillOpacity={1} fill="url(#colorAtt)" strokeWidth={2} name="Saídas" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Card */}
        <div className="bg-gradient-to-br from-indigo-900 to-purple-900 p-6 rounded-xl shadow-lg text-white flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <Icons.Sparkles className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-semibold">Analista IA</h3>
          </div>
          
          <div className="flex-1 overflow-y-auto mb-4 custom-scrollbar">
            {loadingInsights ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-2 bg-white/20 rounded w-3/4"></div>
                <div className="h-2 bg-white/20 rounded w-1/2"></div>
                <div className="h-2 bg-white/20 rounded w-5/6"></div>
              </div>
            ) : aiInsights ? (
              <div className="prose prose-invert prose-sm">
                <p className="whitespace-pre-line text-indigo-100 leading-relaxed text-sm">
                  {aiInsights}
                </p>
              </div>
            ) : (
              <p className="text-indigo-200 text-sm">
                Clique em gerar para analisar seus KPIs atuais e receber recomendações estratégicas.
              </p>
            )}
          </div>

          <button 
            onClick={handleGenerateInsights}
            disabled={loadingInsights}
            className="w-full py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            {loadingInsights ? 'Analisando...' : 'Gerar Insights'}
          </button>
        </div>
      </div>

        {/* Department Distribution & Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Distribuição por Departamento</h3>
            <div className="h-64 flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                    data={PIE_DATA}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                    >
                    {PIE_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="flex justify-center gap-4 mt-2">
                {PIE_DATA.map((entry, index) => (
                    <div key={index} className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[index % COLORS.length]}}></div>
                        <span className="text-xs text-gray-600">{entry.name}</span>
                    </div>
                ))}
            </div>
          </div>

          {/* Activity Logs (Updated Profile Information Feed) */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div className="flex justify-between items-center mb-4">
                 <h3 className="text-lg font-semibold text-gray-900">Atualizações da Equipe</h3>
                 <span className="bg-indigo-100 text-indigo-600 text-xs font-bold px-2 py-1 rounded-full">Recente</span>
             </div>
             <div className="space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar pr-2">
                 {MOCK_ACTIVITY_LOGS.map((log) => (
                     <div key={log.id} className="flex gap-4 p-3 hover:bg-gray-50 rounded-lg transition-colors border border-transparent hover:border-gray-100">
                         <div className="relative flex-shrink-0">
                            <img src={log.avatar} alt={log.employeeName} className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white flex items-center justify-center ${
                                log.type === 'upload' ? 'bg-blue-500' : log.type === 'alert' ? 'bg-yellow-500' : 'bg-green-500'
                            }`}>
                                {log.type === 'upload' ? <Icons.FileText className="w-2 h-2 text-white" /> : 
                                 log.type === 'alert' ? <Icons.Bell className="w-2 h-2 text-white" /> : 
                                 <Icons.Activity className="w-2 h-2 text-white" />}
                            </div>
                         </div>
                         <div className="flex-1 min-w-0">
                             <p className="text-sm font-medium text-gray-900 truncate">
                                 {log.employeeName} <span className="text-gray-500 font-normal"> - {log.action}</span>
                             </p>
                             <p className="text-xs text-gray-500 mt-0.5 truncate">{log.details}</p>
                         </div>
                         <div className="text-xs text-gray-400 whitespace-nowrap">
                             {log.timestamp}
                         </div>
                     </div>
                 ))}
             </div>
          </div>
      </div>
    </div>
  );
};
