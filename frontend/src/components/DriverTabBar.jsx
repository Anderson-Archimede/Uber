import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Car, User } from 'lucide-react';

export const DriverTabBar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const tabs = [
    { id: 'home', icon: Home, label: 'Accueil', path: '/d/home' },
    { id: 'rides', icon: Car, label: 'Courses', path: '/d/revenues' },
    { id: 'profile', icon: User, label: 'Profil', path: '/d/profile' },
  ];

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-[72px] bg-background/85 backdrop-blur-xl border-t border-border flex items-center justify-around px-2"
      style={{ zIndex: 1100 }}
      data-testid="driver-tab-bar"
    >
      {tabs.map(tab => {
        const Icon = tab.icon;
        const active = location.pathname === tab.path;
        return (
          <button
            key={tab.id}
            data-testid={`driver-tab-${tab.id}`}
            onClick={() => navigate(tab.path)}
            className="flex flex-col items-center gap-1 flex-1 py-2 transition-transform active:scale-95"
          >
            <Icon className={`w-6 h-6 ${active ? 'text-primary' : 'text-muted-foreground'}`} strokeWidth={active ? 2.5 : 2} />
            <span className={`text-[10px] font-semibold tracking-wide ${active ? 'text-primary' : 'text-muted-foreground'}`}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
};
