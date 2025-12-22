import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Ambulance, Incident } from "@shared/schema";

interface SimpleMapProps {
  ambulances: Ambulance[];
  incidents: Incident[];
  onIncidentClick?: (incident: Incident) => void;
}

export default function SimpleMap({ ambulances, incidents, onIncidentClick }: SimpleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    const map = L.map(mapRef.current).setView([48.8566, 2.3522], 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    ambulances.forEach((ambulance) => {
      const color = ambulance.status === "available" ? "#22c55e" : ambulance.status === "busy" ? "#3b82f6" : "#9ca3af";
      const callSignNumber = ambulance.callSign.split('-')[1] || ambulance.callSign;
      
      const icon = L.divIcon({
        className: "custom-ambulance-marker",
        html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center; color: white; font-size: 10px; font-weight: bold;">${callSignNumber}</div>`,
        iconSize: [24, 24],
      });

      L.marker([ambulance.latitude, ambulance.longitude], { icon })
        .addTo(map)
        .bindPopup(`
          <div>
            <strong>${ambulance.callSign}</strong><br/>
            Status: ${ambulance.status}<br/>
            Crew: ${ambulance.crew}<br/>
            Equipment: ${ambulance.equipment?.join(", ") || "None"}
          </div>
        `);
    });

    incidents.forEach((incident) => {
      const color = incident.severity === "critical" ? "#ef4444" : incident.severity === "moderate" ? "#f59e0b" : "#22c55e";
      
      const icon = L.divIcon({
        className: "custom-incident-marker",
        html: `<div style="background-color: ${color}; width: 32px; height: 32px; border-radius: 50%; border: 3px solid white; animation: pulse 2s infinite;"></div>`,
        iconSize: [32, 32],
      });

      const marker = L.marker([incident.latitude, incident.longitude], { icon })
        .addTo(map)
        .bindPopup(`
          <div>
            <strong>${incident.patientName}</strong><br/>
            Address: ${incident.address}<br/>
            Severity: ${incident.severity}<br/>
            Status: ${incident.status}
          </div>
        `);

      marker.on("click", () => {
        if (onIncidentClick) {
          onIncidentClick(incident);
        }
      });
    });
  }, [ambulances, incidents, onIncidentClick]);

  return (
    <>
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
      `}</style>
      <div ref={mapRef} className="w-full h-full" data-testid="map-container" />
    </>
  );
}
