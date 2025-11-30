
import React, { useState } from 'react';
import { LeaveRequest, LeaveType, LeaveStatus, UserRole } from '../types';
import { MOCK_LEAVE_REQUESTS, Icons } from '../constants';

interface LeaveManagementProps {
    userRole: UserRole;
}

export const LeaveManagement: React.FC<LeaveManagementProps> = ({ userRole }) => {
    // Em uma aplicação real, "current" seria substituído pelo ID do usuário logado vindo do contexto
    // Para este MVP, se for EMPLOYEE, filtramos por 'current' ou 'Você'.
    // Se for ADMIN, mostramos tudo.
    
    const initialRequests = userRole === UserRole.EMPLOYEE 
        ? MOCK_LEAVE_REQUESTS.filter(req => req.employeeId === 'current' || req.employeeName === 'Você')
        : MOCK_LEAVE_REQUESTS;

    const [requests, setRequests] = useState<LeaveRequest[]>(initialRequests);
    const [showForm, setShowForm] = useState(false);
    const [newRequest, setNewRequest] = useState({
        type: LeaveType.VACATION,
        startDate: '',
        endDate: '',
        reason: ''
    });

    const handleRequestSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const request: LeaveRequest = {
            id: Date.now().toString(),
            employeeId: 'current',
            employeeName: 'Você',
            type: newRequest.type,
            startDate: newRequest.startDate,
            endDate: newRequest.endDate,
            reason: newRequest.reason,
            status: LeaveStatus.PENDING,
            requestedAt: new Date().toISOString().split('T')[0]
        };
        setRequests([request, ...requests]);
        setShowForm(false);
        setNewRequest({ type: LeaveType.VACATION, startDate: '', endDate: '', reason: '' });
    };

    const handleStatusChange = (id: string, newStatus: LeaveStatus) => {
        setRequests(requests.map(r => r.id === id ? { ...r, status: newStatus } : r));
    };

    const getStatusColor = (status: LeaveStatus) => {
        switch (status) {
            case LeaveStatus.APPROVED: return 'bg-green-100 text-green-800';
            case LeaveStatus.REJECTED: return 'bg-red-100 text-red-800';
            default: return 'bg-yellow-100 text-yellow-800';
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold text-gray-900">
                    {userRole === UserRole.ADMIN ? 'Gestão de Férias e Licenças' : 'Minhas Solicitações'}
                </h1>
                
                {/* Funcionários podem solicitar. Admins só aprovam (neste MVP). */}
                {userRole === UserRole.EMPLOYEE && (
                    <button 
                        onClick={() => setShowForm(!showForm)}
                        className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center gap-2"
                    >
                    {showForm ? <Icons.X className="w-4 h-4"/> : <Icons.Calendar className="w-4 h-4"/>}
                    {showForm ? 'Cancelar' : 'Nova Solicitação'}
                    </button>
                )}
            </div>

            {/* Request Form (Visible only to Employees in this Logic) */}
            {showForm && userRole === UserRole.EMPLOYEE && (
                <div className="bg-white p-6 rounded-xl shadow-md border border-indigo-100 mb-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Formulário de Solicitação</h3>
                    <form onSubmit={handleRequestSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Tipo de Licença</label>
                            <select 
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                value={newRequest.type}
                                onChange={e => setNewRequest({...newRequest, type: e.target.value as LeaveType})}
                            >
                                {Object.values(LeaveType).map(type => (
                                    <option key={type} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>
                        <div className="md:col-span-2 grid grid-cols-2 gap-4">
                             <div>
                                <label className="block text-sm font-medium text-gray-700">Início</label>
                                <input 
                                    type="date" 
                                    required
                                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    value={newRequest.startDate}
                                    onChange={e => setNewRequest({...newRequest, startDate: e.target.value})}
                                />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-gray-700">Fim</label>
                                <input 
                                    type="date" 
                                    required
                                    className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                    value={newRequest.endDate}
                                    onChange={e => setNewRequest({...newRequest, endDate: e.target.value})}
                                />
                            </div>
                        </div>
                        <div className="md:col-span-2">
                             <label className="block text-sm font-medium text-gray-700">Motivo / Observações</label>
                             <textarea 
                                className="mt-1 block w-full border border-gray-300 rounded-md p-2"
                                rows={3}
                                value={newRequest.reason}
                                onChange={e => setNewRequest({...newRequest, reason: e.target.value})}
                             ></textarea>
                        </div>
                        <div className="md:col-span-2 flex justify-end">
                            <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
                                Enviar Solicitação
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Requests List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    {requests.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            Nenhuma solicitação encontrada.
                        </div>
                    ) : (
                        <table className="w-full text-left text-sm">
                            <thead className="bg-gray-50 border-b border-gray-200">
                                <tr>
                                    {userRole === UserRole.ADMIN && <th className="px-6 py-4 font-semibold text-gray-600">Colaborador</th>}
                                    <th className="px-6 py-4 font-semibold text-gray-600">Tipo</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600">Período</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
                                    <th className="px-6 py-4 font-semibold text-gray-600">Solicitado em</th>
                                    {userRole === UserRole.ADMIN && <th className="px-6 py-4 font-semibold text-gray-600 text-right">Ações</th>}
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {requests.map((request) => (
                                    <tr key={request.id} className="hover:bg-gray-50">
                                        {userRole === UserRole.ADMIN && <td className="px-6 py-4 font-medium text-gray-900">{request.employeeName}</td>}
                                        <td className="px-6 py-4 text-gray-600">{request.type}</td>
                                        <td className="px-6 py-4 text-gray-600">
                                            {new Date(request.startDate).toLocaleDateString('pt-BR')} até {new Date(request.endDate).toLocaleDateString('pt-BR')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${getStatusColor(request.status)}`}>
                                                {request.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">{new Date(request.requestedAt).toLocaleDateString('pt-BR')}</td>
                                        {userRole === UserRole.ADMIN && (
                                            <td className="px-6 py-4 text-right">
                                                {request.status === LeaveStatus.PENDING && (
                                                    <div className="flex justify-end gap-2">
                                                        <button 
                                                            onClick={() => handleStatusChange(request.id, LeaveStatus.APPROVED)}
                                                            className="text-green-600 hover:bg-green-50 p-1 rounded" title="Aprovar"
                                                        >
                                                            <Icons.CheckCircle className="w-5 h-5" />
                                                        </button>
                                                        <button 
                                                            onClick={() => handleStatusChange(request.id, LeaveStatus.REJECTED)}
                                                            className="text-red-600 hover:bg-red-50 p-1 rounded" title="Rejeitar"
                                                        >
                                                            <Icons.X className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};
