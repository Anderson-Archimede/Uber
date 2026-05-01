import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, Moon, Bell, Languages, Lock, Shield, ChevronRight, Home as HomeIcon } from 'lucide-react';

const Switch = ({ on, onChange, testid }) => (
  <button
    data-testid={testid}
    onClick={onChange}
    className={`relative w-11 h-6 rounded-full transition ${on ? 'bg-primary' : 'bg-muted-foreground/30'}`}
  >
    <span className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-5' : 'translate-x-0'}`} />
  </button>
);

export default function Settings() {
  const navigate = useNavigate();
  const { darkMode, toggleDark, language, toggleLanguage, notifications, setNotifications, t } = useApp();

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="settings-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="settings-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl flex-1">{t('settings')}</h2>
        <button data-testid="settings-home" onClick={() => navigate('/p/home')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center" title="Accueil">
          <HomeIcon className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 py-3 space-y-5">
        <Section title="Apparence">
          <ToggleRow icon={Moon} label={t('dark_mode')} on={darkMode} onChange={toggleDark} testid="settings-dark-toggle" />
          <SelectRow icon={Languages} label={t('language')} value={language === 'fr' ? 'Français' : 'English'} onClick={toggleLanguage} testid="settings-lang-toggle" />
        </Section>

        <Section title="Préférences">
          <ToggleRow icon={Bell} label={t('notifications')} on={notifications} onChange={() => setNotifications(n => !n)} testid="settings-notif-toggle" />
        </Section>

        <Section title="Compte">
          <NavRow icon={Lock} label={t('privacy')} testid="settings-privacy" />
          <NavRow icon={Shield} label={t('security')} testid="settings-security" />
        </Section>

        <div className="text-xs text-center text-muted-foreground pt-4">
          DRAVO v1.0 · Build 2026.01<br />Made in Montréal 🇨🇦
        </div>
      </div>
    </div>
  );
}

const Section = ({ title, children }) => (
  <div>
    <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-2 px-2">{title}</div>
    <div className="bg-card border border-border rounded-2xl divide-y divide-border overflow-hidden">{children}</div>
  </div>
);

const ToggleRow = ({ icon: Icon, label, on, onChange, testid }) => (
  <div className="flex items-center gap-3 px-4 py-3.5">
    <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center"><Icon className="w-4 h-4" /></div>
    <span className="flex-1 font-semibold text-sm">{label}</span>
    <Switch on={on} onChange={onChange} testid={testid} />
  </div>
);

const SelectRow = ({ icon: Icon, label, value, onClick, testid }) => (
  <button data-testid={testid} onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50">
    <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center"><Icon className="w-4 h-4" /></div>
    <span className="flex-1 text-left font-semibold text-sm">{label}</span>
    <span className="text-sm text-muted-foreground">{value}</span>
    <ChevronRight className="w-4 h-4 text-muted-foreground" />
  </button>
);

const NavRow = ({ icon: Icon, label, testid }) => (
  <button data-testid={testid} className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-muted/50">
    <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center"><Icon className="w-4 h-4" /></div>
    <span className="flex-1 text-left font-semibold text-sm">{label}</span>
    <ChevronRight className="w-4 h-4 text-muted-foreground" />
  </button>
);
