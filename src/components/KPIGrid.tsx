import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Ambulance, AlertTriangle, Clock, TrendingUp } from "lucide-react"

interface KPIGridProps {
    totalAmbulances: number
    availableAmbulances: number
    activeIncidents: number
    avgResponseTime: string
}

export function KPIGrid({ totalAmbulances, availableAmbulances, activeIncidents, avgResponseTime }: KPIGridProps) {
    // Calculate dispatch success rate (mock calculation)
    const dispatchSuccessRate = 98.5

    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Ambulances Available */}
            <Card className="bg-zinc-950 border-zinc-800">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-zinc-400">Ambulances Available</CardTitle>
                    <Ambulance className="h-5 w-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-bold text-white">{availableAmbulances}</div>
                    <p className="text-xs text-green-500 mt-1">
                        +2 from last hour
                    </p>
                </CardContent>
            </Card>

            {/* Active Incidents */}
            <Card className="bg-zinc-950 border-zinc-800">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-zinc-400">Active Incidents</CardTitle>
                    <AlertTriangle className="h-5 w-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-bold text-white">{activeIncidents}</div>
                    <p className="text-xs text-red-500 mt-1">
                        +1 critical
                    </p>
                </CardContent>
            </Card>

            {/* Avg Response Time */}
            <Card className="bg-zinc-950 border-zinc-800">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-zinc-400">Avg Response Time</CardTitle>
                    <Clock className="h-5 w-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-bold text-white">{avgResponseTime}</div>
                    <p className="text-xs text-green-500 mt-1">
                        -12s vs yesterday
                    </p>
                </CardContent>
            </Card>

            {/* Dispatch Success Rate */}
            <Card className="bg-zinc-950 border-zinc-800">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-zinc-400">Dispatch Success Rate</CardTitle>
                    <TrendingUp className="h-5 w-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                    <div className="text-4xl font-bold text-white">{dispatchSuccessRate}%</div>
                    <p className="text-xs text-green-500 mt-1">
                        Above target
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
