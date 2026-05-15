
import React, { useState } from 'react';
import { AppUser, UserType } from '../../types';
import { Icons, avatar } from '../../constants';

interface Props {
  onLogin: (user: AppUser) => void;
}

export const WelcomeScreen: React.FC<Props> = ({ onLogin }) => {
  const [mode, setMode] = useState<'splash' | 'choose' | 'login'>('splash');
  const [userType, setUserType] = useState<UserType>(UserType.CLIENT);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChoose = (type: UserType) => {
    setUserType(type);
    setMode('login');
  };

  const handleLogin = () => {
    if (!name.trim() || !phone.trim()) return;
    setLoading(true);
    setTimeout(() => {
      onLogin({
        id: 'u1',
        name: name.trim(),
        email: `${name.toLowerCase().replace(' ', '.')}@email.com`,
        phone,
        type: userType,
        avatar: avatar(name.trim()),
        loyaltyPoints: userType === UserType.CLIENT ? 340 : 0,
        totalBookings: userType === UserType.CLIENT ? 7 : 0,
        memberSince: 'Jan 2025',
      });
      setLoading(false);
    }, 1000);
  };

  if (mode === 'splash') {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div style={{ background: 'radial-gradient(ellipse 60% 40% at 50% 60%, rgba(212,175,55,0.12) 0%, transparent 70%)' }} className="absolute inset-0" />
        </div>

        {/* Logo */}
        <div className="flex flex-col items-center gap-6 slide-up">
          <div className="relative">
            <div className="w-28 h-28 rounded-3xl gold-bg flex items-center justify-center shadow-2xl gold-glow">
              <Icons.Scissors className="w-14 h-14 text-[#0A0A0A]" />
            </div>
            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#22C55E] neon-glow flex items-center justify-center">
              <Icons.Zap className="w-4 h-4 text-white" />
            </div>
          </div>

          <div className="text-center">
            <h1 className="text-5xl font-display font-black gold-text tracking-tight">BarberFlow</h1>
            <p className="text-[#6B7280] text-lg mt-2 font-medium">Seu estilo. Sem espera.</p>
          </div>

          <div className="flex gap-2 mt-2">
            {['✂️', '💈', '🪒', '🧔'].map((e, i) => (
              <span key={i} className="text-2xl opacity-60" style={{ animationDelay: `${i * 0.15}s` }}>{e}</span>
            ))}
          </div>
        </div>

        <button
          onClick={() => setMode('choose')}
          className="absolute bottom-16 left-8 right-8 py-4 rounded-2xl gold-bg font-display font-bold text-[#0A0A0A] text-lg shadow-2xl gold-glow transition-all active:scale-95"
        >
          Começar agora
        </button>

        <p className="absolute bottom-6 text-[#3A3A3A] text-xs">
          Agendamento inteligente para barbearias
        </p>
      </div>
    );
  }

  if (mode === 'choose') {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex flex-col px-6 pt-20 pb-10 relative overflow-hidden">
        <div style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 60%)' }} className="absolute inset-0 pointer-events-none" />

        <div className="slide-up">
          <h2 className="text-3xl font-display font-black text-white mb-2">Você é…</h2>
          <p className="text-[#6B7280] text-base mb-10">Escolha seu perfil para continuar</p>

          <button
            onClick={() => handleChoose(UserType.CLIENT)}
            className="w-full mb-4 p-6 rounded-2xl border border-[#2A2A2A] bg-[#111111] flex items-center gap-5 card-hover active:scale-95 transition-all"
          >
            <div className="w-14 h-14 rounded-2xl gold-bg flex items-center justify-center flex-shrink-0">
              <Icons.User className="w-7 h-7 text-[#0A0A0A]" />
            </div>
            <div className="text-left flex-1">
              <h3 className="text-white font-bold text-lg">Sou Cliente</h3>
              <p className="text-[#6B7280] text-sm mt-0.5">Agende cortes, acompanhe fila e ganhe pontos</p>
            </div>
            <Icons.ChevronRight className="w-5 h-5 text-[#D4AF37]" />
          </button>

          <button
            onClick={() => handleChoose(UserType.OWNER)}
            className="w-full p-6 rounded-2xl border border-[#2A2A2A] bg-[#111111] flex items-center gap-5 card-hover active:scale-95 transition-all"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 flex items-center justify-center flex-shrink-0">
              <Icons.Scissors className="w-7 h-7 text-[#D4AF37]" />
            </div>
            <div className="text-left flex-1">
              <h3 className="text-white font-bold text-lg">Sou Dono / Barbeiro</h3>
              <p className="text-[#6B7280] text-sm mt-0.5">Gerencie agenda, equipe e faturamento</p>
            </div>
            <Icons.ChevronRight className="w-5 h-5 text-[#D4AF37]" />
          </button>
        </div>

        <button onClick={() => setMode('splash')} className="mt-8 text-center text-[#6B7280] text-sm">
          ← Voltar
        </button>
      </div>
    );
  }

  // Login form
  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col px-6 pt-16 pb-10 relative overflow-hidden">
      <div style={{ background: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 60%)' }} className="absolute inset-0 pointer-events-none" />

      <div className="slide-up">
        <button onClick={() => setMode('choose')} className="text-[#6B7280] mb-8 flex items-center gap-1 text-sm">
          <Icons.ChevronLeft className="w-4 h-4" /> Voltar
        </button>

        <div className="mb-8">
          <span className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-xs font-semibold mb-3 border border-[#D4AF37]/20">
            {userType === UserType.CLIENT ? '✂️ Área do Cliente' : '💈 Área Profissional'}
          </span>
          <h2 className="text-3xl font-display font-black text-white">Bom te ver</h2>
          <p className="text-[#6B7280] mt-1">Digite seus dados para entrar</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-[#9CA3AF] text-xs font-semibold uppercase tracking-wider mb-2 block">Seu nome</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Ex: João Silva"
              className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3.5 text-white placeholder-[#3A3A3A] focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
          <div>
            <label className="text-[#9CA3AF] text-xs font-semibold uppercase tracking-wider mb-2 block">Celular</label>
            <input
              type="tel"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              placeholder="(11) 99999-9999"
              className="w-full bg-[#111111] border border-[#2A2A2A] rounded-xl px-4 py-3.5 text-white placeholder-[#3A3A3A] focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
        </div>

        <button
          onClick={handleLogin}
          disabled={!name.trim() || !phone.trim() || loading}
          className="w-full mt-8 py-4 rounded-2xl gold-bg font-display font-bold text-[#0A0A0A] text-lg disabled:opacity-40 transition-all active:scale-95 gold-glow"
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              Entrando...
            </span>
          ) : 'Entrar no BarberFlow'}
        </button>

        <p className="text-center text-[#3A3A3A] text-xs mt-6">
          Ao continuar, você concorda com os Termos de Uso
        </p>
      </div>
    </div>
  );
};
