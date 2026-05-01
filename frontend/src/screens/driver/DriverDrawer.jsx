import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { X, User, Car, DollarSign, FileText, Settings as SettingsIcon, HelpCircle, LogOut, Star, ChevronRight, UserCheck } from 'lucide-react';

export default function DriverDrawer() {
  const navigate = useNavigate();
  const { driver, t } = useApp();

  const items = [
    { icon: User, label: 'Mon profil', path: '/d/profile', testid: 'd-drawer-profile' },
    { icon: DollarSign, label: 'Revenus', path: '/d/revenues', testid: 'd-drawer-revenues' },
    { icon: Car, label: 'Mes courses', path: '/d/revenues', testid: 'd-drawer-rides' },
    { icon: FileText, label: 'Mes documents', path: '/d/docs', testid: 'd-drawer-docs' },
    { icon: SettingsIcon, label: t('settings'), path: '/p/settings', testid: 'd-drawer-settings' },
    { icon: HelpCircle, label: t('support'), path: '/p/support', testid: 'd-drawer-support' },
    { icon: UserCheck, label: 'Mode passager', path: '/p/home', testid: 'd-drawer-passenger-mode' },
  ];

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="driver-drawer-screen">
      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col h-full"
      >
        <div className="px-6 pt-4 pb-6 flex items-center justify-between">
          <button data-testid="d-drawer-close" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
          <div className="px-3 py-1.5 rounded-full bg-primary/15 text-primary text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
            <Car className="w-3 h-3" /> Mode chauffeur
          </div>
        </div>

        <div className="px-6 pb-6 flex items-center gap-4 border-b border-border">
          <img src={driver.avatar} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-primary" />
          <div className="flex-1">
            <div className="font-display font-bold text-xl">{driver.name}</div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-0.5">
              <Star className="w-3.5 h-3.5 fill-primary text-primary" /> {driver.rating} · {driver.trips} courses
            </div>
            <div className="text-[11px] text-muted-foreground mt-0.5">{driver.car} · {driver.plate}</div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar py-2">
          {items.map((it, i) => (
            <button
              key={i}
              data-testid={it.testid}
              onClick={() => navigate(it.path)}
              className="w-full flex items-center gap-4 px-6 py-4 hover:bg-muted transition"
            >
              <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center">
                <it.icon className="w-5 h-5" />
              </div>
              <span className="flex-1 text-left font-semibold">{it.label}</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          ))}
        </div>

        <div className="border-t border-border px-6 py-4">
          <button data-testid="d-drawer-logout" onClick={() => navigate('/')} className="w-full flex items-center gap-3 py-3 text-destructive font-semibold">
            <LogOut className="w-5 h-5" /> {t('logout')}
          </button>
          <div className="text-xs text-muted-foreground mt-2 text-center">DRAVO Driver v1.0 · Build 2026.01</div>
        </div>
      </motion.div>
    </div>
  );
}
