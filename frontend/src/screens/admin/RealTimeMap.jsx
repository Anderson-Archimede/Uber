import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Activity, Users, MapPin, Clock } from 'lucide-react';

const carIcon = L.divIcon({
  className: '',
  html: '<div class="dravo-marker car" style="width:24px;height:24px;border-width:2px;"></div>',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const initialCars = [
  { id: 'D-001', name: 'Marc T.', lat: 45.5017, lng: -73.5673, status: 'on_trip' },
  { id: 'D-002', name: 'Sophie L.', lat: 45.5102, lng: -73.5610, status: 'idle' },
  { id: 'D-003', name: 'David K.', lat: 45.5230, lng: -73.5810, status: 'on_trip' },
  { id: 'D-004', name: 'Annie M.', lat: 45.4965, lng: -73.5694, status: 'on_trip' },
  { id: 'D-005', name: 'Lucas M.', lat: 45.5365, lng: -73.6147, status: 'idle' },
  { id: 'D-006', name: 'Émilie R.', lat: 45.4706, lng: -73.7408, status: 'on_trip' },
  { id: 'D-007', name: 'Hassan A.', lat: 45.5089, lng: -73.5524, status: 'on_trip' },
  { id: 'D-008', name: 'Sarah C.', lat: 45.5048, lng: -73.5772, status: 'idle' },
  { id: 'D-009', name: 'Pierre B.', lat: 45.5180, lng: -73.5510, status: 'on_trip' },
  { id: 'D-010', name: 'Marie L.', lat: 45.5290, lng: -73.5850, status: 'on_trip' },
];

export default function RealTimeMap() {
  const [cars, setCars] = useState(initialCars);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const id = setInterval(() => {
      setCars(prev => prev.map(c => ({
        ...c,
        lat: c.lat + (Math.random() - 0.5) * 0.0015,
        lng: c.lng + (Math.random() - 0.5) * 0.0015,
      })));
    }, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <AdminLayout title="Carte temps réel">
      <div className="grid grid-cols-4 gap-4 h-[calc(100vh-180px)]">
        <div className="col-span-3 bg-card border border-border rounded-3xl overflow-hidden relative" data-testid="realtime-map">
          <MapContainer center={[45.5088, -73.5878]} zoom={12} zoomControl={false} attributionControl={false} style={{ height: '100%', width: '100%' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {cars.map(c => (
              <Marker key={c.id} position={[c.lat, c.lng]} icon={carIcon} eventHandlers={{ click: () => setSelected(c) }} />
            ))}
          </MapContainer>
          <div className="absolute top-4 left-4 px-4 py-2 rounded-full bg-card/95 backdrop-blur border border-border shadow flex items-center gap-2 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" /> LIVE · Montréal
          </div>
        </div>

        <div className="col-span-1 flex flex-col gap-3 overflow-y-auto">
          <div className="grid grid-cols-2 gap-2">
            <Stat icon={Users} v={cars.length} l="En ligne" />
            <Stat icon={Activity} v={cars.filter(c => c.status === 'on_trip').length} l="En course" />
          </div>

          <div className="bg-card border border-border rounded-2xl p-4 flex-1 overflow-y-auto">
            <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground mb-3">Chauffeurs ({cars.length})</div>
            <div className="space-y-2">
              {cars.map(c => (
                <button
                  key={c.id}
                  data-testid={`live-${c.id}`}
                  onClick={() => setSelected(c)}
                  className={`w-full flex items-center gap-3 p-2 rounded-xl text-left transition ${selected?.id === c.id ? 'bg-primary/10 border border-primary' : 'hover:bg-muted'}`}
                >
                  <div className={`w-2 h-2 rounded-full ${c.status === 'on_trip' ? 'bg-primary animate-pulse' : 'bg-muted-foreground'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{c.name}</div>
                    <div className="text-[10px] text-muted-foreground font-mono">{c.id} · {c.status === 'on_trip' ? 'En course' : 'Disponible'}</div>
                  </div>
                  <MapPin className="w-3 h-3 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

const Stat = ({ icon: Icon, v, l }) => (
  <div className="bg-card border border-border rounded-2xl p-3">
    <Icon className="w-4 h-4 text-primary mb-1" />
    <div className="font-display font-bold text-2xl">{v}</div>
    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div>
  </div>
);
