
import React, { useState, useRef } from 'react';
import { MOCK_CANDIDATES, Icons } from '../constants';
import { Candidate, CandidateStatus } from '../types';
import { GeminiService } from '../services/geminiService';

export const Recruitment: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>(MOCK_CANDIDATES);
  const [viewCandidate, setViewCandidate] = useState<Candidate | null>(null);
  
  // States for AI Analysis inside the view modal
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [analyzing, setAnalyzing] = useState(false);
  const [parsingResume, setParsingResume] = useState(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'ai'>('profile');

  // Estados para o Modal de Adicionar Candidato
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [newCandidate, setNewCandidate] = useState({
      name: '',
      role: '',
      department: '',
      experience: '',
      skills: '',
      summary: '',
      email: '',
      phone: ''
  });
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mapeamento das colunas com os status traduzidos do enum
  const columns = [
    { id: CandidateStatus.APPLIED, title: 'Inscrito', color: 'bg-gray-100 border-gray-200' },
    { id: CandidateStatus.INTERVIEW, title: 'Entrevista', color: 'bg-blue-50 border-blue-100' },
    { id: CandidateStatus.OFFER, title: 'Oferta', color: 'bg-purple-50 border-purple-100' },
    { id: CandidateStatus.HIRED, title: 'Contratado', color: 'bg-green-50 border-green-100' },
  ];

  const handleTriggerAI = async () => {
    if (!viewCandidate) return;
    setAnalyzing(true);
    setAiAnalysis('');
    
    // Simulate slight delay for UI feedback
    const result = await GeminiService.evaluateCandidate(viewCandidate);
    setAiAnalysis(result);
    setAnalyzing(false);
  };

  const moveCandidate = (id: string, newStatus: CandidateStatus) => {
      const updatedCandidates = candidates.map(c => c.id === id ? { ...c, status: newStatus } : c);
      setCandidates(updatedCandidates);
      // Se estiver visualizando o candidato que foi movido, atualiza o modal
      if (viewCandidate && viewCandidate.id === id) {
          setViewCandidate({ ...viewCandidate, status: newStatus });
      }
  };

  const deleteCandidate = (id: string) => {
      if (window.confirm("Tem certeza que deseja excluir este candidato permanentemente?")) {
          setCandidates(prev => prev.filter(c => c.id !== id));
          if (viewCandidate && viewCandidate.id === id) {
              setViewCandidate(null);
          }
      }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setNewCandidate(prev => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;

      setResumeFile(file); // Store actual file
      setParsingResume(true);
      try {
          const data = await GeminiService.extractCandidateData(file);
          if (data) {
              setNewCandidate(prev => ({
                  ...prev,
                  name: data.name || prev.name,
                  role: data.role || prev.role,
                  department: data.department || prev.department,
                  experience: data.experience?.toString() || prev.experience,
                  skills: Array.isArray(data.skills) ? data.skills.join(', ') : (data.skills || prev.skills),
                  summary: data.summary || prev.summary,
                  email: data.email || prev.email,
                  phone: data.phone || prev.phone
              }));
          }
      } catch (error) {
          console.error("Erro ao analisar currículo", error);
          alert("Não foi possível extrair dados do currículo.");
      } finally {
          setParsingResume(false);
      }
  };

  const handleSaveCandidate = (e: React.FormEvent) => {
      e.preventDefault();
      
      const candidateToAdd: Candidate = {
          id: `C-${Date.now()}`,
          name: newCandidate.name,
          role: newCandidate.role,
          department: newCandidate.department,
          status: CandidateStatus.APPLIED, // Começa sempre como Inscrito
          experience: Number(newCandidate.experience) || 0,
          skills: newCandidate.skills.split(',').map(s => s.trim()).filter(s => s !== ''),
          summary: newCandidate.summary,
          email: newCandidate.email,
          phone: newCandidate.phone,
          aiScore: undefined, // Ainda não avaliado
          resumeUrl: resumeFile ? URL.createObjectURL(resumeFile) : undefined // Cria URL temporária para o arquivo
      };

      setCandidates([...candidates, candidateToAdd]);
      setIsAddModalOpen(false);
      // Reset form
      setNewCandidate({ name: '', role: '', department: '', experience: '', skills: '', summary: '', email: '', phone: '' });
      setResumeFile(null);
      if(fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleCardClick = (candidate: Candidate) => {
      setViewCandidate(candidate);
      setActiveTab('profile');
      setAiAnalysis(''); // Reset analysis when opening new candidate
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pipeline de Recrutamento</h1>
        <button 
            onClick={() => setIsAddModalOpen(true)}
            className="bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 flex items-center gap-2 transition-colors"
        >
            <Icons.Users className="w-4 h-4" /> Adicionar Candidato
        </button>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex h-full gap-4 min-w-[1000px] pb-4">
          {columns.map(col => (
            <div key={col.id} className={`flex-1 rounded-xl p-4 border flex flex-col ${col.color}`}>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-gray-700">{col.title}</h3>
                <span className="bg-white/50 text-gray-600 px-2 py-0.5 rounded text-xs font-bold">
                  {candidates.filter(c => c.status === col.id).length}
                </span>
              </div>
              
              <div className="flex-1 overflow-y-auto space-y-3 custom-scrollbar pr-1">
                {candidates
                  .filter(c => c.status === col.id)
                  .map(candidate => (
                    <div 
                        key={candidate.id} 
                        onClick={() => handleCardClick(candidate)}
                        className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 group hover:shadow-md transition-all cursor-pointer relative"
                    >
                      {/* Botão de Excluir Rápido */}
                      <button 
                         onClick={(e) => { e.stopPropagation(); deleteCandidate(candidate.id); }}
                         className="absolute top-2 right-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1"
                         title="Excluir Candidato"
                      >
                          <Icons.Trash className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-medium text-gray-900">{candidate.name}</h4>
                          <p className="text-xs text-gray-500">{candidate.role}</p>
                          {candidate.department && <p className="text-[10px] text-gray-400 mt-0.5">{candidate.department}</p>}
                        </div>
                        <div className="flex items-start gap-1">
                            {candidate.aiScore && (
                                <div className="text-xs font-bold text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded">
                                    {candidate.aiScore}% Match
                                </div>
                            )}
                        </div>
                      </div>
                      
                      <div className="mt-3 flex flex-wrap gap-1">
                        {candidate.skills.slice(0, 2).map(skill => (
                          <span key={skill} className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                        {candidate.skills.length > 2 && (
                            <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-1 rounded-full">+{candidate.skills.length - 2}</span>
                        )}
                      </div>

                      <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         {col.id !== CandidateStatus.HIRED && (
                             <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    const nextStatus = col.id === CandidateStatus.APPLIED ? CandidateStatus.INTERVIEW : 
                                                       col.id === CandidateStatus.INTERVIEW ? CandidateStatus.OFFER : CandidateStatus.HIRED;
                                    moveCandidate(candidate.id, nextStatus);
                                }}
                                className="w-full text-xs bg-gray-100 hover:bg-gray-200 py-1.5 rounded text-gray-600 font-medium"
                             >
                                 Mover para Próxima Etapa &rarr;
                             </button>
                         )}
                      </div>
                    </div>
                  ))}
                  
                  {candidates.filter(c => c.status === col.id).length === 0 && (
                      <div className="text-center py-8 text-gray-400 text-sm italic">
                          Nenhum candidato
                      </div>
                  )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Candidate Modal */}
      {isAddModalOpen && (
          <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
              <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                      <h2 className="text-xl font-bold text-gray-900">Novo Candidato</h2>
                      <button onClick={() => setIsAddModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-200">
                          <Icons.X className="w-5 h-5" />
                      </button>
                  </div>
                  
                  <div className="p-6 overflow-y-auto space-y-4">
                      {/* AI Resume Upload Section */}
                      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex flex-col items-center justify-center text-center">
                          <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mb-2">
                              <Icons.Sparkles className="w-5 h-5 text-indigo-600" />
                          </div>
                          <h3 className="text-sm font-bold text-indigo-900">Preenchimento Automático com IA</h3>
                          <p className="text-xs text-indigo-600 mb-3">Carregue um currículo (PDF, DOCX) para extrair dados e preencher o formulário.</p>
                          
                          <input 
                              type="file" 
                              ref={fileInputRef}
                              onChange={handleFileUpload}
                              className="hidden"
                              accept=".pdf,.doc,.docx,.txt"
                          />
                          
                          <button 
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              disabled={parsingResume}
                              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-2"
                          >
                              {parsingResume ? (
                                  <>
                                      <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                      Analisando Currículo...
                                  </>
                              ) : (
                                  <>
                                      <Icons.Download className="w-3 h-3 rotate-180" />
                                      {resumeFile ? 'Trocar Currículo' : 'Carregar Currículo'}
                                  </>
                              )}
                          </button>
                          {resumeFile && (
                              <p className="text-xs text-green-600 mt-2 font-medium flex items-center gap-1">
                                  <Icons.CheckCircle className="w-3 h-3" /> {resumeFile.name}
                              </p>
                          )}
                      </div>

                      <form onSubmit={handleSaveCandidate} className="space-y-4">
                          <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo *</label>
                              <input 
                                  type="text" name="name" required
                                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                  value={newCandidate.name} onChange={handleInputChange}
                                  placeholder="Ex: João Silva"
                              />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                  <input 
                                      type="email" name="email"
                                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                      value={newCandidate.email} onChange={handleInputChange}
                                      placeholder="joao@email.com"
                                  />
                              </div>
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                                  <input 
                                      type="text" name="phone"
                                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                      value={newCandidate.phone} onChange={handleInputChange}
                                      placeholder="(00) 00000-0000"
                                  />
                              </div>
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Cargo Desejado *</label>
                                  <input 
                                      type="text" name="role" required
                                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                      value={newCandidate.role} onChange={handleInputChange}
                                      placeholder="Ex: Designer UX"
                                  />
                              </div>
                              <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Departamento</label>
                                  <input 
                                      type="text" name="department"
                                      className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                      value={newCandidate.department} onChange={handleInputChange}
                                      placeholder="Ex: Produto"
                                  />
                              </div>
                          </div>
                          
                          <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Experiência (Anos)</label>
                              <input 
                                  type="number" name="experience" min="0"
                                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                  value={newCandidate.experience} onChange={handleInputChange}
                                  placeholder="0"
                              />
                          </div>

                          <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Habilidades (separadas por vírgula)</label>
                              <input 
                                  type="text" name="skills"
                                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none"
                                  value={newCandidate.skills} onChange={handleInputChange}
                                  placeholder="Ex: Figma, React, Prototipagem"
                              />
                          </div>

                          <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">Resumo Profissional</label>
                              <textarea 
                                  name="summary" rows={4}
                                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                                  value={newCandidate.summary} onChange={handleInputChange}
                                  placeholder="Cole aqui um breve resumo ou cover letter do candidato..."
                              ></textarea>
                          </div>

                          <div className="pt-4 flex justify-end gap-3 border-t border-gray-100">
                              <button 
                                  type="button"
                                  onClick={() => setIsAddModalOpen(false)}
                                  className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
                              >
                                  Cancelar
                              </button>
                              <button 
                                  type="submit"
                                  className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 font-medium shadow-md transition-colors"
                              >
                                  Salvar Candidato
                              </button>
                          </div>
                      </form>
                  </div>
              </div>
          </div>
      )}

      {/* Candidate Profile / Details Modal */}
      {viewCandidate && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in" onClick={() => setViewCandidate(null)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl h-[80vh] flex flex-col shadow-2xl overflow-hidden" onClick={e => e.stopPropagation()}>
            
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-gray-50 to-white border-b border-gray-100 flex justify-between items-start">
                 <div className="flex items-center gap-4">
                     <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 text-2xl font-bold border-2 border-white shadow">
                         {viewCandidate.name.charAt(0)}
                     </div>
                     <div>
                         <h2 className="text-xl font-bold text-gray-900">{viewCandidate.name}</h2>
                         <div className="flex flex-wrap gap-2 text-sm text-gray-500 mt-1">
                             <span>{viewCandidate.role}</span>
                             {viewCandidate.department && (
                                <>
                                    <span>&bull;</span>
                                    <span>{viewCandidate.department}</span>
                                </>
                             )}
                         </div>
                         <div className="flex items-center gap-4 mt-2">
                             {viewCandidate.email && (
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <Icons.Mail className="w-3 h-3" /> {viewCandidate.email}
                                </div>
                             )}
                             {viewCandidate.phone && (
                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                    <Icons.Phone className="w-3 h-3" /> {viewCandidate.phone}
                                </div>
                             )}
                         </div>
                         <div className="mt-2 inline-flex items-center gap-2">
                             <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                                 viewCandidate.status === CandidateStatus.HIRED ? 'bg-green-100 text-green-700 border-green-200' : 
                                 'bg-gray-100 text-gray-700 border-gray-200'
                             }`}>
                                 {viewCandidate.status}
                             </span>
                             {viewCandidate.resumeUrl && (
                                <a href={viewCandidate.resumeUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-indigo-600 hover:underline">
                                    <Icons.FileText className="w-3 h-3" /> Ver Currículo
                                </a>
                             )}
                         </div>
                     </div>
                 </div>
                 <div className="flex gap-2">
                     <button 
                        onClick={() => deleteCandidate(viewCandidate.id)}
                        className="text-gray-400 hover:text-red-500 bg-gray-100 hover:bg-red-50 rounded-full p-2 transition-colors"
                        title="Excluir"
                     >
                         <Icons.Trash className="w-5 h-5" />
                     </button>
                     <button onClick={() => setViewCandidate(null)} className="text-gray-400 hover:text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors">
                         <Icons.X className="w-5 h-5" />
                     </button>
                 </div>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100 px-6">
                <button 
                    onClick={() => setActiveTab('profile')}
                    className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'profile' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    Visão Geral
                </button>
                <button 
                    onClick={() => setActiveTab('ai')}
                    className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex items-center gap-2 ${activeTab === 'ai' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                >
                    <Icons.Sparkles className="w-4 h-4" />
                    Avaliação IA
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 custom-scrollbar bg-white">
                {activeTab === 'profile' && (
                    <div className="space-y-6 animate-fade-in">
                        <div>
                            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Resumo Profissional</h4>
                            <p className="text-sm text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-100">
                                {viewCandidate.summary || "Nenhum resumo fornecido."}
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Habilidades Técnicas</h4>
                                <div className="flex flex-wrap gap-2">
                                    {viewCandidate.skills.map(skill => (
                                        <span key={skill} className="bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md text-xs font-medium border border-indigo-100">
                                            {skill}
                                        </span>
                                    ))}
                                    {viewCandidate.skills.length === 0 && <span className="text-sm text-gray-400 italic">Nenhuma habilidade listada.</span>}
                                </div>
                            </div>
                            <div>
                                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Experiência</h4>
                                <div className="flex items-center gap-2 text-gray-700">
                                    <Icons.Briefcase className="w-4 h-4 text-gray-400" />
                                    <span className="font-medium">{viewCandidate.experience} anos</span>
                                </div>
                            </div>
                        </div>

                         <div className="pt-6 border-t border-gray-100">
                             <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Ações do Processo</h4>
                             <div className="flex gap-3">
                                 {viewCandidate.status !== CandidateStatus.HIRED && (
                                     <button 
                                         onClick={() => {
                                             const nextStatus = viewCandidate.status === CandidateStatus.APPLIED ? CandidateStatus.INTERVIEW : 
                                                                viewCandidate.status === CandidateStatus.INTERVIEW ? CandidateStatus.OFFER : CandidateStatus.HIRED;
                                             moveCandidate(viewCandidate.id, nextStatus);
                                         }}
                                         className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                                     >
                                         Aprovar para Próxima Etapa
                                     </button>
                                 )}
                                 <button 
                                     onClick={() => deleteCandidate(viewCandidate.id)}
                                     className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors"
                                 >
                                     Rejeitar Candidato
                                 </button>
                             </div>
                         </div>
                    </div>
                )}

                {activeTab === 'ai' && (
                    <div className="space-y-4 animate-fade-in h-full flex flex-col">
                        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 mb-2">
                             <div className="flex items-start gap-3">
                                 <div className="bg-white p-2 rounded-lg shadow-sm text-indigo-600">
                                     <Icons.Sparkles className="w-5 h-5" />
                                 </div>
                                 <div>
                                     <h4 className="text-sm font-bold text-indigo-900">Análise de Adequação</h4>
                                     <p className="text-xs text-indigo-700 mt-1">
                                         A IA analisa o perfil do candidato em relação à vaga de {viewCandidate.role}, identificando pontos fortes e fracos.
                                     </p>
                                 </div>
                             </div>
                        </div>

                        <div className="flex-1 bg-white rounded-xl border border-gray-200 p-4 overflow-y-auto custom-scrollbar relative">
                            {!aiAnalysis && !analyzing && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                                    <Icons.Bot className="w-12 h-12 text-gray-300 mb-3" />
                                    <p className="text-gray-500 text-sm mb-4">Nenhuma análise gerada ainda.</p>
                                    <button 
                                        onClick={handleTriggerAI}
                                        className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 shadow-lg transition-transform hover:scale-105"
                                    >
                                        Gerar Análise Agora
                                    </button>
                                </div>
                            )}

                            {analyzing && (
                                <div className="flex flex-col items-center justify-center h-full space-y-4">
                                    <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                                    <p className="text-gray-500 text-sm animate-pulse">Consultando IA sobre {viewCandidate.name}...</p>
                                </div>
                            )}

                            {aiAnalysis && !analyzing && (
                                <div className="prose prose-sm text-gray-700 max-w-none">
                                    <div className="whitespace-pre-line">{aiAnalysis}</div>
                                </div>
                            )}
                        </div>
                        
                        {aiAnalysis && (
                             <div className="flex justify-end">
                                 <button 
                                     onClick={handleTriggerAI}
                                     className="text-xs text-indigo-600 hover:underline"
                                 >
                                     Regerar Análise
                                 </button>
                             </div>
                        )}
                    </div>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
