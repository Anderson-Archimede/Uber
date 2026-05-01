import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export default function DriverPending() {
  const navigate = useNavigate();
  const { t } = useApp();

  return (
    <div className="w-full h-full bg-background flex flex-col items-center justify-center px-7 text-center" data-testid="driver-pending-screen">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="w-24 h-24 rounded-full bg-secondary/15 flex items-center justify-center"
      >
        <Clock className="w-10 h-10 text-secondary" />
      </motion.div>
      <h1 className="font-display font-bold text-3xl mt-6 leading-tight">{t('pending_review')}</h1>
      <p className="text-muted-foreground mt-3 leading-relaxed">{t('pending_desc')}</p>

      <div className="mt-8 w-full bg-card border border-border rounded-2xl p-4 text-left text-sm space-y-2">
        <Step done label="Documents reçus" time="il y a 2 min" />
        <Step active label="Vérification en cours" time="en cours" />
        <Step label="Approbation finale" time="—" />
      </div>

      <button data-testid="pending-continue-btn" onClick={() => navigate('/d/home')} className="mt-8 w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95">
        Voir le tableau de bord (démo)
      </button>
      <button onClick={() => navigate('/')} className="mt-2 w-full py-3 text-sm text-muted-foreground">Retour à l'accueil</button>
    </div>
  );
}

const Step = ({ done, active, label, time }) => (
  <div className="flex items-center gap-3">
    <div className={`w-5 h-5 rounded-full flex items-center justify-center ${done ? 'bg-primary' : active ? 'bg-secondary animate-pulse' : 'bg-muted'}`}>
      {done && <span className="text-[10px] text-primary-foreground font-bold">✓</span>}
    </div>
    <span className={`flex-1 ${done ? 'font-semibold' : active ? 'font-semibold' : 'text-muted-foreground'}`}>{label}</span>
    <span className="text-xs text-muted-foreground">{time}</span>
  </div>
);
