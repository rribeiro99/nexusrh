
import React, { useState } from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, Tooltip } from 'recharts';
import { Icons, MOCK_OKRS, MOCK_COMPETENCIES, MOCK_FEEDBACKS } from '../constants';
import { User, UserRole, OKRLevel, OKR } from '../types';

interface PerformanceProps {
    user: User;
}

export const PerformanceManagement: React.FC<PerformanceProps> = ({ user }) => {
    // Definir aba inicial com base no papel
    const initialTab = user.role === UserRole.ADMIN ? 'overview' : 'okrs';
    const [activeTab, setActiveTab] = useState(initialTab);
    const [okrs, setOkrs] = useState<OKR[]>(MOCK_OKRS);

    // Estados para a aba Criar Pesquisas
    const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
    const [surveyForm, setSurveyForm] = useState({ title: '', dueDate: '', description: '' });
    const [showSuccess, setShowSuccess] = useState(false);

    const toggleKeyResult = (okrId: string) => {
        // Logica de expandir se fosse necessário (no momento sempre expandido visualmente)
    };

    const getProgressColor = (progress: number) => {
        if (progress >= 80) return 'bg-green-500';
        if (progress >= 50) return 'bg-yellow-500';
        return 'bg-red-500';
    };

    const handleTemplateSelect = (templateId: string) => {
        setSelectedTemplate(templateId);
        setShowSuccess(false);
        setSurveyForm({ title: '', dueDate: '', description: '' });
    };

    const handleCreateSurvey = (e: React.FormEvent) => {
        e.preventDefault();
        setShowSuccess(true);
        // Reset após alguns segundos ou redirecionar
        setTimeout(() => {
            setShowSuccess(false);
            setSelectedTemplate(null);
            // Poderia mudar a aba para 'overview' ou mostrar na lista, mas para MVP apenas reseta
        }, 2500);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col animate-fade-in">
            {/* Header com Tabs */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Gestão de Performance</h1>
                    <p className="text-gray-500 text-sm">Acompanhe objetivos, avaliações 360º e feedbacks.</p>
                </div>
                
                <div className="flex flex-wrap bg-gray-100 p-1 rounded-xl">
                    {user.role === UserRole.ADMIN && (
                        <>
                        <button 
                            onClick={() => setActiveTab('overview')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'overview' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Visão Corporativa
                        </button>
                        <button 
                            onClick={() => setActiveTab('create')}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${activeTab === 'create' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                        >
                           <Icons.FilePlus className="w-4 h-4" /> Criar Pesquisas
                        </button>
                        </>
                    )}
                    <button 
                        onClick={() => setActiveTab('okrs')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'okrs' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Meus OKRs
                    </button>
                    <button 
                        onClick={() => setActiveTab('360')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === '360' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Avaliação 360º
                    </button>
                    <button 
                        onClick={() => setActiveTab('feedback')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === 'feedback' ? 'bg-white shadow text-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                    >
                        Feedback
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto custom-scrollbar pr-2">
                
                {/* --- VISÃO GERAL (ADMIN) --- */}
                {activeTab === 'overview' && user.role === UserRole.ADMIN && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-sm font-medium text-gray-500">Média de Progresso (Corporativo)</h3>
                                <div className="mt-2 flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-gray-900">72%</span>
                                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">On Track</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                                    <div className="bg-indigo-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                                </div>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-sm font-medium text-gray-500">Avaliações Concluídas</h3>
                                <div className="mt-2 flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-gray-900">85%</span>
                                    <span className="text-xs text-gray-400">Ciclo 2024.1</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-2">12 colaboradores pendentes</p>
                            </div>
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-sm font-medium text-gray-500">Engajamento de Feedback</h3>
                                <div className="mt-2 flex items-baseline gap-2">
                                    <span className="text-3xl font-bold text-gray-900">142</span>
                                    <span className="text-xs font-bold text-green-600">+12% vs mês anterior</span>
                                </div>
                                <p className="text-xs text-gray-500 mt-2">Feedbacks enviados este mês</p>
                            </div>
                        </div>

                        {/* Company OKRs Expanded */}
                        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                <Icons.Target className="w-5 h-5 text-indigo-600" /> Objetivos Corporativos
                            </h3>
                            {okrs.filter(o => o.level === OKRLevel.COMPANY).map(okr => (
                                <div key={okr.id} className="border border-gray-200 rounded-xl p-4 mb-4">
                                    <div className="flex justify-between items-center mb-4">
                                        <h4 className="font-semibold text-gray-800 text-lg">{okr.title}</h4>
                                        <div className="flex items-center gap-4">
                                            <div className="text-right">
                                                <span className="text-2xl font-bold text-gray-900">{okr.progress}%</span>
                                                <span className={`ml-2 text-xs font-bold px-2 py-0.5 rounded ${okr.status === 'At track' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                                    {okr.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="w-full bg-gray-100 rounded-full h-3 mb-4">
                                        <div className={`${getProgressColor(okr.progress)} h-3 rounded-full transition-all duration-500`} style={{ width: `${okr.progress}%` }}></div>
                                    </div>
                                    <div className="space-y-3">
                                        {okr.keyResults.map(kr => (
                                            <div key={kr.id} className="flex items-center justify-between text-sm bg-gray-50 p-3 rounded-lg">
                                                <span className="text-gray-700 font-medium w-1/2">{kr.title}</span>
                                                <div className="flex items-center gap-4 w-1/2 justify-end">
                                                    <div className="w-32 bg-gray-200 rounded-full h-1.5">
                                                        <div className="bg-indigo-400 h-1.5 rounded-full" style={{ width: `${kr.progress}%` }}></div>
                                                    </div>
                                                    <span className="text-gray-600 font-mono w-24 text-right">
                                                        {kr.currentValue} / {kr.targetValue} <span className="text-xs text-gray-400">{kr.unit}</span>
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                
                {/* --- CRIAR PESQUISAS (ADMIN) --- */}
                {activeTab === 'create' && user.role === UserRole.ADMIN && (
                    <div className="max-w-5xl mx-auto space-y-6">
                        {!selectedTemplate ? (
                            <div className="space-y-8">
                                <div className="text-center">
                                    <h2 className="text-xl font-bold text-gray-900">O que você deseja criar hoje?</h2>
                                    <p className="text-gray-500 mt-1">Selecione um dos modelos abaixo para iniciar um novo ciclo.</p>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {/* Card 1: Avaliação 360 */}
                                    <button 
                                        onClick={() => handleTemplateSelect('360')}
                                        className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-indigo-500 hover:shadow-lg hover:bg-indigo-50/30 transition-all group text-left flex flex-col h-full"
                                    >
                                        <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                                            <Icons.Users className="w-7 h-7" />
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-700">Ciclo de Avaliação 360º</h3>
                                        <p className="text-sm text-gray-500 mt-3 leading-relaxed flex-1">
                                            Crie um ciclo completo onde colaboradores recebem feedback de gestores, pares e subordinados.
                                        </p>
                                        <span className="mt-6 text-indigo-600 font-medium text-sm flex items-center gap-2">
                                            Configurar <Icons.TrendingUp className="w-4 h-4 rotate-90" />
                                        </span>
                                    </button>

                                    {/* Card 2: Roteiro 1:1 */}
                                    <button 
                                        onClick={() => handleTemplateSelect('1:1')}
                                        className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-indigo-500 hover:shadow-lg hover:bg-indigo-50/30 transition-all group text-left flex flex-col h-full"
                                    >
                                        <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                                            <Icons.Clipboard className="w-7 h-7" />
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-700">Roteiro de 1:1</h3>
                                        <p className="text-sm text-gray-500 mt-3 leading-relaxed flex-1">
                                            Defina pautas estruturadas para conversas de desenvolvimento entre líderes e liderados.
                                        </p>
                                        <span className="mt-6 text-purple-600 font-medium text-sm flex items-center gap-2">
                                            Configurar <Icons.TrendingUp className="w-4 h-4 rotate-90" />
                                        </span>
                                    </button>

                                    {/* Card 3: Pesquisa de Clima */}
                                    <button 
                                        onClick={() => handleTemplateSelect('climate')}
                                        className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-indigo-500 hover:shadow-lg hover:bg-indigo-50/30 transition-all group text-left flex flex-col h-full"
                                    >
                                        <div className="w-14 h-14 bg-pink-100 rounded-2xl flex items-center justify-center text-pink-600 mb-6 group-hover:scale-110 transition-transform">
                                            <Icons.CalendarCheck className="w-7 h-7" />
                                        </div>
                                        <h3 className="text-lg font-bold text-gray-900 group-hover:text-pink-700">Pesquisa de Clima</h3>
                                        <p className="text-sm text-gray-500 mt-3 leading-relaxed flex-1">
                                            Lance pesquisas de pulso rápidas e anônimas para medir o engajamento da equipe.
                                        </p>
                                        <span className="mt-6 text-pink-600 font-medium text-sm flex items-center gap-2">
                                            Configurar <Icons.TrendingUp className="w-4 h-4 rotate-90" />
                                        </span>
                                    </button>
                                </div>
                            </div>
                        ) : (
                            // Formulário de Configuração
                            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden animate-fade-in">
                                <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                                    <div className="flex items-center gap-3">
                                        <button onClick={() => setSelectedTemplate(null)} className="text-gray-400 hover:text-gray-600">
                                            &larr; Voltar
                                        </button>
                                        <h2 className="text-lg font-bold text-gray-900">
                                            Configurar {selectedTemplate === '360' ? 'Ciclo 360º' : selectedTemplate === '1:1' ? 'Roteiro 1:1' : 'Pesquisa de Clima'}
                                        </h2>
                                    </div>
                                    <div className="text-sm text-gray-500">Passo 1 de 2</div>
                                </div>
                                
                                {showSuccess ? (
                                    <div className="p-12 flex flex-col items-center justify-center text-center animate-fade-in">
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                            <Icons.CheckCircle className="w-8 h-8 text-green-600" />
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900">Sucesso!</h3>
                                        <p className="text-gray-500 mt-2">A pesquisa foi criada e as notificações foram enviadas.</p>
                                    </div>
                                ) : (
                                    <form onSubmit={handleCreateSurvey} className="p-8 max-w-2xl mx-auto space-y-6">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Nome da Campanha *</label>
                                            <input 
                                                type="text" 
                                                required
                                                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                                placeholder={selectedTemplate === '360' ? 'Ex: Avaliação Anual 2024' : 'Ex: Pulso de Outubro'}
                                                value={surveyForm.title}
                                                onChange={e => setSurveyForm({...surveyForm, title: e.target.value})}
                                            />
                                        </div>
                                        
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Prazo / Data Limite *</label>
                                            <input 
                                                type="date" 
                                                required
                                                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                                value={surveyForm.dueDate}
                                                onChange={e => setSurveyForm({...surveyForm, dueDate: e.target.value})}
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Descrição / Instruções</label>
                                            <textarea 
                                                rows={4}
                                                className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                                placeholder="Descreva o objetivo desta pesquisa para os colaboradores..."
                                                value={surveyForm.description}
                                                onChange={e => setSurveyForm({...surveyForm, description: e.target.value})}
                                            ></textarea>
                                        </div>

                                        <div className="pt-4 flex items-center justify-end gap-3">
                                            <button 
                                                type="button"
                                                onClick={() => setSelectedTemplate(null)}
                                                className="px-6 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                                            >
                                                Cancelar
                                            </button>
                                            <button 
                                                type="submit"
                                                className="px-6 py-2.5 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 font-medium shadow-md transition-all transform hover:scale-105"
                                            >
                                                Lançar Pesquisa
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        )}
                    </div>
                )}

                {/* --- OKRS (INDIVIDUAL & DEPT) --- */}
                {activeTab === 'okrs' && (
                    <div className="space-y-6">
                        {/* Filtra OKRs relevantes para o usuário ou mostra todos se admin */}
                        {okrs.filter(o => 
                            o.level !== OKRLevel.COMPANY // Já mostrado no overview ou separado
                        ).map(okr => (
                            <div key={okr.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                                <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 rounded-lg ${okr.level === OKRLevel.DEPARTMENT ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                                            <Icons.Layers className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{okr.title}</h3>
                                            <p className="text-xs text-gray-500 uppercase font-semibold tracking-wide">{okr.level} &bull; {okr.owner}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-bold text-gray-900">{okr.progress}%</div>
                                        <div className={`text-xs font-bold ${okr.status === 'Behind' ? 'text-red-500' : 'text-green-500'}`}>{okr.status}</div>
                                    </div>
                                </div>
                                <div className="p-6 space-y-4">
                                    {okr.keyResults.map(kr => (
                                        <div key={kr.id}>
                                            <div className="flex justify-between mb-1">
                                                <span className="text-sm font-medium text-gray-700">{kr.title}</span>
                                                <span className="text-sm font-bold text-gray-900">{kr.currentValue} / {kr.targetValue} {kr.unit}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="flex-1 bg-gray-100 rounded-full h-2">
                                                    <div className="bg-indigo-600 h-2 rounded-full transition-all duration-500" style={{ width: `${kr.progress}%` }}></div>
                                                </div>
                                                <button className="text-xs text-indigo-600 hover:bg-indigo-50 px-2 py-1 rounded transition-colors">Atualizar</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                         <div className="flex justify-center mt-8">
                            <button className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 transition-colors">
                                <span className="text-2xl font-light">+</span> 
                                <span className="font-medium">Adicionar Novo Objetivo</span>
                            </button>
                        </div>
                    </div>
                )}

                {/* --- AVALIAÇÃO 360 --- */}
                {activeTab === '360' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                            <h3 className="text-lg font-bold text-gray-900 mb-2">Radar de Competências</h3>
                            <p className="text-sm text-gray-500 mb-6">Comparativo: Autoavaliação vs Gestor vs Pares</p>
                            
                            <div className="h-[300px] w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={MOCK_COMPETENCIES}>
                                        <PolarGrid stroke="#e5e7eb" />
                                        <PolarAngleAxis dataKey="competency" tick={{ fill: '#6b7280', fontSize: 12 }} />
                                        <PolarRadiusAxis angle={30} domain={[0, 5]} tick={false} axisLine={false} />
                                        <Radar name="Auto" dataKey="self" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
                                        <Radar name="Gestor" dataKey="manager" stroke="#82ca9d" fill="#82ca9d" fillOpacity={0.3} />
                                        <Radar name="Pares" dataKey="peers" stroke="#ffc658" fill="#ffc658" fillOpacity={0.3} />
                                        <Legend />
                                        <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Icons.TrendingUp className="w-5 h-5 text-green-500" /> Pontos Fortes
                                </h3>
                                <ul className="space-y-3">
                                    {MOCK_COMPETENCIES.filter(c => c.manager >= 4.5).map(c => (
                                        <li key={c.competency} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg border border-green-100">
                                            <div className="w-8 h-8 rounded-full bg-green-200 flex items-center justify-center text-green-700 font-bold text-sm">
                                                {c.manager}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{c.competency}</p>
                                                <p className="text-xs text-green-800">Feedback consistente em excelência.</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Icons.Activity className="w-5 h-5 text-orange-500" /> Oportunidades de Melhoria
                                </h3>
                                <ul className="space-y-3">
                                    {MOCK_COMPETENCIES.filter(c => c.manager <= 3.5).map(c => (
                                        <li key={c.competency} className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg border border-orange-100">
                                            <div className="w-8 h-8 rounded-full bg-orange-200 flex items-center justify-center text-orange-700 font-bold text-sm">
                                                {c.manager}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{c.competency}</p>
                                                <p className="text-xs text-orange-800">Gap identificado entre Auto e Gestor.</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}

                {/* --- FEEDBACK --- */}
                {activeTab === 'feedback' && (
                    <div className="max-w-3xl mx-auto space-y-6">
                        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
                            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                                <Icons.MessageSquare className="w-5 h-5" />
                            </div>
                            <input 
                                type="text" 
                                placeholder="Enviar um feedback ou reconhecimento..." 
                                className="flex-1 bg-gray-50 border-0 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
                            />
                            <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 font-medium text-sm">
                                Enviar
                            </button>
                        </div>

                        <div className="relative border-l-2 border-gray-100 ml-4 space-y-8 pl-8 py-2">
                            {MOCK_FEEDBACKS.map(feedback => (
                                <div key={feedback.id} className="relative bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                                    {/* Timeline dot */}
                                    <div className={`absolute -left-[41px] top-6 w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${feedback.type === 'Kudos' ? 'bg-green-500' : 'bg-gray-400'}`}>
                                        {feedback.type === 'Kudos' ? <Icons.Award className="w-3 h-3 text-white" /> : <Icons.MessageSquare className="w-3 h-3 text-white" />}
                                    </div>

                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                            <img src={feedback.fromAvatar} alt={feedback.fromName} className="w-8 h-8 rounded-full object-cover" />
                                            <div>
                                                <p className="text-sm font-bold text-gray-900">{feedback.fromName}</p>
                                                <p className="text-xs text-gray-500">{feedback.date}</p>
                                            </div>
                                        </div>
                                        {feedback.type === 'Kudos' && (
                                            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                                                <Icons.Award className="w-3 h-3" /> Kudos
                                            </span>
                                        )}
                                    </div>
                                    
                                    <p className="text-gray-700 text-sm leading-relaxed mb-3">
                                        "{feedback.message}"
                                    </p>

                                    {feedback.tags && (
                                        <div className="flex gap-2">
                                            {feedback.tags.map(tag => (
                                                <span key={tag} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded border border-gray-200">#{tag}</span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
