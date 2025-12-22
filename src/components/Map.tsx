import { MapContainer, TileLayer } from 'react-leaflet'
import { type LatLngExpression } from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icons in React-Leaflet
import L from 'leaflet'
import icon from 'leaflet/dist/images/marker-icon.png'
import iconShadow from 'leaflet/dist/images/marker-shadow.png'

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapProps {
    center?: LatLngExpression
    zoom?: number
    className?: string
    children?: React.ReactNode
}

export default function Map({
    center = [48.8566, 2.3522], // Paris default
    zoom = 13,
    className = "h-full w-full",
    children
}: MapProps) {
    return (
        <MapContainer
            center={center}
            zoom={zoom}
            className={className}
            scrollWheelZoom={true}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {children}
        </MapContainer>
    )
}
