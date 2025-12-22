import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api'
import type { Incident } from '@/services/api'
import Map from '@/components/Map'
import { AmbulanceMarker } from '@/components/map/AmbulanceMarker'
import { IncidentMarker } from '@/components/map/IncidentMarker'
import { DispatchPanel } from '../components/map/DispatchPanel'
import { AddIncidentDialog } from '@/components/map/AddIncidentDialog'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
// import { Button } from '@/components/ui/button'
import { Loader2, AlertTriangle, Ambulance as AmbulanceIcon, MapPin, Activity } from 'lucide-react'

export default function DispatchMap() {
    const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null)

    const { data: ambulances, isLoading: loadingAmbulances } = useQuery({
        queryKey: ['ambulances'],
        queryFn: api.getAmbulances,
    })

    const { data: incidents, isLoading: loadingIncidents } = useQuery({
        queryKey: ['incidents'],
        queryFn: api.getIncidents,
    })

    if (loadingAmbulances || loadingIncidents) {
        return (
            <div className="flex h-full items-center justify-center bg-black">
                <Loader2 className="h-8 w-8 animate-spin text-white" />
            </div>
        )
    }

    // Calculate fleet status
    const availableCount = ambulances?.filter(a => a.status === 'AVAILABLE').length || 0
    const enRouteCount = ambulances?.filter(a => a.status === 'BUSY').length || 0
    const onSceneCount = 0

    return (
        <div className="flex-1 space-y-6 p-8 pt-6 bg-black min-h-screen">
            {/* Header */}
            <div className="space-y-2">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-white">Dispatch Map</h2>
                        <p className="text-zinc-400">Real-time ambulance and incident tracking</p>
                    </div>
                </div>
                
            </div>

            {/* Main Content: Map + Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
                {/* Map Section (2/3 width) */}
                <div className="lg:col-span-2 relative rounded-xl overflow-hidden border border-zinc-800 shadow-2xl">
                    <Map>
                        {ambulances?.map(ambulance => (
                            <AmbulanceMarker key={ambulance.id} ambulance={ambulance} />
                        ))}
                        {incidents?.map(incident => (
                            <IncidentMarker
                                key={incident.id}
                                incident={incident}
                                onClick={() => setSelectedIncident(incident)}
                            />
                        ))}
                    </Map>

                    {/* Map Legend */}
                    <div className="absolute bottom-6 left-6 bg-zinc-950/95 backdrop-blur-md border border-zinc-800 rounded-xl p-4 shadow-xl">
                        <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wide mb-3">Map Legend</p>
                        <div className="space-y-2.5">
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-green-500/20 rounded-md">
                                    <AmbulanceIcon className="h-3.5 w-3.5 text-green-500" />
                                </div>
                                <span className="text-sm text-zinc-300">Available Unit</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-orange-500/20 rounded-md">
                                    <AmbulanceIcon className="h-3.5 w-3.5 text-orange-500" />
                                </div>
                                <span className="text-sm text-zinc-300">En Route</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-1.5 bg-red-500/20 rounded-md">
                                    <AlertTriangle className="h-3.5 w-3.5 text-red-500" />
                                </div>
                                <span className="text-sm text-zinc-300">Critical Incident</span>
                            </div>
                        </div>
                    </div>

                    {/* Add Incident Dialog - Floating button on map */}
                </div>

                {/* Sidebar (1/3 width) */}
                <div className="space-y-6">
                    {/* Quick Actions */}

                    <div className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800 shadow-xl">
                       <AddIncidentDialog />
                    </div>


                   
                    
                    {/* Fleet Status */}
                    <Card className="bg-gradient-to-br from-zinc-900 to-zinc-950 border-zinc-800 shadow-xl">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-white text-lg flex items-center gap-2">
                                <div className="p-1.5 bg-primary/10 rounded-md">
                                    <AmbulanceIcon className="h-4 w-4 text-primary" />
                                </div>
                                Fleet Status
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-3">
                                <div className="flex justify-between items-center p-3 bg-green-500/5 border border-green-500/20 rounded-lg">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                        <span className="text-zinc-300 text-sm">Available</span>
                                    </div>
                                    <span className="text-green-500 font-bold text-lg">{availableCount}</span>
                                </div>

                                <div className="flex justify-between items-center p-3 bg-orange-500/5 border border-orange-500/20 rounded-lg">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                                        <span className="text-zinc-300 text-sm">En Route</span>
                                    </div>
                                    <span className="text-orange-500 font-bold text-lg">{enRouteCount}</span>
                                </div>

                                <div className="flex justify-between items-center p-3 bg-red-500/5 border border-red-500/20 rounded-lg">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                                        <span className="text-zinc-300 text-sm">On Scene</span>
                                    </div>
                                    <span className="text-red-500 font-bold text-lg">{onSceneCount}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Dispatch Panel (when incident selected) */}
            {selectedIncident && (
                <DispatchPanel
                    incident={selectedIncident}
                    ambulances={ambulances || []}
                    onClose={() => setSelectedIncident(null)}
                />
            )}
        </div>
    )
}
