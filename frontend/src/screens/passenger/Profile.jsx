import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { TabBar } from '../../components/TabBar';
import { ChevronLeft, Edit3, Star, Award, Shield, ChevronRight } from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();
  const { user, t } = useApp();

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="profile-screen">
      <div className="px-5 pt-3 pb-2 flex items-center justify-between">
        <button data-testid="profile-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button data-testid="profile-edit" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <Edit3 className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-5 pb-24">
        <div className="flex flex-col items-center pt-3 pb-6">
          <img src={user.avatar} alt="" className="w-24 h-24 rounded-full object-cover border-4 border-primary/20" />
          <div className="font-display font-bold text-2xl mt-3">{user.firstName || 'Alex'} {user.lastName || 'Lavoie'}</div>
          <div className="text-sm text-muted-foreground">{user.email || 'alex@dravo.ca'}</div>
          <div className="flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-primary" /> {user.rating} · Membre depuis {user.joinedAt}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          <Stat value="142" label="Courses" />
          <Stat value="$2,840" label="Économisé" />
          <Stat value="98%" label="À temps" />
        </div>

        <div className="space-y-2">
          <Row testid="profile-payments" icon={Shield} label="Mode de paiement" value="Visa ···· 4242" onClick={() => navigate('/p/payments')} />
          <Row testid="profile-rewards" icon={Award} label="Récompenses" value="320 pts" onClick={() => {}} />
          <Row testid="profile-settings" icon={Edit3} label={t('settings')} onClick={() => navigate('/p/settings')} />
        </div>
      </div>

      <TabBar />
    </div>
  );
}

const Stat = ({ value, label }) => (
  <div className="bg-card border border-border rounded-2xl p-3 text-center">
    <div className="font-display font-bold text-xl">{value}</div>
    <div className="text-[10px] uppercase tracking-wider text-muted-foreground mt-0.5">{label}</div>
  </div>
);

const Row = ({ testid, icon: Icon, label, value, onClick }) => (
  <button data-testid={testid} onClick={onClick} className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-card border border-border hover:border-primary transition">
    <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
      <Icon className="w-4 h-4" />
    </div>
    <span className="flex-1 text-left font-semibold text-sm">{label}</span>
    {value && <span className="text-xs text-muted-foreground">{value}</span>}
    <ChevronRight className="w-4 h-4 text-muted-foreground" />
  </button>
);
