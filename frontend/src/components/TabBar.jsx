import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Clock, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const TabBar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { setCurrentTab } = useApp();

  const tabs = [
    { id: 'home', icon: Home, label: 'Accueil', path: '/p/home' },
    { id: 'trips', icon: Clock, label: 'Courses', path: '/p/history' },
    { id: 'profile', icon: User, label: 'Profil', path: '/p/profile' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[72px] bg-background/85 backdrop-blur-xl border-t border-border flex items-center justify-around px-2" style={{ zIndex: 1100 }} data-testid="tab-bar">
      {tabs.map(t => {
        const Icon = t.icon;
        const active = location.pathname === t.path;
        return (
          <button
            key={t.id}
            data-testid={`tab-${t.id}`}
            onClick={() => { setCurrentTab(t.id); navigate(t.path); }}
            className="flex flex-col items-center gap-1 flex-1 py-2 transition-transform active:scale-95"
          >
            <Icon className={`w-6 h-6 ${active ? 'text-primary' : 'text-muted-foreground'}`} strokeWidth={active ? 2.5 : 2} />
            <span className={`text-[10px] font-semibold tracking-wide ${active ? 'text-primary' : 'text-muted-foreground'}`}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};
