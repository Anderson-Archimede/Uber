import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { MapView } from '../../components/MapView';
import { ChevronLeft, Users } from 'lucide-react';

export default function SelectVehicle() {
  const navigate = useNavigate();
  const { t, ride, updateRide } = useApp();

  const vehicles = [
    { id: 'eco', name: t('vehicle_eco'), desc: t('vehicle_eco_desc'), price: 14.20, eta: 3, capacity: 4, img: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=300&q=80' },
    { id: 'comfort', name: t('vehicle_comfort'), desc: t('vehicle_comfort_desc'), price: 19.50, eta: 4, capacity: 4, img: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=300&q=80' },
    { id: 'premium', name: t('vehicle_premium'), desc: t('vehicle_premium_desc'), price: 28.80, eta: 6, capacity: 4, img: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=300&q=80' },
    { id: 'xl', name: t('vehicle_xl'), desc: t('vehicle_xl_desc'), price: 32.40, eta: 7, capacity: 6, img: 'https://images.unsplash.com/photo-1568844293986-8d0400bd4745?w=300&q=80' },
  ];

  const [sel, setSel] = useState('comfort');
  const selected = vehicles.find(v => v.id === sel);

  const confirm = () => {
    updateRide({ vehicle: selected, price: selected.price, eta: selected.eta });
    navigate('/p/confirm');
  };

  const center = [(ride.pickup.lat + ride.destination.lat) / 2, (ride.pickup.lng + ride.destination.lng) / 2];

  return (
    <div className="w-full h-full bg-background flex flex-col relative" data-testid="select-vehicle-screen">
      <div className="h-[40%] relative">
        <MapView center={center} zoom={12} pickup={ride.pickup} destination={ride.destination} showRoute />
        <button data-testid="vehicle-back" onClick={() => navigate(-1)} className="absolute top-3 left-3 w-10 h-10 rounded-full bg-card border border-border shadow flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full bg-card/95 backdrop-blur border border-border shadow text-xs font-semibold">
          ~ {Math.round(((selected?.eta || 4) + 12))} min
        </div>
      </div>

      <div className="flex-1 bg-background rounded-t-3xl -mt-6 relative overflow-hidden flex flex-col">
        <div className="px-6 pt-5 pb-2">
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{t('select_vehicle')}</div>
          <div className="text-sm text-foreground mt-1 truncate">{ride.destination.label}</div>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar px-4 pb-2 space-y-2">
          {vehicles.map(v => (
            <button
              key={v.id}
              data-testid={`vehicle-${v.id}`}
              onClick={() => setSel(v.id)}
              className={`w-full flex items-center gap-4 p-3 rounded-2xl border-2 transition text-left ${sel === v.id ? 'border-primary bg-primary/5' : 'border-transparent bg-card'}`}
            >
              <div className="w-20 h-14 rounded-xl overflow-hidden bg-muted shrink-0">
                <img src={v.img} alt={v.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-lg">{v.name}</span>
                  <Users className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-xs text-muted-foreground">{v.capacity}</span>
                </div>
                <div className="text-xs text-muted-foreground truncate">{v.desc}</div>
                <div className="text-xs text-primary font-semibold mt-0.5">{v.eta} {t('min_away')}</div>
              </div>
              <div className="text-right">
                <div className="font-display font-bold text-lg">${v.price.toFixed(2)}</div>
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground">CAD</div>
              </div>
            </button>
          ))}
        </div>

        <div className="px-5 pt-3 pb-4 border-t border-border bg-background">
          <button
            data-testid="vehicle-confirm-btn"
            onClick={confirm}
            className="w-full py-4 rounded-full bg-primary text-primary-foreground font-semibold active:scale-95 transition"
          >
            {selected.name} · ${selected.price.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
