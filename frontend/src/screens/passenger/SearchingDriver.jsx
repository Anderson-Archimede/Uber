import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function SearchingDriver() {
  const navigate = useNavigate();
  const { ride, t } = useApp();

  useEffect(() => {
    const tt = setTimeout(() => navigate('/p/driver-found'), 4000);
    return () => clearTimeout(tt);
  }, [navigate]);

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="searching-screen">
      <div className="absolute inset-0">
        <MapView center={[ride.pickup.lat, ride.pickup.lng]} zoom={14} pickup={ride.pickup} />
      </div>

      {/* Radar centered */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-32 h-32">
          <div className="radar-ring" />
          <div className="radar-ring delay-1" />
          <div className="radar-ring delay-2" />
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.4, repeat: Infinity }}
            className="absolute inset-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-primary shadow-[0_0_30px_rgba(16,185,129,0.6)] flex items-center justify-center"
          >
            <span className="text-2xl">🚗</span>
          </motion.div>
        </div>
      </div>

      {/* Bottom info */}
      <div className="mt-auto bg-card rounded-t-3xl border-t border-border p-6 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]" style={{ zIndex: 1000 }}>
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs uppercase tracking-wider font-semibold text-primary">Recherche en cours</span>
        </div>
        <h2 className="font-display font-bold text-2xl text-center leading-tight">{t('searching_driver')}</h2>
        <p className="text-sm text-muted-foreground text-center mt-2">{t('searching_desc')}</p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.2 }}
              className="h-1.5 rounded-full bg-primary"
            />
          ))}
        </div>

        <button
          data-testid="searching-cancel-btn"
          onClick={() => navigate('/p/home')}
          className="mt-5 w-full py-3 rounded-full border border-border text-foreground font-semibold flex items-center justify-center gap-2 active:scale-95"
        >
          <X className="w-4 h-4" /> {t('cancel')}
        </button>
      </div>
    </div>
  );
}
