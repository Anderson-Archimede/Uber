import React from 'react';
import { useLocation } from 'react-router-dom';
import { PhoneFrame } from './PhoneFrame';
import { useApp } from '../context/AppContext';
import { Moon, Sun, Languages } from 'lucide-react';

export const AppShell = ({ children }) => {
  const location = useLocation();
  const { darkMode, toggleDark, language, toggleLanguage } = useApp();
  const isDesktop = location.pathname === '/' || location.pathname.startsWith('/admin');
  const isLanding = location.pathname === '/';

  if (isDesktop) {
    return (
      <div className="min-h-screen w-full bg-background text-foreground" data-testid="desktop-shell">
        {!isLanding && (
          <div className="fixed top-4 right-4 z-50 flex gap-2">
            <button onClick={toggleLanguage} data-testid="lang-toggle" className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-card border border-border text-xs font-semibold uppercase tracking-wider hover:border-primary transition">
              <Languages className="w-3.5 h-3.5" /> {language.toUpperCase()}
            </button>
            <button onClick={toggleDark} data-testid="dark-toggle" className="p-2 rounded-full bg-card border border-border hover:border-primary transition">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        )}
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-zinc-100 via-zinc-50 to-zinc-200 dark:from-zinc-950 dark:via-zinc-900 dark:to-black flex items-center justify-center p-8 relative" data-testid="mobile-shell">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-40 dark:opacity-30 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(0,0,0,0.08) 1px, transparent 0)',
        backgroundSize: '24px 24px',
      }} />
      <div className="dark:hidden absolute inset-0 pointer-events-none" />

      {/* Brand corner */}
      <div className="hidden md:flex absolute top-8 left-8 flex-col gap-1 z-10">
        <div className="text-3xl font-display font-bold tracking-tight text-foreground">DRAVO</div>
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Mobility · Canada</div>
      </div>

      {/* Theme + lang controls */}
      <div className="absolute top-8 right-8 z-50 flex gap-2">
        <button onClick={toggleLanguage} data-testid="lang-toggle" className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-card border border-border text-xs font-semibold uppercase tracking-wider hover:border-primary transition shadow-sm">
          <Languages className="w-3.5 h-3.5" /> {language.toUpperCase()}
        </button>
        <button onClick={toggleDark} data-testid="dark-toggle" className="p-2 rounded-full bg-card border border-border hover:border-primary transition shadow-sm">
          {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      <PhoneFrame>{children}</PhoneFrame>

      {/* Help footer */}
      <div className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-muted-foreground tracking-wider uppercase">
        iPhone 14 Pro · 390 × 844
      </div>
    </div>
  );
};
