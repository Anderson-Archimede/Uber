import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { Star, MapPin } from 'lucide-react';

export default function NewRideRequest() {
  const navigate = useNavigate();
  const { t } = useApp();
  const [count, setCount] = useState(15);

  useEffect(() => {
    if (count <= 0) {
      navigate('/d/home');
      return;
    }
    const id = setTimeout(() => setCount(c => c - 1), 1000);
    return () => clearTimeout(id);
  }, [count, navigate]);

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="new-request-screen">
      <motion.div initial={{ y: 100, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="flex-1 flex flex-col justify-end p-6">
        <div className="bg-card rounded-3xl border border-border p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs uppercase tracking-wider font-semibold text-primary">{t('new_ride')}</span>
            </div>
            <div className="text-xs text-muted-foreground">Auto-refus dans <span className="font-bold text-destructive">{count}s</span></div>
          </div>

          <div className="mt-4 flex items-start gap-3">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" alt="" className="w-12 h-12 rounded-full object-cover" />
            <div className="flex-1">
              <div className="font-bold">Alex Lavoie</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="w-3 h-3 fill-primary text-primary" /> 4.92
              </div>
            </div>
            <div className="text-right">
              <div className="font-display font-bold text-2xl">$19.50</div>
              <div className="text-xs text-muted-foreground">CAD · Confort</div>
            </div>
          </div>

          <div className="mt-5 bg-muted rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
              <div className="flex-1">
                <div className="text-xs text-muted-foreground">Récupération · 4 min</div>
                <div className="text-sm font-semibold">Plateau-Mont-Royal</div>
              </div>
            </div>
            <div className="ml-1 border-l-2 border-dashed border-border h-3" />
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 bg-secondary" />
              <div className="flex-1">
                <div className="text-xs text-muted-foreground">Destination · 16 min</div>
                <div className="text-sm font-semibold">Mont-Royal · Voie Camillien-Houde</div>
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
            <div className="bg-muted rounded-xl py-2">
              <div className="font-bold text-foreground">11.4 km</div>
              <div className="text-muted-foreground">Distance</div>
            </div>
            <div className="bg-muted rounded-xl py-2">
              <div className="font-bold text-foreground">28 min</div>
              <div className="text-muted-foreground">Durée</div>
            </div>
            <div className="bg-muted rounded-xl py-2">
              <div className="font-bold text-primary">+$2.80</div>
              <div className="text-muted-foreground">Bonus</div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            <button data-testid="decline-ride-btn" onClick={() => navigate('/d/home')} className="py-4 rounded-full border border-border font-semibold active:scale-95">
              {t('decline')}
            </button>
            <button data-testid="accept-ride-btn" onClick={() => navigate('/d/pickup')} className="py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95">
              {t('accept')}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
