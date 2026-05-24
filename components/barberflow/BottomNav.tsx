
import React from 'react';
import { AppView, UserType } from '../../types';
import { Icons } from '../../constants';

interface Props {
  current: AppView;
  userType: UserType;
  onNavigate: (v: AppView) => void;
}

type Tab = { view: AppView; icon: React.FC<React.SVGProps<SVGSVGElement>>; label: string; main?: boolean };

const ClientTabs: Tab[] = [
  { view: AppView.HOME, icon: Icons.Home, label: 'Início' },
  { view: AppView.FEED, icon: Icons.Grid, label: 'Feed' },
  { view: AppView.BOOKING, icon: Icons.Scissors, label: 'Agendar', main: true },
  { view: AppView.LOYALTY, icon: Icons.Trophy, label: 'Pontos' },
  { view: AppView.PROFILE, icon: Icons.User, label: 'Perfil' },
];

const OwnerTabs: Tab[] = [
  { view: AppView.OWNER_DASHBOARD, icon: Icons.BarChart, label: 'Dashboard' },
  { view: AppView.TEAM, icon: Icons.Users, label: 'Equipe' },
  { view: AppView.FINANCIAL, icon: Icons.DollarSign, label: 'Financeiro' },
  { view: AppView.PROFILE, icon: Icons.Settings, label: 'Perfil' },
];

export const BottomNav: React.FC<Props> = ({ current, userType, onNavigate }) => {
  const tabs = userType === UserType.CLIENT ? ClientTabs : OwnerTabs;

  return (
    <nav className="bg-[#111111] border-t border-[#1A1A1A] px-2 pt-2 pb-4 flex items-center justify-around flex-shrink-0">
      {tabs.map(({ view, icon: Icon, label, main }) => {
        const active = current === view;
        if (main) {
          return (
            <button
              key={view}
              onClick={() => onNavigate(view)}
              className="flex flex-col items-center gap-0 -mt-6"
            >
              <div className={`w-14 h-14 rounded-2xl gold-bg flex items-center justify-center shadow-xl gold-glow transition-transform ${active ? 'scale-105' : ''}`}>
                <Icon className="w-6 h-6 text-[#0A0A0A]" />
              </div>
              <span className="text-[10px] mt-1 font-semibold text-[#D4AF37]">{label}</span>
            </button>
          );
        }
        return (
          <button
            key={view}
            onClick={() => onNavigate(view)}
            className="flex flex-col items-center gap-1 px-2 py-1 min-w-0"
          >
            <div className={`w-7 h-7 flex items-center justify-center transition-all ${active ? 'text-[#D4AF37]' : 'text-[#4A4A4A]'}`}>
              <Icon className="w-5 h-5" />
            </div>
            <span className={`text-[10px] font-semibold transition-colors ${active ? 'text-[#D4AF37]' : 'text-[#4A4A4A]'}`}>{label}</span>
            {active && <div className="w-1 h-1 rounded-full bg-[#D4AF37]" />}
          </button>
        );
      })}
    </nav>
  );
};
