import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Zap, BadgeDollarSign, Smartphone, ArrowRight, Star, MapPin, Menu, X, Moon, Sun, Languages } from 'lucide-react';

const CITIES = [
  { name: 'Montréal', prov: 'Québec', img: 'https://images.unsplash.com/photo-1519178614-68673b201f36?w=600&q=80', drivers: 2840, status: 'live' },
  { name: 'Toronto', prov: 'Ontario', img: 'https://images.unsplash.com/photo-1517090504586-fde19ea6066f?w=600&q=80', drivers: 4120, status: 'live' },
  { name: 'Vancouver', prov: 'B.-C.', img: 'https://images.unsplash.com/photo-1559511260-66a654ae982a?w=600&q=80', drivers: 1980, status: 'live' },
  { name: 'Québec', prov: 'Québec', img: 'https://images.unsplash.com/photo-1519832979-6fa011b87667?w=600&q=80', drivers: 740, status: 'live' },
  { name: 'Ottawa', prov: 'Ontario', img: 'https://images.unsplash.com/photo-1565876427310-71a4500ea814?w=600&q=80', drivers: 880, status: 'live' },
  { name: 'Calgary', prov: 'Alberta', img: 'https://images.unsplash.com/photo-1558584673-c834fb1cc3ca?w=600&q=80', drivers: 1240, status: 'live' },
  { name: 'Edmonton', prov: 'Alberta', img: 'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=600&q=80', drivers: 920, status: 'live' },
  { name: 'Winnipeg', prov: 'Manitoba', img: 'https://images.unsplash.com/photo-1593691509543-c55fb32e3b1b?w=600&q=80', drivers: 540, status: 'live' },
  { name: 'Halifax', prov: 'N.-É.', img: 'https://images.unsplash.com/photo-1569696251872-5dcf39dcc60e?w=600&q=80', drivers: 410, status: 'live' },
  { name: 'Gatineau', prov: 'Québec', img: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?w=600&q=80', drivers: 320, status: 'live' },
  { name: 'Sherbrooke', prov: 'Québec', img: 'https://images.unsplash.com/photo-1565717893783-32932d82e11e?w=600&q=80', drivers: 220, status: 'soon' },
  { name: 'Trois-Rivières', prov: 'Québec', img: 'https://images.unsplash.com/photo-1514905552197-0610a4d8fd73?w=600&q=80', drivers: 180, status: 'soon' },
];

export default function Landing() {
  const navigate = useNavigate();
  const { t, darkMode, toggleDark, language, toggleLanguage } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-background text-foreground" data-testid="landing-page">
      {/* Modernized Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/75 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-[72px] flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-2 active:scale-95 transition" data-testid="logo-btn">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/25">
              <Zap className="w-5 h-5 text-primary-foreground" fill="currentColor" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-display font-bold tracking-tight text-primary leading-none">DRAVO</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground leading-tight">Mobility · CA</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 bg-muted/40 rounded-full px-1 py-1 border border-border/60" data-testid="main-nav">
            {[
              { label: 'Fonctionnalités', href: '#features' },
              { label: 'Villes', href: '#cities', testid: 'nav-cities' },
              { label: 'Chauffeurs', href: '#drivers' },
              { label: 'Sécurité', href: '#safety' },
            ].map((l, i) => (
              <a key={i} data-testid={l.testid} href={l.href} className="px-4 py-2 rounded-full text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-card transition">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <button onClick={toggleLanguage} data-testid="nav-lang" className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-full border border-border text-xs font-semibold uppercase tracking-wider hover:border-primary transition">
              <Languages className="w-3.5 h-3.5" /> {language.toUpperCase()}
            </button>
            <button onClick={toggleDark} data-testid="nav-dark" className="hidden md:flex w-9 h-9 rounded-full border border-border items-center justify-center hover:border-primary transition">
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button data-testid="nav-login-btn" onClick={() => navigate('/auth/phone')} className="hidden sm:flex px-5 py-2 rounded-full text-sm font-semibold border border-border hover:border-primary hover:text-primary transition">
              {t('login')}
            </button>
            <button data-testid="nav-download-btn" onClick={() => navigate('/splash')} className="hidden sm:flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:opacity-90 transition shadow-lg shadow-primary/20">
              <Smartphone className="w-3.5 h-3.5" /> {t('download')}
            </button>
            {/* Mobile hamburger */}
            <button onClick={() => setMenuOpen(o => !o)} data-testid="mobile-menu-btn" className="lg:hidden w-10 h-10 rounded-full bg-muted flex items-center justify-center">
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-border bg-background/95 backdrop-blur-xl" data-testid="mobile-menu">
            <nav className="px-6 py-4 flex flex-col gap-1">
              {[
                { label: 'Fonctionnalités', href: '#features' },
                { label: 'Villes', href: '#cities' },
                { label: 'Chauffeurs', href: '#drivers' },
                { label: 'Sécurité', href: '#safety' },
              ].map((l, i) => (
                <a key={i} href={l.href} onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-xl text-sm font-semibold hover:bg-muted transition">
                  {l.label}
                </a>
              ))}
              <div className="pt-2 mt-2 border-t border-border flex gap-2">
                <button onClick={() => navigate('/auth/phone')} className="flex-1 px-4 py-2.5 rounded-full text-sm font-semibold border border-border">{t('login')}</button>
                <button onClick={() => navigate('/splash')} className="flex-1 px-4 py-2.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground">{t('download')}</button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Nouveau · Lancement Montréal
            </div>
            <h1 className="font-display font-bold text-[64px] lg:text-[88px] leading-[0.95] tracking-tight">
              La mobilité<br/>urbaine,<br/>
              <span className="text-primary">repensée.</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              {t('landing_subtitle')}
            </p>
            <div className="flex flex-wrap gap-3">
              <button data-testid="hero-download-btn" onClick={() => navigate('/splash')} className="group flex items-center gap-2 px-7 py-4 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 active:scale-95 transition">
                <Smartphone className="w-5 h-5" />
                {t('download')}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
              </button>
              <button data-testid="hero-login-btn" onClick={() => navigate('/auth/phone')} className="px-7 py-4 rounded-full border border-border font-semibold hover:border-primary transition">
                {t('login')}
              </button>
            </div>
            <div className="flex items-center gap-8 pt-6">
              <div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-bold">4.9</span>
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">App Store</div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <div className="font-bold">2.4M+</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Courses/mois</div>
              </div>
              <div className="h-10 w-px bg-border" />
              <div>
                <div className="font-bold">12 villes</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider">Au Canada</div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border border-border shadow-2xl">
              <img src="https://images.unsplash.com/photo-1774783942639-5bf153b43696?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjY2NzF8MHwxfHNlYXJjaHwzfHx0b3JvbnRvJTIwY2l0eSUyMHNreWxpbmUlMjBkYXdufGVufDB8fHx8MTc3NzYyMDU0MHww&ixlib=rb-4.1.0&q=85" alt="Toronto skyline" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-semibold">Toronto, ON</span>
                </div>
                <div className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">Live</div>
              </div>
            </div>
            {/* floating card */}
            <div className="absolute -bottom-8 -left-8 bg-card border border-border rounded-2xl p-4 shadow-xl flex items-center gap-3 w-64">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">ETA moyen</div>
                <div className="font-display font-bold text-xl">3 min 42 s</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-8 py-24">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: ShieldCheck, title: t('feature_safe'), desc: t('feature_safe_desc') },
              { icon: Zap, title: t('feature_fast'), desc: t('feature_fast_desc') },
              { icon: BadgeDollarSign, title: t('feature_fair'), desc: t('feature_fair_desc') },
            ].map((f, i) => (
              <div key={i} className="bg-card border border-border rounded-3xl p-8 hover:border-primary transition group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition">
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl mb-3">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cities */}
      <section id="cities" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-3">Présence canadienne</div>
              <h2 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">12 villes · {CITIES.reduce((s, c) => s + c.drivers, 0).toLocaleString('fr-CA')} chauffeurs</h2>
              <p className="text-muted-foreground mt-3 max-w-xl">De l'Atlantique au Pacifique, DRAVO opère dans les plus grandes métropoles du Canada.</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> Actif</span>
              <span className="flex items-center gap-1.5 ml-3"><span className="w-2 h-2 rounded-full bg-secondary" /> Bientôt</span>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CITIES.map((c, i) => (
              <button
                key={i}
                data-testid={`city-${c.name.toLowerCase().replace(/[^a-z]/g, '')}`}
                onClick={() => navigate('/splash')}
                className="group relative aspect-[4/5] rounded-3xl overflow-hidden border border-border hover:border-primary active:scale-[0.98] transition text-left"
              >
                <img src={c.img} alt={c.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition duration-500" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1514905552197-0610a4d8fd73?w=600&q=80'; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                <div className="absolute top-3 right-3">
                  <span className={`px-2 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${c.status === 'live' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                    {c.status === 'live' ? 'Live' : 'Bientôt'}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                  <div className="font-display font-bold text-xl leading-none">{c.name}</div>
                  <div className="text-xs opacity-80 mt-1">{c.prov}</div>
                  <div className="mt-3 flex items-center gap-1.5 text-[11px] font-semibold">
                    <MapPin className="w-3 h-3" /> {c.drivers.toLocaleString('fr-CA')} chauffeurs
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-10 bg-card border border-border rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <div className="font-display font-bold text-xl">Votre ville n'est pas encore là ?</div>
              <div className="text-sm text-muted-foreground mt-1">Rejoignez la liste d'attente — nous vous notifions au lancement.</div>
            </div>
            <button data-testid="city-waitlist-btn" className="px-6 py-3 rounded-full bg-foreground text-background font-semibold hover:opacity-90 active:scale-95 transition">
              Rejoindre la liste
            </button>
          </div>
        </div>
      </section>

      {/* Driver CTA */}
      <section id="drivers" className="border-t border-border">
        <div className="max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-4">Devenir chauffeur</div>
            <h2 className="font-display font-bold text-5xl mb-6 tracking-tight">Conduisez. Gagnez. Sur vos termes.</h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">Validation en 24-48h. Paiement hebdomadaire. Support 24/7.</p>
            <button data-testid="driver-cta-btn" onClick={() => navigate('/d')} className="px-7 py-4 rounded-full bg-foreground text-background font-semibold hover:opacity-90 transition flex items-center gap-2">
              Postuler maintenant <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="bg-card border border-border rounded-3xl p-8">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-4xl font-display font-bold text-primary">$28</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">CAD/heure (moy.)</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold">85%</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Du tarif au chauffeur</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold">24h</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Validation</div>
              </div>
              <div>
                <div className="text-4xl font-display font-bold">0$</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">Frais d'inscription</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Admin teaser */}
      <section className="border-t border-border bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-8 py-16 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-primary font-semibold mb-2">Console admin</div>
            <h3 className="font-display font-bold text-3xl">Pilotez votre flotte avec précision.</h3>
          </div>
          <button data-testid="admin-cta-btn" onClick={() => navigate('/admin')} className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold hover:opacity-90 transition">
            Ouvrir le tableau de bord
          </button>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="text-lg font-display font-bold text-primary">DRAVO</span>
            <span>· © 2026 Mobility Inc. · Montréal, QC</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition">Confidentialité</a>
            <a href="#" className="hover:text-foreground transition">Conditions</a>
            <a href="#" className="hover:text-foreground transition">Sécurité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
