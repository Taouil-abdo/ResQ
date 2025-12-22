import { useQuery } from '@tanstack/react-query'
import { api } from '@/services/api'
import { KPIGrid } from '@/components/KPIGrid'
import { ActivityFeed } from '@/components/ActivityFeed'
import { PerformanceChart } from '@/components/PerformanceChart'
import { Loader2 } from 'lucide-react'

export default function Dashboard() {
    const { data: ambulances, isLoading: loadingAmbulances } = useQuery({
        queryKey: ['ambulances'],
        queryFn: api.getAmbulances,
    })

    const { data: incidents, isLoading: loadingIncidents } = useQuery({
        queryKey: ['incidents'],
        queryFn: api.getIncidents,
    })

    const { data: activities, isLoading: loadingActivities } = useQuery({
        queryKey: ['activityLogs'],
        queryFn: api.getActivityLogs,
    })

    if (loadingAmbulances || loadingIncidents || loadingActivities) {
        return (
            <div className="flex h-full items-center justify-center bg-black">
                <Loader2 className="h-8 w-8 animate-spin text-white" />
            </div>
        )
    }

    const totalAmbulances = ambulances?.length || 0
    const availableAmbulances = ambulances?.filter(a => a.status === 'AVAILABLE').length || 0
    const activeIncidents = incidents?.filter(i => i.status !== 'COMPLETED').length || 0

    // Mock calculation for avg response time
    const avgResponseTime = "4m 32s"

    return (
        <div className="flex-1 space-y-6 p-8 pt-6 bg-black">
            <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tight text-white">Dashboard</h2>
                <p className="text-zinc-400">Emergency dispatch operations overview</p>
            </div>
            <KPIGrid
                totalAmbulances={totalAmbulances}
                availableAmbulances={availableAmbulances}
                activeIncidents={activeIncidents}
                avgResponseTime={avgResponseTime}
            />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <PerformanceChart />
                <ActivityFeed activities={activities || []} />
            </div>
        </div>
    )
}
