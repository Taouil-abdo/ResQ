import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type ActivityLog } from "@/services/api"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Ambulance, AlertTriangle, Clock, CheckCircle2 } from "lucide-react"

interface ActivityFeedProps {
    activities: ActivityLog[]
}

// Helper function to get relative time
function getRelativeTime(timestamp: string): string {
    const now = new Date()
    const past = new Date(timestamp)
    const diffMs = now.getTime() - past.getTime()
    const diffMins = Math.floor(diffMs / 60000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins} min ago`
    const diffHours = Math.floor(diffMins / 60)
    if (diffHours < 24) return `${diffHours}h ago`
    const diffDays = Math.floor(diffHours / 24)
    return `${diffDays}d ago`
}

// Helper function to determine activity type and styling
function getActivityStyle(message: string) {
    if (message.toLowerCase().includes('critical') || message.toLowerCase().includes('accident')) {
        return {
            icon: AlertTriangle,
            iconColor: 'text-red-500',
            bgColor: 'bg-red-500/10',
            badge: 'Critical',
            badgeVariant: 'destructive' as const
        }
    }
    if (message.toLowerCase().includes('resolved') || message.toLowerCase().includes('transported')) {
        return {
            icon: CheckCircle2,
            iconColor: 'text-green-500',
            bgColor: 'bg-green-500/10',
            badge: null,
            badgeVariant: null
        }
    }
    if (message.toLowerCase().includes('assigned')) {
        return {
            icon: Ambulance,
            iconColor: 'text-blue-500',
            bgColor: 'bg-blue-500/10',
            badge: null,
            badgeVariant: null
        }
    }
    return {
        icon: Clock,
        iconColor: 'text-zinc-500',
        bgColor: 'bg-zinc-500/10',
        badge: null,
        badgeVariant: null
    }
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
    // Mock activities for better demonstration
    const mockActivities = [
        {
            id: 1,
            type: 'AMBULANCE_ASSIGNED',
            message: 'AM-042 assigned to incident at Main St',
            timestamp: new Date(Date.now() - 2 * 60000).toISOString()
        },
        {
            id: 2,
            type: 'INCIDENT_RESOLVED',
            message: 'Incident Resolved - Cardiac event - Patient transported',
            timestamp: new Date(Date.now() - 5 * 60000).toISOString()
        },
        {
            id: 3,
            type: 'FLEET_STATUS',
            message: 'Fleet Status Update - AM-018 moved to maintenance',
            timestamp: new Date(Date.now() - 12 * 60000).toISOString()
        },
        {
            id: 4,
            type: 'NEW_INCIDENT',
            message: 'New Incident - Traffic accident reported on Highway 5',
            timestamp: new Date(Date.now() - 18 * 60000).toISOString()
        },
    ]

    const displayActivities = activities.length > 0 ? activities : mockActivities

    return (
        <Card className="col-span-3 bg-zinc-950 border-zinc-800">
            <CardHeader>
                <CardTitle className="text-white">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[350px] pr-4">
                    <div className="space-y-4">
                        {displayActivities.map((activity) => {
                            const style = getActivityStyle(activity.message)
                            const Icon = style.icon

                            return (
                                <div key={activity.id} className="flex items-start gap-3">
                                    <div className={`rounded-full p-2 ${style.bgColor} mt-0.5`}>
                                        <Icon className={`h-4 w-4 ${style.iconColor}`} />
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <div className="flex items-center gap-2">
                                            <p className="text-sm font-medium text-white leading-none">
                                                {activity.message.split(' - ')[0]}
                                            </p>
                                            {style.badge && (
                                                <Badge variant={style.badgeVariant} className="text-xs">
                                                    {style.badge}
                                                </Badge>
                                            )}
                                        </div>
                                        {activity.message.includes(' - ') && (
                                            <p className="text-sm text-zinc-400">
                                                {activity.message.split(' - ').slice(1).join(' - ')}
                                            </p>
                                        )}
                                        <p className="text-xs text-zinc-500">
                                            {getRelativeTime(activity.timestamp)}
                                        </p>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    )
}
