import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { DriverTabBar } from '../../components/DriverTabBar';
import { ChevronLeft, Star, Car, DollarSign, Award, Shield, FileText, ChevronRight, Phone, Mail } from 'lucide-react';

export default function DriverProfile() {
  const navigate = useNavigate();
  const { driver } = useApp();

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="driver-profile-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="driver-profile-back" onClick={() => navigate('/d/home')} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl">Mon profil</h2>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-[88px]">
        {/* Hero */}
        <div className="mx-5 mt-2 bg-gradient-to-br from-primary to-secondary rounded-3xl p-5 text-primary-foreground">
          <div className="flex items-center gap-4">
            <img src={driver.avatar} alt="" className="w-20 h-20 rounded-full object-cover border-4 border-white/30" />
            <div className="flex-1 min-w-0">
              <div className="font-display font-bold text-xl truncate">{driver.name}</div>
              <div className="flex items-center gap-1.5 text-sm mt-0.5">
                <Star className="w-3.5 h-3.5 fill-white" /> {driver.rating} · {driver.trips} courses
              </div>
              <div className="text-[11px] uppercase tracking-wider opacity-80 mt-1">Chauffeur Premium · Membre depuis 2023</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-4">
            <Stat icon={DollarSign} v="$184" l="Aujourd'hui" />
            <Stat icon={Car} v="11" l="Courses" />
            <Stat icon={Award} v="98%" l="Acceptation" />
          </div>
        </div>

        {/* Vehicle */}
        <div className="mx-5 mt-4 bg-card border border-border rounded-2xl p-4">
          <div className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-2">Véhicule</div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center">
              <Car className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <div className="font-display font-bold">{driver.car}</div>
              <div className="text-xs text-muted-foreground">{driver.color} · Plaque {driver.plate}</div>
            </div>
            <div className="px-2 py-1 rounded-md bg-foreground text-background text-xs font-mono font-bold">{driver.plate}</div>
          </div>
        </div>

        {/* Contact */}
        <div className="mx-5 mt-3 bg-card border border-border rounded-2xl">
          <Row icon={Phone} label="+1 514 555 0123" sub="Téléphone" />
          <Row icon={Mail} label="marc.tremblay@dravo.ca" sub="Courriel" />
        </div>

        {/* Verification */}
        <div className="mx-5 mt-3 bg-primary/5 border border-primary/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 text-primary mb-1.5">
            <Shield className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Compte 100% vérifié</span>
          </div>
          <div className="text-xs text-muted-foreground leading-relaxed">
            Permis · Assurance · Immatriculation · Antécédents · Photo. Votre profil respecte les normes CTQ/MTQ.
          </div>
        </div>

        {/* Menu */}
        <div className="mx-5 mt-3 mb-3 bg-card border border-border rounded-2xl divide-y divide-border">
          <NavRow testid="profile-docs" label="Mes documents" icon={FileText} onClick={() => navigate('/d/docs')} />
          <NavRow testid="profile-revenues" label="Mes revenus" icon={DollarSign} onClick={() => navigate('/d/revenues')} />
          <NavRow testid="profile-settings" label="Paramètres" icon={Shield} onClick={() => navigate('/p/settings')} />
        </div>
      </div>

      <DriverTabBar />
    </div>
  );
}

const Stat = ({ icon: Icon, v, l }) => (
  <div className="bg-white/15 backdrop-blur rounded-xl p-2 text-center">
    <Icon className="w-3.5 h-3.5 mx-auto mb-1 opacity-80" />
    <div className="font-display font-bold text-base">{v}</div>
    <div className="text-[9px] uppercase tracking-wider opacity-80">{l}</div>
  </div>
);

const Row = ({ icon: Icon, label, sub }) => (
  <div className="flex items-center gap-3 p-4 border-b border-border last:border-0">
    <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
      <Icon className="w-4 h-4" />
    </div>
    <div className="flex-1">
      <div className="text-sm font-semibold">{label}</div>
      <div className="text-[11px] text-muted-foreground">{sub}</div>
    </div>
  </div>
);

const NavRow = ({ testid, label, icon: Icon, onClick }) => (
  <button data-testid={testid} onClick={onClick} className="w-full flex items-center gap-3 p-4 hover:bg-muted transition text-left">
    <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
      <Icon className="w-4 h-4" />
    </div>
    <span className="flex-1 text-sm font-semibold">{label}</span>
    <ChevronRight className="w-4 h-4 text-muted-foreground" />
  </button>
);
