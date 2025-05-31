
"use client";

import React, { memo } from 'react'; // Import memo
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import L from 'leaflet';

// Robust icon fix (ensure this runs only once per window session)
if (typeof window !== 'undefined') {
  // Check if the fix has already been applied in this window session
  if (!(window as any).__LEAFLET_ICON_FIX_APPLIED__) {
    if (L.Icon.Default.prototype._getIconUrl) {
      delete (L.Icon.Default.prototype as any)._getIconUrl;
    }
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
    });
    (window as any).__LEAFLET_ICON_FIX_APPLIED__ = true;
  }
}

interface LeafletMapProps {
  position: LatLngExpression;
  address: string;
}

// Internal component name for clarity with memo
const LeafletMapInternal: React.FC<LeafletMapProps> = ({ position, address }) => {
  // This component will only be rendered on the client due to the dynamic import settings in its parent.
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
};

LeafletMapInternal.displayName = 'LeafletMapInternal';

// Export the memoized component
const LeafletMap = memo(LeafletMapInternal);
LeafletMap.displayName = 'LeafletMap'; // Set display name for the memoized component too

export default LeafletMap;
