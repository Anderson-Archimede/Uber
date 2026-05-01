import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { DriverTabBar } from '../../components/DriverTabBar';
import { Star, DollarSign, Clock, Menu, TrendingUp } from 'lucide-react';

export default function DriverHome() {
  const navigate = useNavigate();
  const { t, driver } = useApp();
  const [online, setOnline] = useState(false);

  // Simulate ride request when going online
  useEffect(() => {
    if (online) {
      const tt = setTimeout(() => navigate('/d/request'), 4000);
      return () => clearTimeout(tt);
    }
  }, [online, navigate]);

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="driver-home-screen">
      <div className="absolute inset-0">
        <MapView center={[driver.lat, driver.lng]} zoom={13} driver={driver} />
      </div>

      <div className="absolute top-3 left-3 right-3 flex items-center justify-between" style={{ zIndex: 900 }}>
        <button data-testid="driver-menu" onClick={() => navigate('/d/drawer')} className="w-11 h-11 rounded-full bg-card border border-border shadow-md flex items-center justify-center active:scale-95 hover:border-primary transition">
          <Menu className="w-5 h-5" />
        </button>
        <div className="px-4 py-2 rounded-full bg-card/95 backdrop-blur border border-border shadow-md flex items-center gap-2">
          <Star className="w-4 h-4 fill-primary text-primary" />
          <span className="text-sm font-semibold">{driver.rating}</span>
          <span className="text-xs text-muted-foreground">· {driver.trips}</span>
        </div>
        <button data-testid="driver-revenues-btn" onClick={() => navigate('/d/revenues')} className="w-11 h-11 rounded-full bg-card border border-border shadow-md flex items-center justify-center">
          <TrendingUp className="w-5 h-5" />
        </button>
      </div>

      {/* Online toggle (large) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ zIndex: 900 }}>
        <button
          data-testid="online-toggle"
          onClick={() => setOnline(o => !o)}
          className={`w-32 h-32 rounded-full flex flex-col items-center justify-center text-white font-display font-bold transition-all duration-300 ${online ? 'bg-primary shadow-[0_0_40px_rgba(16,185,129,0.5)] sos-glow' : 'bg-foreground'}`}
          style={online ? { boxShadow: '0 0 0 0 rgba(16,185,129,0.7)' } : {}}
        >
          <span className="text-xs uppercase tracking-[0.2em] opacity-80">{online ? t('online') : t('offline')}</span>
          <span className="text-2xl mt-1">{online ? 'ON' : 'OFF'}</span>
        </button>
      </div>

      {/* Bottom info */}
      <div className="mt-auto bg-card rounded-t-3xl border-t border-border p-5 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] mb-[72px]" style={{ zIndex: 1000 }}>
        <div className="grid grid-cols-3 gap-2 mb-3">
          <Stat icon={DollarSign} value="$184" label={t('today_earnings')} />
          <Stat icon={Clock} value="6h 22" label="Connecté" />
          <Stat icon={TrendingUp} value="11" label="Courses" />
        </div>
        <div className="text-xs text-muted-foreground text-center">
          {online ? '🟢 Vous êtes en ligne. Recherche de courses...' : '⚫ Activez le mode en ligne pour recevoir des courses'}
        </div>
      </div>

      <DriverTabBar />
    </div>
  );
}

const Stat = ({ icon: Icon, value, label }) => (
  <div className="bg-muted rounded-2xl p-3 text-center">
    <Icon className="w-4 h-4 text-primary mx-auto mb-1" />
    <div className="font-display font-bold">{value}</div>
    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</div>
  </div>
);
