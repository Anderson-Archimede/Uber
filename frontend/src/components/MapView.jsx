import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useApp } from '../context/AppContext';

const makeMarker = (cls, label = '') => L.divIcon({
  className: '',
  html: `<div class="dravo-marker ${cls}">${label}</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

const Recenter = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom || map.getZoom(), { duration: 0.6 });
  }, [center[0], center[1]]);
  return null;
};

export const MapView = ({
  center = [45.5017, -73.5673],
  zoom = 14,
  pickup,
  destination,
  driver,
  showRoute = false,
  className = '',
}) => {
  const { darkMode } = useApp();

  // OSM tiles (we apply CSS filter for dark mode)
  const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

  const positions = [];
  if (pickup) positions.push([pickup.lat, pickup.lng]);
  if (driver) positions.push([driver.lat, driver.lng]);
  if (destination) positions.push([destination.lat, destination.lng]);

  return (
    <div className={`relative w-full h-full ${className}`} data-testid="map-view">
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        attributionControl={false}
        style={{ height: '100%', width: '100%' }}
        className={darkMode ? 'dark-tiles' : ''}
      >
        <TileLayer url={tileUrl} />
        <Recenter center={center} zoom={zoom} />
        {pickup && <Marker position={[pickup.lat, pickup.lng]} icon={makeMarker('pickup', 'A')} />}
        {destination && <Marker position={[destination.lat, destination.lng]} icon={makeMarker('dest', 'B')} />}
        {driver && <Marker position={[driver.lat, driver.lng]} icon={makeMarker('car', '')} />}
        {showRoute && positions.length >= 2 && (
          <Polyline positions={positions} pathOptions={{ color: '#10B981', weight: 5, opacity: 0.85, dashArray: '10 8' }} />
        )}
      </MapContainer>
    </div>
  );
};
