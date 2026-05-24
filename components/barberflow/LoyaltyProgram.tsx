
import React, { useState } from 'react';
import { AppUser, AppView } from '../../types';
import { Icons, MOCK_REWARDS } from '../../constants';

interface Props {
  user: AppUser;
  onNavigate: (v: AppView) => void;
}

const LEVELS = [
  { name: 'Iniciante', min: 0, max: 200, color: '#6B7280', emoji: '✂️' },
  { name: 'Prata', min: 200, max: 500, color: '#9CA3AF', emoji: '⭐' },
  { name: 'Ouro', min: 500, max: 1000, color: '#D4AF37', emoji: '🏆' },
  { name: 'King', min: 1000, max: 99999, color: '#F0D060', emoji: '👑' },
];

const HISTORY = [
  { id: 'h1', desc: 'Corte + Barba com Gabriel', pts: +70, date: '16 Mai' },
  { id: 'h2', desc: 'Corte com Gabriel', pts: +45, date: '18 Abr' },
  { id: 'h3', desc: 'Barba com Marcus', pts: +35, date: '22 Mar' },
  { id: 'h4', desc: 'Desconto resgatado', pts: -100, date: '10 Mar' },
  { id: 'h5', desc: 'Check-in bônus', pts: +20, date: '10 Mar' },
];

export const LoyaltyProgram: React.FC<Props> = ({ user, onNavigate }) => {
  const [redeeming, setRedeeming] = useState<string | null>(null);
  const [redeemed, setRedeemed] = useState<string[]>([]);
  const [tab, setTab] = useState<'rewards' | 'history'>('rewards');

  const pts = user.loyaltyPoints;
  const level = LEVELS.slice().reverse().find(l => pts >= l.min) || LEVELS[0];
  const nextLevel = LEVELS[LEVELS.indexOf(level) + 1];
  const progress = nextLevel ? ((pts - level.min) / (nextLevel.min - level.min)) * 100 : 100;

  const handleRedeem = (id: string) => {
    if (redeemed.includes(id)) return;
    setRedeeming(id);
    setTimeout(() => { setRedeemed(p => [...p, id]); setRedeeming(null); }, 800);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-[#0A0A0A]">
      <div className="px-5 pt-6 pb-4">
        <h1 className="text-white font-display font-black text-2xl mb-5">Programa de Pontos</h1>

        {/* Level card */}
        <div className="rounded-2xl overflow-hidden mb-5" style={{ background: 'linear-gradient(135deg, #1A1300 0%, #2A2000 60%, #1A1000 100%)' }}>
          <div className="p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[#9CA3AF] text-xs font-semibold uppercase tracking-wider">Seu nível</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-2xl">{level.emoji}</span>
                  <h2 className="text-white font-display font-black text-2xl" style={{ color: level.color }}>{level.name}</h2>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[#6B7280] text-xs">Saldo</p>
                <p className="font-display font-black text-3xl gold-text">{pts.toLocaleString('pt-BR')}</p>
                <p className="text-[#D4AF37] text-xs">pontos</p>
              </div>
            </div>

            {nextLevel && (
              <>
                <div className="flex justify-between text-xs text-[#6B7280] mb-1.5">
                  <span>{pts.toLocaleString('pt-BR')} pts</span>
                  <span>{nextLevel.min.toLocaleString('pt-BR')} pts para {nextLevel.emoji} {nextLevel.name}</span>
                </div>
                <div className="w-full h-2 bg-[#0A0A0A]/60 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full gold-bg transition-all duration-1000"
                    style={{ width: `${Math.min(100, progress)}%` }}
                  />
                </div>
                <p className="text-[#9CA3AF] text-xs mt-2">
                  Faltam <span className="text-[#D4AF37] font-bold">{nextLevel.min - pts} pts</span> para {nextLevel.name}
                </p>
              </>
            )}
          </div>

          {/* Stats row */}
          <div className="border-t border-white/5 grid grid-cols-3 divide-x divide-white/5">
            {[
              { label: 'Cortes', value: user.totalBookings },
              { label: 'Pts ganhos', value: '390' },
              { label: 'Pts usados', value: '100' },
            ].map(({ label, value }) => (
              <div key={label} className="py-3 text-center">
                <p className="text-white font-bold text-lg">{value}</p>
                <p className="text-[#6B7280] text-[10px] font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-[#111111] rounded-xl p-1 mb-5">
          {(['rewards', 'history'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all ${
                tab === t ? 'gold-bg text-[#0A0A0A]' : 'text-[#6B7280]'
              }`}
            >
              {t === 'rewards' ? '🎁 Prêmios' : '📋 Histórico'}
            </button>
          ))}
        </div>

        {/* Rewards */}
        {tab === 'rewards' && (
          <div className="space-y-3">
            <p className="text-[#4A4A4A] text-xs">Resgate seus pontos por prêmios exclusivos</p>
            {MOCK_REWARDS.map(reward => {
              const canAfford = pts >= reward.pointsCost;
              const isRedeemed = redeemed.includes(reward.id);
              const isLoading = redeeming === reward.id;
              return (
                <div
                  key={reward.id}
                  className={`bg-[#111111] border rounded-2xl p-4 flex items-center gap-4 transition-all ${
                    canAfford ? 'border-[#D4AF37]/20' : 'border-[#1A1A1A]'
                  } ${isRedeemed ? 'opacity-60' : ''}`}
                >
                  <span className="text-3xl flex-shrink-0">{reward.emoji}</span>
                  <div className="flex-1">
                    <h3 className="text-white font-bold text-sm">{reward.title}</h3>
                    <p className="text-[#6B7280] text-xs mt-0.5">{reward.description}</p>
                    <p className={`text-xs font-bold mt-1 ${canAfford ? 'text-[#D4AF37]' : 'text-[#4A4A4A]'}`}>
                      {reward.pointsCost} pontos
                    </p>
                  </div>
                  <button
                    onClick={() => handleRedeem(reward.id)}
                    disabled={!canAfford || isRedeemed || isLoading}
                    className={`px-3 py-2 rounded-xl text-xs font-bold flex-shrink-0 transition-all ${
                      isRedeemed ? 'bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/30' :
                      canAfford ? 'gold-bg text-[#0A0A0A] active:scale-95' :
                      'bg-[#1A1A1A] text-[#3A3A3A] cursor-not-allowed'
                    }`}
                  >
                    {isLoading ? '...' : isRedeemed ? '✓ Resgatado' : canAfford ? 'Resgatar' : 'Bloqueado'}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {/* History */}
        {tab === 'history' && (
          <div className="space-y-2">
            {HISTORY.map(h => (
              <div key={h.id} className="bg-[#111111] border border-[#1A1A1A] rounded-xl px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${h.pts > 0 ? 'bg-[#22C55E]/20' : 'bg-[#C41E3A]/20'}`}>
                    <span className={`text-xs font-bold ${h.pts > 0 ? 'text-[#22C55E]' : 'text-[#C41E3A]'}`}>{h.pts > 0 ? '+' : '-'}</span>
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{h.desc}</p>
                    <p className="text-[#4A4A4A] text-xs">{h.date}</p>
                  </div>
                </div>
                <span className={`font-bold text-sm ${h.pts > 0 ? 'text-[#22C55E]' : 'text-[#C41E3A]'}`}>
                  {h.pts > 0 ? '+' : ''}{h.pts} pts
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
