
import React, { useState } from 'react';
import { MOCK_EMPLOYEES, Icons } from '../constants';
import { Employee, EmployeeStatus } from '../types';

export const EmployeeList: React.FC = () => {
    // Transformamos a constante em estado para permitir adições e edições
    const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES);
    const [filter, setFilter] = useState('');
    const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
    const [activeTab, setActiveTab] = useState<'details' | 'documents' | 'history' | 'access'>('details');

    // Estado para o Modal de Adição
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newEmployee, setNewEmployee] = useState<Partial<Employee>>({
        name: '',
        email: '',
        role: '',
        department: '',
        phone: '',
        location: '',
        cpf: '',
        birthDate: '',
        joinDate: new Date().toISOString().split('T')[0],
        managerId: ''
    });

    // Estados locais para o formulário de senha dentro do modal de detalhes
    const [accessPassword, setAccessPassword] = useState('');
    const [accessConfirmPassword, setAccessConfirmPassword] = useState('');
    const [accessSuccessMessage, setAccessSuccessMessage] = useState('');

    const filteredEmployees = employees.filter(emp => 
        emp.name.toLowerCase().includes(filter.toLowerCase()) || 
        emp.role.toLowerCase().includes(filter.toLowerCase()) ||
        emp.department.toLowerCase().includes(filter.toLowerCase())
    );

    const getStatusColor = (status: EmployeeStatus) => {
        switch(status) {
            case EmployeeStatus.ACTIVE: return 'bg-green-100 text-green-700';
            case EmployeeStatus.ON_LEAVE: return 'bg-yellow-100 text-yellow-700';
            case EmployeeStatus.TERMINATED: return 'bg-red-100 text-red-700';
            case EmployeeStatus.VACATION: return 'bg-blue-100 text-blue-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const handleEmployeeClick = (employee: Employee) => {
        setSelectedEmployee(employee);
        setActiveTab('details');
        setAccessPassword('');
        setAccessConfirmPassword('');
        setAccessSuccessMessage('');
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewEmployee(prev => ({ ...prev, [name]: value }));
    };

    const handleSaveNewEmployee = (e: React.FormEvent) => {
        e.preventDefault();
        
        const employeeToAdd: Employee = {
            id: `E${Date.now()}`, // ID simples para demo
            name: newEmployee.name || 'Sem Nome',
            email: newEmployee.email || 'sem-email@nexus.hr',
            role: newEmployee.role || 'Cargo não definido',
            department: newEmployee.department || 'Geral',
            status: EmployeeStatus.ACTIVE,
            // Gera um avatar com as iniciais
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(newEmployee.name || 'User')}&background=random`,
            joinDate: newEmployee.joinDate || new Date().toISOString(),
            performanceRating: 0, // Inicia zerado
            phone: newEmployee.phone,
            location: newEmployee.location,
            cpf: newEmployee.cpf,
            birthDate: newEmployee.birthDate,
            managerId: newEmployee.managerId,
            documents: [],
            history: [
                {
                    id: `h${Date.now()}`,
                    event: 'Contratação',
                    date: new Date().toISOString(),
                    description: 'Admissão no sistema.'
                }
            ],
            loginEnabled: false
        };

        setEmployees([employeeToAdd, ...employees]);
        setIsAddModalOpen(false);
        // Reset form
        setNewEmployee({
            name: '', email: '', role: '', department: '', phone: '', location: '', cpf: '', birthDate: '', joinDate: new Date().toISOString().split('T')[0], managerId: ''
        });
    };

    const handleToggleAccess = () => {
        if (!selectedEmployee) return;

        // Se estiver desabilitando
        if (selectedEmployee.loginEnabled) {
            const updated = { ...selectedEmployee, loginEnabled: false };
            setEmployees(employees.map(e => e.id === updated.id ? updated : e));
            setSelectedEmployee(updated);
            setAccessSuccessMessage('Acesso revogado com sucesso.');
        } 
        // Se estiver habilitando, precisamos validar a senha se fornecida, ou apenas habilitar
        else {
            if (accessPassword && accessPassword !== accessConfirmPassword) {
                alert("As senhas não conferem.");
                return;
            }
            const updated = { ...selectedEmployee, loginEnabled: true };
            setEmployees(employees.map(e => e.id === updated.id ? updated : e));
            setSelectedEmployee(updated);
            setAccessSuccessMessage('Acesso habilitado com sucesso.');
            setAccessPassword('');
            setAccessConfirmPassword('');
        }
    };

    const handleChangePassword = () => {
        if (accessPassword !== accessConfirmPassword) {
            alert("As senhas não conferem.");
            return;
        }
        if (!accessPassword) {
            alert("Digite uma senha.");
            return;
        }
        setAccessSuccessMessage('Senha alterada com sucesso.');
        setAccessPassword('');
        setAccessConfirmPassword('');
        // Em um app real, chamaria a API aqui
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Colaboradores</h1>
                <div className="flex gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                         <input 
                            type="text" 
                            placeholder="Pesquisar..." 
                            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                         />
                         <svg className="w-4 h-4 text-gray-400 absolute left-3 top-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <button 
                        onClick={() => setIsAddModalOpen(true)}
                        className="bg-primary text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-indigo-700 whitespace-nowrap"
                    >
                        <Icons.Users className="w-4 h-4" /> Novo Colaborador
                    </button>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-600">Nome</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Cargo</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Departamento</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Desempenho</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {filteredEmployees.map((employee) => (
                                <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3 group cursor-pointer" onClick={() => handleEmployeeClick(employee)}>
                                            <div className="relative">
                                                <img src={employee.avatar} alt="" className="w-10 h-10 rounded-full object-cover border border-gray-200" />
                                                {employee.loginEnabled && (
                                                    <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5 border border-gray-200" title="Acesso ao App Habilitado">
                                                        <Icons.Key className="w-3 h-3 text-indigo-600" />
                                                    </div>
                                                )}
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900 group-hover:text-indigo-600 group-hover:underline transition-all">{employee.name}</div>
                                                <div className="text-xs text-gray-500">{employee.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{employee.role}</td>
                                    <td className="px-6 py-4 text-gray-600">{employee.department}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                                            {employee.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium text-gray-900">{employee.performanceRating}</span>
                                            <div className="w-20 bg-gray-200 rounded-full h-1.5 overflow-hidden">
                                                <div className="bg-yellow-400 h-full rounded-full" style={{width: `${(employee.performanceRating / 5) * 100}%`}}></div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="text-gray-400 hover:text-indigo-600 transition-colors" onClick={() => handleEmployeeClick(employee)}>Editar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ADD EMPLOYEE MODAL */}
            {isAddModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
                        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50 rounded-t-2xl">
                            <h2 className="text-xl font-bold text-gray-900">Cadastrar Novo Colaborador</h2>
                            <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-200">
                                <Icons.X className="w-6 h-6" />
                            </button>
                        </div>
                        
                        <form onSubmit={handleSaveNewEmployee} className="p-6 space-y-6">
                            {/* Seção 1: Informações Corporativas */}
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b pb-1">Informações Corporativas</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo *</label>
                                        <input 
                                            type="text" name="name" required
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newEmployee.name} onChange={handleInputChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Email Corporativo *</label>
                                        <input 
                                            type="email" name="email" required
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newEmployee.email} onChange={handleInputChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Data de Admissão *</label>
                                        <input 
                                            type="date" name="joinDate" required
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newEmployee.joinDate} onChange={handleInputChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Cargo *</label>
                                        <input 
                                            type="text" name="role" required
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            placeholder="Ex: Desenvolvedor Jr"
                                            value={newEmployee.role} onChange={handleInputChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Departamento *</label>
                                        <input 
                                            type="text" name="department" required
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            placeholder="Ex: Engenharia"
                                            value={newEmployee.department} onChange={handleInputChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Gestor Direto</label>
                                        <select 
                                            name="managerId"
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newEmployee.managerId}
                                            onChange={handleInputChange}
                                        >
                                            <option value="">Selecione um gestor...</option>
                                            {employees.map(emp => (
                                                <option key={emp.id} value={emp.id}>{emp.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Seção 2: Dados Pessoais e Contato */}
                            <div>
                                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4 border-b pb-1">Dados Pessoais</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">CPF</label>
                                        <input 
                                            type="text" name="cpf"
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            placeholder="000.000.000-00"
                                            value={newEmployee.cpf} onChange={handleInputChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Data de Nascimento</label>
                                        <input 
                                            type="date" name="birthDate"
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            value={newEmployee.birthDate} onChange={handleInputChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Telefone / Celular</label>
                                        <input 
                                            type="text" name="phone"
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            placeholder="(00) 00000-0000"
                                            value={newEmployee.phone} onChange={handleInputChange}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Cidade / Estado</label>
                                        <input 
                                            type="text" name="location"
                                            className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                            placeholder="São Paulo, SP"
                                            value={newEmployee.location} onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                                <button 
                                    type="button"
                                    onClick={() => setIsAddModalOpen(false)}
                                    className="px-6 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                                >
                                    Cancelar
                                </button>
                                <button 
                                    type="submit"
                                    className="px-6 py-2.5 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 font-medium shadow-md transition-all transform hover:scale-105"
                                >
                                    Salvar Colaborador
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Employee Details Modal */}
            {selectedEmployee && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedEmployee(null)}>
                    <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
                        
                        {/* Header */}
                        <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100 flex justify-between items-start">
                             <div className="flex items-center gap-4">
                                 <img src={selectedEmployee.avatar} className="w-16 h-16 rounded-full border-2 border-white shadow-md object-cover" alt={selectedEmployee.name} />
                                 <div>
                                     <h2 className="text-xl font-bold text-gray-900">{selectedEmployee.name}</h2>
                                     <div className="flex flex-wrap gap-2 text-sm text-gray-500 mt-1">
                                         <span>{selectedEmployee.role}</span>
                                         <span>&bull;</span>
                                         <span>{selectedEmployee.department}</span>
                                     </div>
                                     <div className={`mt-2 inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedEmployee.status)}`}>
                                         {selectedEmployee.status}
                                     </div>
                                 </div>
                             </div>
                             <button onClick={() => setSelectedEmployee(null)} className="text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors">
                                 <Icons.X className="w-5 h-5" />
                             </button>
                        </div>

                        {/* Tabs */}
                        <div className="flex border-b border-gray-100 px-6 overflow-x-auto">
                            <button 
                                onClick={() => setActiveTab('details')}
                                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'details' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                            >
                                Dados Pessoais
                            </button>
                            <button 
                                onClick={() => setActiveTab('documents')}
                                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'documents' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                            >
                                Documentos
                            </button>
                            <button 
                                onClick={() => setActiveTab('history')}
                                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'history' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                            >
                                Histórico
                            </button>
                             <button 
                                onClick={() => setActiveTab('access')}
                                className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'access' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                            >
                                <Icons.Lock className="w-4 h-4" />
                                Login & Acesso
                            </button>
                        </div>

                        {/* Content */}
                        <div className="p-6 overflow-y-auto custom-scrollbar">
                            {activeTab === 'details' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 animate-fade-in">
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Contato</h4>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                                <Icons.Users className="w-5 h-5 text-gray-400" />
                                                <div>
                                                    <p className="text-xs text-gray-500">Email Corporativo</p>
                                                    <p className="text-sm font-medium text-gray-900">{selectedEmployee.email}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                                <Icons.Phone className="w-5 h-5 text-gray-400" />
                                                <div>
                                                    <p className="text-xs text-gray-500">Telefone</p>
                                                    <p className="text-sm font-medium text-gray-900">{selectedEmployee.phone || 'N/A'}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                                <Icons.MapPin className="w-5 h-5 text-gray-400" />
                                                <div>
                                                    <p className="text-xs text-gray-500">Localização</p>
                                                    <p className="text-sm font-medium text-gray-900">{selectedEmployee.location || 'N/A'}</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Informações Gerais</h4>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-xs text-gray-500">Data de Admissão</p>
                                                <p className="text-sm font-medium text-gray-900">{new Date(selectedEmployee.joinDate).toLocaleDateString('pt-BR')}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500">CPF</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedEmployee.cpf || '---'}</p>
                                            </div>
                                            <div>
                                                <p className="text-xs text-gray-500">Data de Nascimento</p>
                                                <p className="text-sm font-medium text-gray-900">{selectedEmployee.birthDate ? new Date(selectedEmployee.birthDate).toLocaleDateString('pt-BR') : '---'}</p>
                                            </div>
                                            <div className="pt-2 border-t border-gray-100 mt-2">
                                                <p className="text-xs text-gray-500 mb-1">Gestor Direto</p>
                                                <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
                                                    {selectedEmployee.managerId ? (
                                                        <>
                                                            <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-xs text-indigo-700 font-bold">
                                                                {employees.find(e => e.id === selectedEmployee.managerId)?.name.charAt(0)}
                                                            </div>
                                                            {employees.find(e => e.id === selectedEmployee.managerId)?.name || 'Gestor não encontrado'}
                                                        </>
                                                    ) : (
                                                        <span className="text-gray-400 italic">Nenhum gestor atribuído</span>
                                                    )}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'documents' && (
                                <div className="space-y-3 animate-fade-in">
                                    {(selectedEmployee.documents && selectedEmployee.documents.length > 0) ? (
                                        selectedEmployee.documents.map(doc => (
                                            <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className="bg-red-50 text-red-500 p-2 rounded-lg">
                                                        <Icons.FileText className="w-5 h-5" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900">{doc.name}</p>
                                                        <p className="text-xs text-gray-500">{doc.type} &bull; {new Date(doc.date).toLocaleDateString('pt-BR')}</p>
                                                    </div>
                                                </div>
                                                <button className="text-gray-400 hover:text-indigo-600 p-2">
                                                    <Icons.Download className="w-5 h-5" />
                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-center py-8 text-gray-400">
                                            <Icons.FileText className="w-12 h-12 mx-auto mb-2 opacity-20" />
                                            Nenhum documento digitalizado encontrado.
                                        </div>
                                    )}
                                    <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-indigo-500 hover:text-indigo-600 transition-colors text-sm font-medium mt-4">
                                        + Upload de Documento
                                    </button>
                                </div>
                            )}

                            {activeTab === 'history' && (
                                <div className="space-y-6 animate-fade-in relative pl-2">
                                    {(selectedEmployee.history && selectedEmployee.history.length > 0) ? (
                                        <>
                                            <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-200"></div>
                                            {selectedEmployee.history.map(event => (
                                                <div key={event.id} className="relative flex items-start gap-4">
                                                    <div className="w-4 h-4 rounded-full bg-indigo-500 border-4 border-white shadow-sm z-10 mt-1"></div>
                                                    <div className="flex-1 bg-gray-50 p-3 rounded-lg border border-gray-100">
                                                        <div className="flex justify-between items-start">
                                                            <h5 className="text-sm font-bold text-gray-900">{event.event}</h5>
                                                            <span className="text-xs text-gray-500">{new Date(event.date).toLocaleDateString('pt-BR')}</span>
                                                        </div>
                                                        <p className="text-sm text-gray-600 mt-1">{event.description}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </>
                                    ) : (
                                        <div className="text-center py-8 text-gray-400">
                                            Nenhum histórico registrado.
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'access' && (
                                <div className="animate-fade-in space-y-6">
                                    <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg flex items-start gap-3">
                                        <Icons.Key className="w-5 h-5 text-blue-600 mt-0.5" />
                                        <div>
                                            <h4 className="text-sm font-bold text-blue-900">Gerenciamento de Acesso</h4>
                                            <p className="text-xs text-blue-700 mt-1">
                                                Controle aqui se este colaborador pode fazer login no aplicativo Nexus RH.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50">
                                        <div>
                                            <p className="font-medium text-gray-900">Acesso ao Aplicativo</p>
                                            <p className="text-xs text-gray-500">Permite que o colaborador entre com login e senha.</p>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className={`text-xs font-bold uppercase ${selectedEmployee.loginEnabled ? 'text-green-600' : 'text-gray-400'}`}>
                                                {selectedEmployee.loginEnabled ? 'Habilitado' : 'Desabilitado'}
                                            </span>
                                            {selectedEmployee.loginEnabled && (
                                                 <button 
                                                    onClick={handleToggleAccess}
                                                    className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200 ml-2 border border-red-200"
                                                 >
                                                    Revogar Acesso
                                                 </button>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Usuário / Email de Login</label>
                                        <input 
                                            type="text" 
                                            disabled 
                                            value={selectedEmployee.email} 
                                            className="w-full bg-gray-100 border border-gray-300 rounded-lg p-2.5 text-gray-500 cursor-not-allowed"
                                        />
                                        <p className="text-xs text-gray-400 mt-1">O email corporativo é utilizado como nome de usuário.</p>
                                    </div>

                                    {/* Formulário de Senha - Mostra se estiver ativando ou se já estiver ativo (para troca) */}
                                    <div className="border-t border-gray-100 pt-6">
                                        <h4 className="text-sm font-bold text-gray-900 mb-4">
                                            {selectedEmployee.loginEnabled ? 'Redefinir Senha de Acesso' : 'Configurar Senha Inicial'}
                                        </h4>
                                        
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Nova Senha</label>
                                                <input 
                                                    type="password"
                                                    value={accessPassword}
                                                    onChange={(e) => setAccessPassword(e.target.value)}
                                                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Confirmar Senha</label>
                                                <input 
                                                    type="password"
                                                    value={accessConfirmPassword}
                                                    onChange={(e) => setAccessConfirmPassword(e.target.value)}
                                                    className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                                    placeholder="••••••••"
                                                />
                                            </div>
                                        </div>
                                        
                                        <div className="mt-4 flex items-center justify-between">
                                             {accessSuccessMessage && (
                                                <span className="text-xs text-green-600 font-bold flex items-center gap-1">
                                                    <Icons.CheckCircle className="w-3 h-3" /> {accessSuccessMessage}
                                                </span>
                                             )}
                                             {!accessSuccessMessage && <span></span>} {/* Spacer */}

                                             {!selectedEmployee.loginEnabled ? (
                                                 <button 
                                                    onClick={handleToggleAccess}
                                                    className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-green-700 flex items-center gap-2"
                                                 >
                                                     <Icons.Lock className="w-4 h-4" /> Habilitar Acesso
                                                 </button>
                                             ) : (
                                                 <button 
                                                    onClick={handleChangePassword}
                                                    className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
                                                 >
                                                     Atualizar Senha
                                                 </button>
                                             )}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
                            <button onClick={() => setSelectedEmployee(null)} className="px-4 py-2 text-gray-600 hover:bg-gray-200 rounded-lg text-sm font-medium">
                                Fechar
                            </button>
                            {activeTab !== 'access' && (
                                <button className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg text-sm font-medium">
                                    Editar Perfil
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
