import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Zap, BadgeDollarSign, Smartphone, ArrowRight, Star, MapPin } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();
  const { t } = useApp();

  return (
    <div className="min-h-screen w-full bg-background text-foreground" data-testid="landing-page">
      {/* Nav */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border">
        <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-display font-bold tracking-tight">DRAVO</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Canada</span>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition">Fonctionnalités</a>
            <a href="#cities" className="hover:text-primary transition">Villes</a>
            <a href="#drivers" className="hover:text-primary transition">Devenir chauffeur</a>
            <button data-testid="nav-login-btn" onClick={() => navigate('/auth/phone')} className="px-5 py-2 rounded-full text-secondary border border-secondary hover:bg-secondary hover:text-secondary-foreground transition">
              {t('login')}
            </button>
            <button data-testid="nav-download-btn" onClick={() => navigate('/splash')} className="px-5 py-2 rounded-full bg-primary text-primary-foreground hover:opacity-90 transition">
              {t('download')}
            </button>
          </nav>
        </div>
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
          <div>© 2026 DRAVO Mobility Inc. · Montréal, QC</div>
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
