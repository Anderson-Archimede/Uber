import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { motion } from 'framer-motion';
import { Star, Phone, MessageSquare, Car } from 'lucide-react';

export default function DriverFound() {
  const navigate = useNavigate();
  const { driver, ride, t } = useApp();

  useEffect(() => {
    const tt = setTimeout(() => navigate('/p/ride'), 3500);
    return () => clearTimeout(tt);
  }, [navigate]);

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="driver-found-screen">
      <div className="h-[42%] relative">
        <MapView center={[(ride.pickup.lat + driver.lat) / 2, (ride.pickup.lng + driver.lng) / 2]} zoom={14} pickup={ride.pickup} driver={driver} showRoute />
      </div>

      <motion.div
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 24, stiffness: 200 }}
        className="flex-1 bg-card rounded-t-3xl -mt-6 relative px-6 pt-6 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
      >
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider shadow-lg">
          ✓ {t('driver_found')}
        </div>

        <div className="flex items-center gap-4 mt-2">
          <img src={driver.avatar} alt={driver.name} className="w-16 h-16 rounded-full object-cover border-2 border-primary" />
          <div className="flex-1">
            <div className="font-display font-bold text-xl">{driver.name}</div>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Star className="w-3.5 h-3.5 fill-primary text-primary" /> {driver.rating} · {driver.trips} courses
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">{t('arriving_in')}</div>
            <div className="font-display font-bold text-2xl text-primary">{driver.eta} {t('min_away')}</div>
          </div>
        </div>

        <div className="mt-5 flex items-center gap-3 bg-muted rounded-2xl p-3.5">
          <Car className="w-5 h-5 text-foreground" />
          <div className="flex-1">
            <div className="text-sm font-bold">{driver.car} · {driver.color}</div>
            <div className="text-xs text-muted-foreground">Plaque · {driver.plate}</div>
          </div>
          <div className="px-2 py-1 rounded-md bg-foreground text-background text-xs font-mono font-bold">{driver.plate}</div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <button data-testid="call-driver-btn" className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-primary text-primary-foreground font-semibold active:scale-95">
            <Phone className="w-4 h-4" /> {t('contact_driver')}
          </button>
          <button data-testid="message-driver-btn" className="flex items-center justify-center gap-2 py-3 rounded-2xl bg-muted text-foreground font-semibold active:scale-95">
            <MessageSquare className="w-4 h-4" /> {t('message_driver')}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
