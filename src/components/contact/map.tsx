
"use client";

import React, { memo, useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import type { LatLngExpression, Map as LeafletMapType } from 'leaflet';
import L from 'leaflet';

// Robust icon fix (ensure this runs only once per window session)
if (typeof window !== 'undefined') {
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

const LeafletMapInternal: React.FC<LeafletMapProps> = ({ position, address }) => {
  const mapRef = useRef<LeafletMapType | null>(null);

  // Effect for explicit cleanup
  useEffect(() => {
    // The return function from useEffect is the cleanup function
    return () => {
      if (mapRef.current) {
        // Check if the map instance exists and its DOM container is still part of the document
        // This check helps prevent errors if HMR removes the DOM element before cleanup
        if (mapRef.current.getContainer() && document.body.contains(mapRef.current.getContainer())) {
           mapRef.current.remove();
        }
        mapRef.current = null; // Clear the ref
      }
    };
  }, []); // Empty dependency array ensures this runs once on mount and cleans up on unmount

  // This component will only be rendered on the client due to the dynamic import settings in its parent.
  return (
    <MapContainer
      center={position}
      zoom={15}
      scrollWheelZoom={false}
      style={{ height: '400px', width: '100%', borderRadius: '0.5rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
      whenCreated={mapInstance => {
        mapRef.current = mapInstance;
      }}
      placeholder={<div style={{height: '400px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'hsl(var(--muted))'}}>Initializing map...</div>}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>{address}</Popup>
      </Marker>
    </MapContainer>
  );
};

LeafletMapInternal.displayName = 'LeafletMapInternal';

// Export the memoized component
const LeafletMap = memo(LeafletMapInternal);
LeafletMap.displayName = 'LeafletMap'; 

export default LeafletMap;
