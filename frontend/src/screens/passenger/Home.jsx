import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { TabBar } from '../../components/TabBar';
import { BottomSheet } from '../../components/BottomSheet';
import { Menu, Bell, Search, Home as HomeIcon, Briefcase, Star, MapPin } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  const { t, user, ride } = useApp();

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return t('good_morning');
    if (h < 18) return t('good_afternoon');
    return t('good_evening');
  };

  return (
    <div className="w-full h-full relative bg-background" data-testid="home-screen">
      {/* Map background */}
      <div className="absolute inset-0">
        <MapView center={[ride.pickup.lat, ride.pickup.lng]} pickup={ride.pickup} />
      </div>

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 px-5 pt-3 flex items-center justify-between" style={{ zIndex: 900 }}>
        <button data-testid="menu-btn" onClick={() => navigate('/p/drawer')} className="w-11 h-11 rounded-full bg-card border border-border shadow-md flex items-center justify-center active:scale-95">
          <Menu className="w-5 h-5" />
        </button>
        <div className="px-4 py-2 rounded-full bg-card/95 backdrop-blur border border-border shadow-md">
          <span className="text-xs font-semibold tracking-wide flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-primary" /> Montréal</span>
        </div>
        <button data-testid="notifications-btn" className="w-11 h-11 rounded-full bg-card border border-border shadow-md flex items-center justify-center active:scale-95 relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-destructive" />
        </button>
      </div>

      {/* Bottom sheet */}
      <BottomSheet defaultState="half">
        {({ state }) => (
          <div className="space-y-4">
            <div>
              <div className="text-xs uppercase tracking-wider text-muted-foreground">{greeting()}{user.firstName ? ',' : ''}</div>
              <div className="font-display font-bold text-2xl mt-0.5">{user.firstName ? `${user.firstName}` : 'Bienvenue'} 👋</div>
            </div>

            {/* Where to */}
            <button
              data-testid="where-to-btn"
              onClick={() => navigate('/p/search')}
              className="w-full flex items-center gap-3 px-4 py-4 rounded-2xl bg-muted hover:bg-accent transition text-left"
            >
              <Search className="w-5 h-5 text-muted-foreground" />
              <span className="text-foreground font-semibold">{t('where_to')}</span>
              <span className="ml-auto text-xs text-muted-foreground">Maintenant ⌄</span>
            </button>

            {/* Shortcuts */}
            <div className="grid grid-cols-3 gap-2">
              <Shortcut testid="shortcut-home" icon={HomeIcon} label={t('home_shortcut')} onClick={() => { navigate('/p/search?dest=home'); }} />
              <Shortcut testid="shortcut-work" icon={Briefcase} label={t('work_shortcut')} onClick={() => navigate('/p/search?dest=work')} />
              <Shortcut testid="shortcut-fav" icon={Star} label={t('favorites')} onClick={() => navigate('/p/search?dest=fav')} />
            </div>

            {state === 'expanded' && (
              <div className="pt-2">
                <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Suggestions près de vous</div>
                {[
                  { name: 'Aéroport Montréal-Trudeau', dist: '14 km', icon: '✈️' },
                  { name: 'Centre Bell', dist: '3.2 km', icon: '🏟️' },
                  { name: 'Vieux-Port de Montréal', dist: '4.8 km', icon: '⚓' },
                ].map((s, i) => (
                  <button key={i} className="w-full flex items-center gap-3 py-3 border-b border-border text-left hover:bg-muted px-2 rounded-xl">
                    <span className="text-xl">{s.icon}</span>
                    <div className="flex-1">
                      <div className="font-semibold text-sm">{s.name}</div>
                      <div className="text-xs text-muted-foreground">{s.dist}</div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </BottomSheet>

      <TabBar />
    </div>
  );
}

const Shortcut = ({ testid, icon: Icon, label, onClick }) => (
  <button onClick={onClick} data-testid={testid} className="flex flex-col items-center gap-1.5 py-3 rounded-2xl bg-card border border-border hover:border-primary transition active:scale-95">
    <Icon className="w-5 h-5 text-foreground" />
    <span className="text-xs font-semibold">{label}</span>
  </button>
);
