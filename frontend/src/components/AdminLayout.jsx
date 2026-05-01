import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, UserCheck, FileText, LogOut, Search, Map, Shield, CreditCard, MessageSquare } from 'lucide-react';

export const AdminLayout = ({ children, title, action }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const items = [
    { icon: LayoutDashboard, label: 'Tableau de bord', path: '/admin', testid: 'admin-nav-dashboard' },
    { icon: Map, label: 'Carte temps réel', path: '/admin/map', testid: 'admin-nav-map' },
    { icon: UserCheck, label: 'Validation chauffeurs', path: '/admin/drivers', testid: 'admin-nav-drivers' },
    { icon: MessageSquare, label: 'Tickets support', path: '/admin/tickets', testid: 'admin-nav-tickets' },
    { icon: CreditCard, label: 'Audit paiements', path: '/admin/payments', testid: 'admin-nav-payments' },
    { icon: Shield, label: 'Logs sécurité', path: '/admin/security', testid: 'admin-nav-security' },
    { icon: FileText, label: 'Audit logs', path: '/admin/audit', testid: 'admin-nav-audit' },
  ];

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      <aside className="w-64 border-r border-border flex flex-col">
        <div className="px-6 py-6 border-b border-border">
          <div className="text-2xl font-display font-bold tracking-tight">DRAVO</div>
          <div className="text-[10px] uppercase tracking-[0.2em] text-primary font-semibold mt-0.5">Admin Console</div>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {items.map(it => (
            <button
              key={it.path}
              data-testid={it.testid}
              onClick={() => navigate(it.path)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${location.pathname === it.path ? 'bg-foreground text-background' : 'hover:bg-muted text-muted-foreground'}`}
            >
              <it.icon className="w-4 h-4" />
              {it.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-border">
          <button data-testid="admin-logout" onClick={() => navigate('/')} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-destructive hover:bg-destructive/10">
            <LogOut className="w-4 h-4" /> Déconnexion
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 border-b border-border px-8 flex items-center justify-between flex-shrink-0">
          <h1 className="font-display font-bold text-2xl">{title}</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input data-testid="admin-search" placeholder="Rechercher…" className="pl-10 pr-4 py-2 rounded-full bg-muted text-sm w-64 focus:ring-2 focus:ring-primary focus:bg-card transition" />
            </div>
            {action}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-border">
              <div className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">A</div>
              <div className="text-sm font-semibold pr-1">Admin</div>
            </div>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-8">{children}</div>
      </main>
    </div>
  );
};
