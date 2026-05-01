import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { BottomSheet } from '../../components/BottomSheet';
import { Star, Phone, MessageSquare, Share2, Shield, Car } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RideInProgress() {
  const navigate = useNavigate();
  const { driver, ride, t } = useApp();
  const [sosOpen, setSosOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  // Simulate driver moving along route
  const [drvPos, setDrvPos] = useState({ lat: driver.lat, lng: driver.lng });

  useEffect(() => {
    const total = 50; // steps
    const dest = ride.destination;
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      const r = step / total;
      setProgress(Math.min(100, r * 100));
      setDrvPos({
        lat: ride.pickup.lat + (dest.lat - ride.pickup.lat) * r,
        lng: ride.pickup.lng + (dest.lng - ride.pickup.lng) * r,
      });
      if (step >= total) {
        clearInterval(interval);
        setTimeout(() => navigate('/p/complete'), 800);
      }
    }, 350);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="ride-progress-screen">
      <div className="absolute inset-0">
        <MapView center={[drvPos.lat, drvPos.lng]} zoom={13} pickup={ride.pickup} destination={ride.destination} driver={drvPos} showRoute />
      </div>

      {/* Top status pill */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2" style={{ zIndex: 900 }}>
        <div className="px-5 py-2 rounded-full bg-card/95 backdrop-blur border border-border shadow-md flex items-center gap-2">
          <Car className="w-4 h-4 text-primary" />
          <span className="text-sm font-semibold">{t('in_progress')} · ETA {Math.max(1, Math.round((100 - progress) / 8))} min</span>
        </div>
      </div>

      {/* SOS button */}
      <button
        data-testid="sos-btn"
        onClick={() => setSosOpen(true)}
        style={{ zIndex: 900 }}
        className="absolute top-3 right-3 w-12 h-12 rounded-full bg-destructive text-destructive-foreground font-bold sos-glow flex items-center justify-center"
      >
        SOS
      </button>

      <BottomSheet defaultState="half">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src={driver.avatar} className="w-12 h-12 rounded-full object-cover border-2 border-primary" alt="" />
            <div className="flex-1">
              <div className="font-display font-bold">{driver.name}</div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Star className="w-3 h-3 fill-primary text-primary" /> {driver.rating} · {driver.car}
              </div>
            </div>
            <div className="px-2 py-1 rounded-md bg-foreground text-background text-xs font-mono font-bold">{driver.plate}</div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{ride.pickup.label || 'Départ'}</span>
              <span>{ride.destination.label}</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <motion.div className="h-full bg-primary" animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Action testid="call-driver" icon={Phone} label={t('contact_driver')} onClick={() => {}} />
            <Action testid="msg-driver" icon={MessageSquare} label={t('message_driver')} onClick={() => navigate('/p/chat')} />
            <Action testid="share-trip" icon={Share2} label={t('share_trip')} onClick={() => {}} />
          </div>

          <div className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-primary/10 text-primary text-xs font-semibold">
            <Shield className="w-4 h-4" /> Trajet partagé en temps réel avec vos contacts d'urgence
          </div>
        </div>
      </BottomSheet>

      <AnimatePresence>
        {sosOpen && <SOSModal onClose={() => setSosOpen(false)} onContinue={() => navigate('/p/complete')} t={t} />}
      </AnimatePresence>
    </div>
  );
}

const Action = ({ testid, icon: Icon, label, onClick }) => (
  <button data-testid={testid} onClick={onClick} className="flex flex-col items-center gap-1.5 py-3 rounded-2xl bg-muted active:scale-95 transition">
    <Icon className="w-5 h-5 text-foreground" />
    <span className="text-[11px] font-semibold">{label}</span>
  </button>
);

const SOSModal = ({ onClose, onContinue, t }) => {
  const [count, setCount] = useState(5);
  useEffect(() => {
    if (count <= 0) return;
    const id = setTimeout(() => setCount(c => c - 1), 1000);
    return () => clearTimeout(id);
  }, [count]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end" data-testid="sos-modal">
      <motion.div
        initial={{ y: 400 }}
        animate={{ y: 0 }}
        exit={{ y: 400 }}
        transition={{ type: 'spring', damping: 26, stiffness: 220 }}
        className="w-full bg-card rounded-t-3xl border-t-4 border-destructive p-6"
      >
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-destructive/15 flex items-center justify-center sos-glow mb-3">
            <span className="text-2xl font-bold text-destructive">!</span>
          </div>
          <h3 className="font-display font-bold text-2xl text-destructive">{t('sos_title')}</h3>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{t('sos_desc')}</p>

          <div className="mt-4 w-full p-3 rounded-2xl bg-destructive/10 text-destructive text-sm font-semibold">
            Appel automatique au 911 dans {count}s
          </div>

          <div className="mt-4 w-full grid grid-cols-2 gap-2">
            <button data-testid="sos-cancel" onClick={onClose} className="py-3 rounded-full border border-border font-semibold active:scale-95">
              {t('cancel_sos')}
            </button>
            <button data-testid="sos-call" onClick={onContinue} className="py-3 rounded-full bg-destructive text-destructive-foreground font-semibold active:scale-95">
              {t('call_911')}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
