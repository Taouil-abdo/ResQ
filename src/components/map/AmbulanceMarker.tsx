import { Marker, Popup } from 'react-leaflet'
import { divIcon } from 'leaflet'
import { type Ambulance } from '@/services/api'
import { renderToStaticMarkup } from 'react-dom/server'
import { Ambulance as AmbulanceIcon } from 'lucide-react'

interface AmbulanceMarkerProps {
    ambulance: Ambulance
    onClick?: () => void
}

const getStatusColor = (status: Ambulance['status']) => {
    switch (status) {
        case 'AVAILABLE': return '#22c55e' // green-500
        case 'BUSY': return '#ef4444' // red-500
        case 'MAINTENANCE': return '#eab308' // yellow-500
        default: return '#64748b' // slate-500
    }
}

export function AmbulanceMarker({ ambulance, onClick }: AmbulanceMarkerProps) {
    const iconMarkup = renderToStaticMarkup(
        <div className="relative flex items-center justify-center w-8 h-8 bg-white rounded-full border-2 shadow-md" style={{ borderColor: getStatusColor(ambulance.status) }}>
            <AmbulanceIcon className="w-5 h-5" style={{ color: getStatusColor(ambulance.status) }} />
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
        <Marker position={[ambulance.lat, ambulance.lng]} icon={customIcon} eventHandlers={{ click: onClick }}>
            <Popup>
                <div className="p-2">
                    <h3 className="font-bold">{ambulance.name}</h3>
                    <p className="text-sm">Status: <span style={{ color: getStatusColor(ambulance.status) }}>{ambulance.status}</span></p>
                    <p className="text-sm">Type: {ambulance.type}</p>
                    <p className="text-sm">Crew: {ambulance.crew.join(', ')}</p>
                </div>
            </Popup>
        </Marker>
    )
}
