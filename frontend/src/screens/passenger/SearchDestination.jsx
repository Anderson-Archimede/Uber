import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ChevronLeft, MapPin, Search, Clock, Star, X } from 'lucide-react';

const SUGGESTIONS = [
  { name: 'Aéroport Montréal-Trudeau (YUL)', addr: '975 Boulevard Roméo-Vachon Nord, Dorval', icon: '✈️', lat: 45.4706, lng: -73.7408 },
  { name: 'Centre Bell', addr: '1909 Avenue des Canadiens-de-Montréal', icon: '🏟️', lat: 45.4965, lng: -73.5694 },
  { name: 'Vieux-Port de Montréal', addr: 'Rue de la Commune O', icon: '⚓', lat: 45.5089, lng: -73.5524 },
  { name: 'Université McGill', addr: '845 Rue Sherbrooke O', icon: '🎓', lat: 45.5048, lng: -73.5772 },
  { name: 'Marché Jean-Talon', addr: '7070 Avenue Henri-Julien', icon: '🥖', lat: 45.5365, lng: -73.6147 },
  { name: 'Mont-Royal', addr: 'Voie Camillien-Houde', icon: '🌲', lat: 45.5088, lng: -73.5878 },
];

export default function SearchDestination() {
  const navigate = useNavigate();
  const { t, updateRide, ride } = useApp();
  const [pickup, setPickup] = useState(ride.pickup.label || t('pickup_current'));
  const [dest, setDest] = useState('');

  const filtered = SUGGESTIONS.filter(s => !dest || s.name.toLowerCase().includes(dest.toLowerCase()) || s.addr.toLowerCase().includes(dest.toLowerCase()));

  const select = (s) => {
    updateRide({
      pickup: { label: pickup === t('pickup_current') ? 'Position actuelle (Plateau-Mont-Royal)' : pickup, lat: 45.5230, lng: -73.5810 },
      destination: { label: s.name, lat: s.lat, lng: s.lng },
    });
    navigate('/p/vehicle');
  };

  return (
    <div className="w-full h-full bg-background flex flex-col" data-testid="search-screen">
      <div className="px-5 pt-3 pb-2 flex items-center gap-3">
        <button data-testid="search-back" onClick={() => navigate(-1)} className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-display font-bold text-xl">Où allez-vous?</h2>
      </div>

      <div className="px-5 py-3 space-y-2.5">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/20" />
          <input
            data-testid="pickup-input"
            value={pickup}
            onChange={e => setPickup(e.target.value)}
            placeholder={t('pickup')}
            className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-muted text-foreground font-medium focus:ring-2 focus:ring-primary focus:bg-card transition"
          />
        </div>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-secondary" />
          <input
            data-testid="destination-input"
            autoFocus
            value={dest}
            onChange={e => setDest(e.target.value)}
            placeholder={t('destination')}
            className="w-full pl-10 pr-10 py-3.5 rounded-2xl bg-muted text-foreground font-medium focus:ring-2 focus:ring-secondary focus:bg-card transition"
          />
          {dest && (
            <button onClick={() => setDest('')} className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-muted-foreground/20 flex items-center justify-center" data-testid="clear-dest">
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="px-5 py-2 text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
          {dest ? 'Résultats' : 'Suggestions'}
        </div>
        {filtered.map((s, i) => (
          <button
            key={i}
            data-testid={`suggestion-${i}`}
            onClick={() => select(s)}
            className="w-full flex items-center gap-3 px-5 py-3.5 hover:bg-muted transition border-b border-border/60 text-left"
          >
            <div className="w-10 h-10 rounded-2xl bg-muted flex items-center justify-center text-lg shrink-0">{s.icon}</div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold truncate">{s.name}</div>
              <div className="text-xs text-muted-foreground truncate">{s.addr}</div>
            </div>
            <MapPin className="w-4 h-4 text-muted-foreground" />
          </button>
        ))}
        {filtered.length === 0 && (
          <div className="px-5 py-12 text-center text-muted-foreground text-sm">
            <Search className="w-8 h-8 mx-auto mb-3 opacity-50" />
            Aucun résultat
          </div>
        )}
      </div>
    </div>
  );
}
