import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { Phone, MessageSquare, Navigation } from 'lucide-react';

export default function DriverToPickup() {
  const navigate = useNavigate();
  const { t, driver, ride } = useApp();
  const [phase, setPhase] = useState('to_pickup'); // to_pickup -> arrived -> on_trip

  const next = () => {
    if (phase === 'to_pickup') setPhase('arrived');
    else if (phase === 'arrived') setPhase('on_trip');
    else navigate('/d/revenues');
  };

  const labels = {
    to_pickup: { title: 'En route vers le passager', cta: t('arrived') },
    arrived: { title: 'Arrivé · attente du passager', cta: t('start_trip') },
    on_trip: { title: 'Course en cours', cta: t('end_trip') },
  };

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="driver-pickup-screen">
      <div className="absolute inset-0">
        <MapView center={[driver.lat, driver.lng]} zoom={14} pickup={ride.pickup} destination={phase === 'on_trip' ? ride.destination : undefined} driver={driver} showRoute />
      </div>

      <div className="absolute top-3 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-foreground text-background text-sm font-semibold shadow-lg" style={{ zIndex: 900 }}>
        {labels[phase].title}
      </div>

      <div className="mt-auto bg-card rounded-t-3xl border-t border-border p-5 z-20">
        <div className="flex items-center gap-3">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" alt="" className="w-12 h-12 rounded-full object-cover" />
          <div className="flex-1">
            <div className="font-display font-bold">Alex Lavoie</div>
            <div className="text-xs text-muted-foreground">Plateau-Mont-Royal · 4 min</div>
          </div>
          <button className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center"><Phone className="w-4 h-4" /></button>
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"><MessageSquare className="w-4 h-4" /></button>
        </div>

        <button data-testid="navigate-btn" className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-full border border-border font-semibold active:scale-95">
          <Navigation className="w-4 h-4" /> Naviguer
        </button>

        <button data-testid="phase-cta-btn" onClick={next} className="mt-2 w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95">
          {labels[phase].cta}
        </button>
      </div>
    </div>
  );
}

