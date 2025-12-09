import React, { useEffect, useRef } from 'react';
import * as L from 'leaflet';
import { ATM } from '../types';

interface InteractiveMapProps {
    atms: ATM[];
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ atms }) => {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapInstanceRef = useRef<L.Map | null>(null);
    const markersRef = useRef<L.Marker[]>([]);

    // Default Center (Luanda)
    const DEFAULT_CENTER: L.LatLngExpression = [-8.83833, 13.23444];
    const DEFAULT_ZOOM = 13;

    useEffect(() => {
        if (!mapContainerRef.current) return;

        // Initialize Map
        if (!mapInstanceRef.current) {
            mapInstanceRef.current = L.map(mapContainerRef.current).setView(DEFAULT_CENTER, DEFAULT_ZOOM);

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(mapInstanceRef.current);
            
            // Fix default icon issue in Leaflet with webpack/ESM
            const DefaultIcon = L.icon({
                iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
                iconSize: [25, 41],
                iconAnchor: [12, 41],
                popupAnchor: [1, -34],
                shadowSize: [41, 41]
            });
            L.Marker.prototype.options.icon = DefaultIcon;
        }

        return () => {
            if (mapInstanceRef.current) {
                mapInstanceRef.current.remove();
                mapInstanceRef.current = null;
            }
        };
    }, []);

    // Update markers when ATMs change
    useEffect(() => {
        if (!mapInstanceRef.current) return;

        // Clear existing markers
        markersRef.current.forEach(marker => marker.remove());
        markersRef.current = [];

        // Add new markers
        // Note: Since our mock data doesn't have lat/lng, we will simulate positions around Luanda for demo purposes
        // In a real app, ATM interface would have lat/lng
        atms.forEach((atm, index) => {
            // Generate pseudo-random offset based on ID to simulate distribution around Luanda
            const latOffset = (Math.random() - 0.5) * 0.05;
            const lngOffset = (Math.random() - 0.5) * 0.05;
            const position: L.LatLngExpression = [-8.83833 + latOffset, 13.23444 + lngOffset];

            const marker = L.marker(position)
                .bindPopup(`
                    <div class="p-1">
                        <strong class="text-sm font-bold text-gray-800">${atm.banco}</strong><br/>
                        <span class="text-xs text-gray-600">${atm.endereco}</span><br/>
                        <span class="text-xs font-semibold ${atm.status === 'Com Dinheiro' ? 'text-green-600' : 'text-red-600'}">${atm.status}</span>
                    </div>
                `)
                .addTo(mapInstanceRef.current!);
            
            markersRef.current.push(marker);
        });
        
        // If we have markers, fit bounds
        // if (markersRef.current.length > 0) {
        //     const group = L.featureGroup(markersRef.current);
        //     mapInstanceRef.current.fitBounds(group.getBounds().pad(0.1));
        // }

    }, [atms]);

    return (
        <div className="h-full w-full rounded-xl overflow-hidden shadow-md border border-luweya-gray-300 relative z-0">
             <div ref={mapContainerRef} className="h-full w-full" style={{ minHeight: '400px' }} />
        </div>
    );
};

export default InteractiveMap;