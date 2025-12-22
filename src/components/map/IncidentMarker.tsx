import { Marker, Popup } from 'react-leaflet'
import { divIcon } from 'leaflet'
import { type Incident } from '@/services/api'
import { renderToStaticMarkup } from 'react-dom/server'
import { AlertCircle } from 'lucide-react'

interface IncidentMarkerProps {
    incident: Incident
    onClick?: () => void
}

const getSeverityColor = (severity: Incident['severity']) => {
    switch (severity) {
        case 'CRITICAL': return '#ef4444' // red-500
        case 'MODERATE': return '#f97316' // orange-500
        case 'LOW': return '#3b82f6' // blue-500
        default: return '#64748b'
    }
}

export function IncidentMarker({ incident, onClick }: IncidentMarkerProps) {
    const isPulsing = incident.status !== 'COMPLETED' && incident.severity === 'CRITICAL'

    const iconMarkup = renderToStaticMarkup(
        <div className={`relative flex items-center justify-center w-8 h-8 bg-white rounded-full border-2 shadow-md ${isPulsing ? 'animate-pulse ring-4 ring-red-200' : ''}`} style={{ borderColor: getSeverityColor(incident.severity) }}>
            <AlertCircle className="w-5 h-5" style={{ color: getSeverityColor(incident.severity) }} />
        </div>
    )

    const customIcon = divIcon({
        html: iconMarkup,
        className: 'custom-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -16]
    })

    return (
        <Marker position={[incident.lat, incident.lng]} icon={customIcon} eventHandlers={{ click: onClick }}>
            <Popup>
                <div className="p-2">
                    <h3 className="font-bold">Incident #{incident.id}</h3>
                    <p className="text-sm">{incident.address}</p>
                    <p className="text-sm">Patient: {incident.patientName}</p>
                    <p className="text-sm font-semibold" style={{ color: getSeverityColor(incident.severity) }}>{incident.severity}</p>
                    <p className="text-sm">Status: {incident.status}</p>
                </div>
            </Popup>
        </Marker>
    )
}
