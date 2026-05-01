import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, UserCheck, FileText, LogOut, Search, Map, Shield, CreditCard, MessageSquare, Bell, Zap, ChevronDown, Command, Moon, Sun, Languages, Users, Car } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AdminLayout = ({ children, title, subtitle, action }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { darkMode, toggleDark, language, toggleLanguage } = useApp();
  const [profileOpen, setProfileOpen] = useState(false);

  const navSections = [
    {
      title: 'Opérations',
      items: [
        { icon: LayoutDashboard, label: 'Tableau de bord', path: '/admin', testid: 'admin-nav-dashboard' },
        { icon: Map, label: 'Carte temps réel', path: '/admin/map', testid: 'admin-nav-map', badge: 'Live' },
        { icon: Car, label: 'Gestion courses', path: '/admin/rides', testid: 'admin-nav-rides', badge: '4' },
        { icon: Users, label: 'Gestion utilisateurs', path: '/admin/users', testid: 'admin-nav-users' },
        { icon: UserCheck, label: 'Validation chauffeurs', path: '/admin/drivers', testid: 'admin-nav-drivers', badge: '4' },
        { icon: MessageSquare, label: 'Tickets support', path: '/admin/tickets', testid: 'admin-nav-tickets', badge: '3' },
      ],
    },
    {
      title: 'Finances & Sécurité',
      items: [
        { icon: CreditCard, label: 'Audit paiements', path: '/admin/payments', testid: 'admin-nav-payments' },
        { icon: Shield, label: 'Logs sécurité', path: '/admin/security', testid: 'admin-nav-security' },
        { icon: FileText, label: 'Audit logs', path: '/admin/audit', testid: 'admin-nav-audit' },
      ],
    },
  ];

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* Modernized sidebar */}
      <aside className="w-64 border-r border-border flex flex-col bg-gradient-to-b from-background to-muted/30">
        {/* Brand */}
        <div className="px-5 py-5 border-b border-border">
          <button onClick={() => navigate('/')} className="flex items-center gap-2.5 active:scale-95 transition" data-testid="admin-logo-btn">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/25">
              <Zap className="w-5 h-5 text-primary-foreground" fill="currentColor" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold tracking-tight text-primary leading-none">DRAVO</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground leading-tight mt-0.5">Admin Console</span>
            </div>
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-6 overflow-y-auto">
          {navSections.map((section, si) => (
            <div key={si}>
              <div className="px-3 mb-2 text-[10px] uppercase tracking-[0.15em] font-bold text-muted-foreground">{section.title}</div>
              <div className="space-y-0.5">
                {section.items.map(it => {
                  const active = location.pathname === it.path;
                  return (
                    <button
                      key={it.path}
                      data-testid={it.testid}
                      onClick={() => navigate(it.path)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition group relative ${active ? 'bg-foreground text-background' : 'hover:bg-muted text-muted-foreground hover:text-foreground'}`}
                    >
                      <it.icon className="w-4 h-4" strokeWidth={active ? 2.5 : 2} />
                      <span className="flex-1 text-left">{it.label}</span>
                      {it.badge && (
                        <span className={`px-1.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${it.badge === 'Live' ? 'bg-primary/20 text-primary' : active ? 'bg-background/20 text-background' : 'bg-primary text-primary-foreground'}`}>
                          {it.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* System status */}
        <div className="mx-3 mb-3 p-3 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-2 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            <span className="font-semibold">Tous systèmes OK</span>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            <Dot label="API" ok />
            <Dot label="DB" ok />
            <Dot label="WS" ok />
          </div>
        </div>

        {/* Logout */}
        <div className="p-3 border-t border-border">
          <button data-testid="admin-logout" onClick={() => navigate('/')} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold text-destructive hover:bg-destructive/10 transition">
            <LogOut className="w-4 h-4" /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Modernized header */}
        <header className="h-16 border-b border-border px-6 lg:px-8 flex items-center justify-between flex-shrink-0 bg-background/80 backdrop-blur-xl">
          <div className="flex items-center gap-4 min-w-0">
            <div className="min-w-0">
              <h1 className="font-display font-bold text-xl lg:text-2xl tracking-tight truncate">{title}</h1>
              {subtitle && <div className="text-xs text-muted-foreground truncate">{subtitle}</div>}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Search with cmdk hint */}
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <input data-testid="admin-search" placeholder="Rechercher…" className="pl-9 pr-14 py-2 rounded-full bg-muted text-sm w-64 focus:ring-2 focus:ring-primary focus:bg-card transition border border-transparent focus:border-border" />
              <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-card border border-border text-[10px] font-mono text-muted-foreground">
                <Command className="w-2.5 h-2.5" />K
              </kbd>
            </div>

            {action}

            <button onClick={toggleLanguage} data-testid="admin-lang-toggle" className="hidden md:flex items-center gap-1 px-3 py-2 rounded-full border border-border hover:border-primary transition text-xs font-semibold uppercase tracking-wider">
              <Languages className="w-3 h-3" /> {language.toUpperCase()}
            </button>

            <button onClick={toggleDark} data-testid="admin-dark-toggle" className="w-9 h-9 rounded-full border border-border hover:border-primary transition flex items-center justify-center">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button data-testid="notif-bell" className="relative w-9 h-9 rounded-full border border-border hover:border-primary transition flex items-center justify-center">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
            </button>

            {/* Profile pill */}
            <div className="relative">
              <button onClick={() => setProfileOpen(o => !o)} data-testid="admin-profile-btn" className="flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border border-border hover:border-primary transition">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground flex items-center justify-center text-xs font-bold">A</div>
                <div className="hidden md:block text-left">
                  <div className="text-xs font-bold leading-none">Admin</div>
                  <div className="text-[10px] text-muted-foreground leading-none mt-0.5">admin@dravo.ca</div>
                </div>
                <ChevronDown className={`w-3 h-3 text-muted-foreground transition ${profileOpen ? 'rotate-180' : ''}`} />
              </button>
              {profileOpen && (
                <div className="absolute top-full right-0 mt-2 w-56 bg-card border border-border rounded-2xl shadow-xl overflow-hidden z-50" data-testid="profile-dropdown">
                  <div className="p-4 border-b border-border">
                    <div className="font-bold text-sm">Admin Principal</div>
                    <div className="text-xs text-muted-foreground">admin@dravo.ca</div>
                    <div className="mt-2 flex items-center gap-1.5 text-[10px] font-semibold text-primary">
                      <Shield className="w-3 h-3" /> Accès complet · MFA actif
                    </div>
                  </div>
                  <div className="p-1">
                    <button className="w-full px-3 py-2 rounded-xl text-sm text-left hover:bg-muted">Mon profil</button>
                    <button className="w-full px-3 py-2 rounded-xl text-sm text-left hover:bg-muted">Paramètres</button>
                    <button onClick={() => navigate('/')} className="w-full px-3 py-2 rounded-xl text-sm text-left text-destructive hover:bg-destructive/10">Se déconnecter</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
};

const Dot = ({ label, ok }) => (
  <div className="flex items-center gap-1 text-[10px]">
    <span className={`w-1 h-1 rounded-full ${ok ? 'bg-primary' : 'bg-destructive'}`} />
    <span className="text-muted-foreground font-mono">{label}</span>
  </div>
);
