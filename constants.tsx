
import React from 'react';
import { Barber, Service, CutPost, LoyaltyReward, TeamMember, WeeklyRevenue, Booking, Notification } from './types';

// ── SVG Icon Components ─────────────────────────────────────────────────────
export const Icons = {
  Scissors: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/></svg>
  ),
  Home: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
  ),
  Calendar: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
  ),
  Grid: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>
  ),
  Star: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  StarOutline: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  Clock: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
  ),
  ChevronRight: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m9 18 6-6-6-6"/></svg>
  ),
  ChevronLeft: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m15 18-6-6 6-6"/></svg>
  ),
  Check: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 6 9 17 4 12"/></svg>
  ),
  CheckCircle: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
  ),
  Heart: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  ),
  HeartOutline: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
  ),
  Bell: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
  ),
  Users: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  TrendingUp: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>
  ),
  DollarSign: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
  ),
  BarChart: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>
  ),
  Instagram: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
  ),
  QrCode: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="5" y="5" width="3" height="3" fill="currentColor"/><rect x="16" y="5" width="3" height="3" fill="currentColor"/><rect x="16" y="16" width="3" height="3" fill="currentColor"/><rect x="5" y="16" width="3" height="3" fill="currentColor"/></svg>
  ),
  Trophy: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="8 21 12 17 16 21"/><line x1="12" y1="17" x2="12" y2="11"/><path d="M7 4v3a5 5 0 0 0 10 0V4"/><rect x="4" y="3" width="16" height="2" rx="1"/></svg>
  ),
  Gift: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
  ),
  User: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  Settings: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
  ),
  X: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
  ),
  MapPin: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
  ),
  Repeat: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg>
  ),
  Zap: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
  ),
  ArrowRight: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
  ),
  Phone: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.56 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.53a16 16 0 0 0 5.56 5.56l.88-.88a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16.92z"/></svg>
  ),
  CreditCard: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
  ),
  Pix: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m9.5 9.5-5 5 5 5"/><path d="m14.5 14.5 5-5-5-5"/><line x1="4.5" y1="14.5" x2="19.5" y2="9.5"/></svg>
  ),
  Bookmark: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/></svg>
  ),
  Share: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
  ),
  LogOut: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
  ),
  Info: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
  ),
  Sparkles: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
  ),
  Plus: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
  ),
  Scissors2: (p: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14l-4-4 1.41-1.41L11 13.17l6.59-6.59L19 8l-8 8z"/></svg>
  ),
};

// ── Avatar helper ────────────────────────────────────────────────────────────
export const avatar = (name: string, bg = 'D4AF37', color = '0A0A0A') =>
  `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=${bg}&color=${color}&bold=true&size=128`;

// ── Mock Data ────────────────────────────────────────────────────────────────
export const MOCK_BARBERS: Barber[] = [
  {
    id: 'b1', name: 'Gabriel Silva', specialty: 'Fade & Freestyle',
    rating: 4.9, totalReviews: 312, avatar: avatar('Gabriel Silva'),
    instagram: '@gabrielsilva_cuts', favoriteStyles: ['Low Fade', 'Mid Fade', 'Textured Crop'],
    available: true, queueCount: 2, waitTime: 20,
  },
  {
    id: 'b2', name: 'Marcus Oliveira', specialty: 'Corte Moderno & Barba',
    rating: 4.8, totalReviews: 248, avatar: avatar('Marcus Oliveira', '1A1A1A', 'D4AF37'),
    instagram: '@marcus_cuts', favoriteStyles: ['Pompadour', 'Quiff', 'French Crop'],
    available: true, queueCount: 0, waitTime: 5,
  },
  {
    id: 'b3', name: 'Lucas Ferreira', specialty: 'Clássico & Tradicional',
    rating: 4.7, totalReviews: 189, avatar: avatar('Lucas Ferreira', '2A2A2A', 'D4AF37'),
    instagram: '@lucasbarber_sp', favoriteStyles: ['Classic Side Part', 'Slick Back', 'Ivy League'],
    available: false, queueCount: 4, waitTime: 40,
  },
  {
    id: 'b4', name: 'Felipe Santos', specialty: 'Pigmentação & Color',
    rating: 4.8, totalReviews: 175, avatar: avatar('Felipe Santos', '3A1A00', 'D4AF37'),
    instagram: '@felipesantos_barber', favoriteStyles: ['Color Design', 'Bleach & Tone', 'Ombre'],
    available: true, queueCount: 1, waitTime: 15,
  },
  {
    id: 'b5', name: 'Diego Costa', specialty: 'Sobrancelha & Design',
    rating: 4.6, totalReviews: 143, avatar: avatar('Diego Costa', '0A1A2A', 'D4AF37'),
    instagram: '@diego_barber_oficial', favoriteStyles: ['Eyebrow Design', 'Face Contouring', 'Beard Shaping'],
    available: true, queueCount: 0, waitTime: 0,
  },
];

export const MOCK_SERVICES: Service[] = [
  { id: 's1', name: 'Corte', price: 45, duration: 30, description: 'Corte personalizado com acabamento perfeito', emoji: '✂️', popular: true },
  { id: 's2', name: 'Barba', price: 35, duration: 25, description: 'Aparar, modelar e definir sua barba', emoji: '🧔', popular: true },
  { id: 's3', name: 'Corte + Barba', price: 70, duration: 50, description: 'Combo completo corte e barba', emoji: '💈', popular: true },
  { id: 's4', name: 'Pigmentação', price: 80, duration: 60, description: 'Cobertura de falhas e coloração', emoji: '🎨', popular: false },
  { id: 's5', name: 'Sobrancelha', price: 25, duration: 15, description: 'Design e alinhamento da sobrancelha', emoji: '🪮', popular: false },
  { id: 's6', name: 'Hidratação', price: 55, duration: 40, description: 'Tratamento capilar e barba', emoji: '💧', popular: false },
  { id: 's7', name: 'Corte Navalhado', price: 60, duration: 45, description: 'Corte clássico com acabamento navalha', emoji: '🪒', popular: false },
  { id: 's8', name: 'VIP Completo', price: 120, duration: 90, description: 'Experiência premium: corte + barba + hidratação + sobrancelha', emoji: '👑', popular: false },
];

export const MOCK_CUT_POSTS: CutPost[] = [
  { id: 'p1', barberId: 'b1', barberName: 'Gabriel', barberAvatar: avatar('Gabriel Silva'), gradientFrom: '#1a1a2e', gradientTo: '#16213e', style: 'Low Fade Texturizado', description: 'Fade limpo com textura no topo 🔥', likes: 247, liked: false, serviceId: 's1', serviceName: 'Corte', postedAt: '2h atrás', tags: ['fade', 'texture', 'modern'] },
  { id: 'p2', barberId: 'b2', barberName: 'Marcus', barberAvatar: avatar('Marcus Oliveira', '1A1A1A', 'D4AF37'), gradientFrom: '#0a1628', gradientTo: '#1a2744', style: 'Barba Definida', description: 'Barba linha reta com degradê perfeito ✂️', likes: 183, liked: true, serviceId: 's2', serviceName: 'Barba', postedAt: '4h atrás', tags: ['beard', 'design', 'clean'] },
  { id: 'p3', barberId: 'b1', barberName: 'Gabriel', barberAvatar: avatar('Gabriel Silva'), gradientFrom: '#1a0a1e', gradientTo: '#2d1b33', style: 'Mid Fade + Crop', description: 'Mid fade com franja texturizada 💈', likes: 312, liked: false, serviceId: 's3', serviceName: 'Corte + Barba', postedAt: '5h atrás', tags: ['midfade', 'crop', 'fresh'] },
  { id: 'p4', barberId: 'b4', barberName: 'Felipe', barberAvatar: avatar('Felipe Santos', '3A1A00', 'D4AF37'), gradientFrom: '#1a1200', gradientTo: '#332200', style: 'Pigmentação Gradual', description: 'Cobertura de falhas com resultado natural 🎨', likes: 156, liked: false, serviceId: 's4', serviceName: 'Pigmentação', postedAt: '1d atrás', tags: ['pigmentation', 'color', 'natural'] },
  { id: 'p5', barberId: 'b3', barberName: 'Lucas', barberAvatar: avatar('Lucas Ferreira', '2A2A2A', 'D4AF37'), gradientFrom: '#0d1a0d', gradientTo: '#1a2e1a', style: 'Pompadour Clássico', description: 'Clássico nunca sai de moda 👑', likes: 198, liked: false, serviceId: 's1', serviceName: 'Corte', postedAt: '1d atrás', tags: ['pompadour', 'classic', 'retro'] },
  { id: 'p6', barberId: 'b5', barberName: 'Diego', barberAvatar: avatar('Diego Costa', '0A1A2A', 'D4AF37'), gradientFrom: '#001a1a', gradientTo: '#002e2e', style: 'Design de Sobrancelha', description: 'Sobrancelha define o rosto inteiro 🪮', likes: 94, liked: false, serviceId: 's5', serviceName: 'Sobrancelha', postedAt: '2d atrás', tags: ['eyebrow', 'design', 'face'] },
];

export const MOCK_REWARDS: LoyaltyReward[] = [
  { id: 'r1', title: 'Desconto R$ 10', description: 'Válido em qualquer serviço', pointsCost: 100, emoji: '💰', category: 'discount' },
  { id: 'r2', title: 'Corte Grátis', description: 'Corte simples gratuito', pointsCost: 250, emoji: '✂️', category: 'service' },
  { id: 'r3', title: 'Barba Grátis', description: 'Um serviço de barba gratuito', pointsCost: 200, emoji: '🧔', category: 'service' },
  { id: 'r4', title: 'Prioridade VIP', description: 'Pule a fila por 30 dias', pointsCost: 400, emoji: '👑', category: 'vip' },
  { id: 'r5', title: 'Bebida Premium', description: 'Whisky ou cerveja artesanal durante o corte', pointsCost: 150, emoji: '🥃', category: 'product' },
  { id: 'r6', title: 'VIP Completo', description: 'Corte + barba + hidratação grátis', pointsCost: 600, emoji: '🌟', category: 'service' },
];

export const MOCK_TEAM: TeamMember[] = [
  { id: 'b1', name: 'Gabriel Silva', avatar: avatar('Gabriel Silva'), specialty: 'Fade & Freestyle', bookingsToday: 8, bookingsMonth: 167, revenue: 7515, rating: 4.9, commission: 40, available: true },
  { id: 'b2', name: 'Marcus Oliveira', avatar: avatar('Marcus Oliveira', '1A1A1A', 'D4AF37'), specialty: 'Moderno & Barba', bookingsToday: 6, bookingsMonth: 142, revenue: 6390, rating: 4.8, commission: 40, available: true },
  { id: 'b3', name: 'Lucas Ferreira', avatar: avatar('Lucas Ferreira', '2A2A2A', 'D4AF37'), specialty: 'Clássico', bookingsToday: 5, bookingsMonth: 118, revenue: 5310, rating: 4.7, commission: 35, available: false },
  { id: 'b4', name: 'Felipe Santos', avatar: avatar('Felipe Santos', '3A1A00', 'D4AF37'), specialty: 'Pigmentação', bookingsToday: 4, bookingsMonth: 98, revenue: 7840, rating: 4.8, commission: 45, available: true },
  { id: 'b5', name: 'Diego Costa', avatar: avatar('Diego Costa', '0A1A2A', 'D4AF37'), specialty: 'Design', bookingsToday: 7, bookingsMonth: 134, revenue: 4690, rating: 4.6, commission: 35, available: true },
];

export const MOCK_WEEKLY_REVENUE: WeeklyRevenue[] = [
  { day: 'Seg', income: 860, bookings: 14 },
  { day: 'Ter', income: 720, bookings: 12 },
  { day: 'Qua', income: 980, bookings: 16 },
  { day: 'Qui', income: 1100, bookings: 18 },
  { day: 'Sex', income: 1450, bookings: 23 },
  { day: 'Sáb', income: 1820, bookings: 28 },
  { day: 'Dom', income: 540, bookings: 9 },
];

export const MOCK_BOOKINGS: Booking[] = [
  { id: 'bk1', clientId: 'u1', barberId: 'b1', barberName: 'Gabriel Silva', barberAvatar: avatar('Gabriel Silva'), serviceId: 's3', serviceName: 'Corte + Barba', date: '2026-05-16', time: '14:00', status: 'confirmed', price: 70, queuePosition: 3, estimatedWait: 25 },
  { id: 'bk2', clientId: 'u1', barberId: 'b1', barberName: 'Gabriel Silva', barberAvatar: avatar('Gabriel Silva'), serviceId: 's1', serviceName: 'Corte', date: '2026-04-18', time: '10:00', status: 'completed', price: 45 },
  { id: 'bk3', clientId: 'u1', barberId: 'b2', barberName: 'Marcus Oliveira', barberAvatar: avatar('Marcus Oliveira', '1A1A1A', 'D4AF37'), serviceId: 's2', serviceName: 'Barba', date: '2026-03-22', time: '11:00', status: 'completed', price: 35 },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: 'n1', title: 'Agendamento confirmado!', body: 'Corte + Barba com Gabriel às 14h de sexta.', time: '2m atrás', read: false, type: 'booking' },
  { id: 'n2', title: 'Você ganhou 70 pontos!', body: 'Continue para desbloquear seu próximo prêmio.', time: '2d atrás', read: false, type: 'loyalty' },
  { id: 'n3', title: 'Promoção: Quinta dos Fades 🔥', body: '20% off em todos os fades essa quinta-feira.', time: '3d atrás', read: true, type: 'promo' },
];

export const TIME_SLOTS_SAT = [
  { time: '08:00', available: false }, { time: '08:30', available: false },
  { time: '09:00', available: true }, { time: '09:30', available: true },
  { time: '10:00', available: false }, { time: '10:30', available: true },
  { time: '11:00', available: true }, { time: '11:30', available: false },
  { time: '12:00', available: false }, { time: '12:30', available: false },
  { time: '13:00', available: true }, { time: '13:30', available: true },
  { time: '14:00', available: true }, { time: '14:30', available: false },
  { time: '15:00', available: true }, { time: '15:30', available: true },
  { time: '16:00', available: false }, { time: '16:30', available: true },
  { time: '17:00', available: true }, { time: '17:30', available: false },
  { time: '18:00', available: true }, { time: '18:30', available: true },
];

export const WEEK_DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
