import { api } from "@/services/api"
import type { Incident, Ambulance } from "@/services/api"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { X, Navigation } from "lucide-react"

interface DispatchPanelProps {
    incident: Incident | null
    ambulances: Ambulance[]
    onClose: () => void
}

export function DispatchPanel({ incident, ambulances, onClose }: DispatchPanelProps) {
    const queryClient = useQueryClient()

    const assignMutation = useMutation({
        mutationFn: ({ incidentId, ambulanceId }: { incidentId: number, ambulanceId: number }) =>
            api.updateIncidentStatus(incidentId, 'IN_PROGRESS', ambulanceId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['incidents'] })
            queryClient.invalidateQueries({ queryKey: ['ambulances'] })
            onClose()
        }
    })

    if (!incident) return null

    const availableAmbulances = ambulances.filter(a => a.status === 'AVAILABLE')

    return (
        <Card className="absolute top-4 left-4 z-[1000] w-96 shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-bold">Dispatch Incident #{incident.id}</CardTitle>
                <Button variant="ghost" size="icon" onClick={onClose}>
                    <X className="h-4 w-4" />
                </Button>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-muted-foreground">Status</span>
                        <Badge variant={incident.severity === 'CRITICAL' ? 'destructive' : 'default'}>
                            {incident.status}
                        </Badge>
                    </div>
                    <div className="text-sm">
                        <p className="font-medium">Patient: {incident.patientName}</p>
                        <p className="text-muted-foreground">{incident.address}</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <h4 className="text-sm font-semibold">Available Units</h4>
                    {availableAmbulances.length === 0 ? (
                        <p className="text-sm text-muted-foreground">No units available</p>
                    ) : (
                        <div className="space-y-2">
                            {availableAmbulances.map(ambulance => (
                                <div key={ambulance.id} className="flex items-center justify-between rounded-lg border p-2">
                                    <div>
                                        <p className="font-medium">{ambulance.name}</p>
                                        <p className="text-xs text-muted-foreground">{ambulance.type} • 2.5km away</p>
                                    </div>
                                    <Button
                                        size="sm"
                                        onClick={() => assignMutation.mutate({ incidentId: incident.id, ambulanceId: ambulance.id })}
                                        disabled={assignMutation.isPending}
                                    >
                                        <Navigation className="mr-2 h-3 w-3" />
                                        Dispatch
                                    </Button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    )
}
