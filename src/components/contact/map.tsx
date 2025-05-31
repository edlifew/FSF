
"use client";

import React, { useState, useEffect } from 'react'; // Import React for React.memo
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import L from 'leaflet';

// Ensure this fix runs only once per client session
let leafletIconFixed = false;
if (typeof window !== 'undefined' && !leafletIconFixed) {
  // Fix for default Leaflet marker icon issue with Webpack
  // This can occur if the prototype is modified multiple times
  if (L.Icon.Default.prototype._getIconUrl) {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
  }
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  });
  leafletIconFixed = true;
}

interface LeafletMapProps {
  position: LatLngExpression;
  address: string;
}

const LeafletMap: React.FC<LeafletMapProps> = React.memo(({ position, address }) => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    // Return a placeholder or null to prevent MapContainer from rendering prematurely
    // This matches the styling of the dynamic import loading placeholder
    return (
      <div 
        style={{ 
          height: '400px', 
          width: '100%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          backgroundColor: 'hsl(var(--muted))', 
          borderRadius: '0.5rem' 
        }}
      >
        Initializing map...
      </div>
    );
  }

  return (
    <MapContainer
      center={position}
      zoom={15}
      scrollWheelZoom={false}
      style={{ height: '400px', width: '100%', borderRadius: '0.5rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>
          {address}
        </Popup>
      </Marker>
    </MapContainer>
  );
});

LeafletMap.displayName = 'LeafletMap'; // Good practice for components wrapped with React.memo

export default LeafletMap;
