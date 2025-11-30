
export enum EmployeeStatus {
  ACTIVE = 'Ativo',
  ON_LEAVE = 'Licença',
  TERMINATED = 'Desligado',
  VACATION = 'Férias'
}

export enum CandidateStatus {
  APPLIED = 'Inscrito',
  SCREENING = 'Triagem',
  INTERVIEW = 'Entrevista',
  OFFER = 'Oferta',
  HIRED = 'Contratado',
  REJECTED = 'Rejeitado'
}

export enum UserRole {
  ADMIN = 'Admin',
  MANAGER = 'Gestor',
  EMPLOYEE = 'Funcionário'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface EmployeeDocument {
  id: string;
  name: string;
  type: string; // pdf, docx, etc
  date: string;
}

export interface EmployeeHistory {
  id: string;
  event: string; // Promoção, Mudança de Cargo, Contratação
  date: string;
  description: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  status: EmployeeStatus;
  avatar: string;
  joinDate: string;
  performanceRating: number; // 1-5
  // Detalhes estendidos
  phone?: string;
  location?: string;
  cpf?: string;
  birthDate?: string;
  documents?: EmployeeDocument[];
  history?: EmployeeHistory[];
  // Controle de Acesso
  loginEnabled?: boolean;
  // Hierarquia
  managerId?: string;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  department?: string;
  email?: string;
  phone?: string;
  status: CandidateStatus;
  experience: number; // anos
  skills: string[];
  summary: string;
  aiScore?: number;
  resumeUrl?: string; // URL para o arquivo do currículo (blob ou link externo)
}

export interface DashboardMetric {
  label: string;
  value: string | number;
  change: number; // porcentagem
  trend: 'up' | 'down' | 'neutral';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export enum View {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  EMPLOYEES = 'EMPLOYEES',
  RECRUITMENT = 'RECRUITMENT',
  PERFORMANCE = 'PERFORMANCE',
  DOCUMENTS = 'DOCUMENTS',
  SETTINGS = 'SETTINGS',
  LEAVE_MANAGEMENT = 'LEAVE_MANAGEMENT'
}

export enum LeaveType {
  VACATION = 'Férias',
  SICK = 'Atestado Médico',
  PERSONAL = 'Motivos Pessoais',
  MATERNITY = 'Licença Maternidade'
}

export enum LeaveStatus {
  PENDING = 'Pendente',
  APPROVED = 'Aprovado',
  REJECTED = 'Rejeitado'
}

export interface LeaveRequest {
  id: string;
  employeeId: string;
  employeeName: string; // Desnormalizado para facilitar UI
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  requestedAt: string;
}

export enum TimeEntryType {
  IN = 'Entrada',
  OUT = 'Saída',
  PAUSE_START = 'Início de Pausa',
  PAUSE_END = 'Fim de Pausa'
}

export interface TimeEntry {
  id: string;
  employeeId: string;
  type: TimeEntryType;
  timestamp: string; // ISO string
  location?: string;
}

export interface ActivityLog {
  id: string;
  employeeName: string;
  avatar: string;
  action: string; // Ex: "Atualizou endereço", "Upload de documento"
  details: string; // Ex: "Para: Rua X, 123", "Certificado.pdf"
  timestamp: string; // "Há 2 horas"
  type: 'update' | 'upload' | 'alert';
}

// --- PERFORMANCE MANAGEMENT TYPES ---

export enum OKRLevel {
  COMPANY = 'Corporativo',
  DEPARTMENT = 'Departamento',
  INDIVIDUAL = 'Individual'
}

export interface KeyResult {
  id: string;
  title: string;
  currentValue: number;
  targetValue: number;
  unit: string; // %, R$, #
  progress: number; // 0-100
}

export interface OKR {
  id: string;
  title: string;
  level: OKRLevel;
  owner: string; // Nome do dept ou pessoa
  progress: number; // 0-100 (Weighted avg of KRs)
  keyResults: KeyResult[];
  status: 'At track' | 'At risk' | 'Behind';
}

export interface CompetencyScore {
  competency: string; // ex: Comunicação, Liderança
  self: number; // 1-5
  manager: number;
  peers: number;
}

export interface Feedback {
  id: string;
  fromName: string;
  fromAvatar: string;
  type: 'Kudos' | 'Constructive';
  message: string;
  date: string;
  tags?: string[];
}
