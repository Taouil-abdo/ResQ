import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "./StatusBadge";

interface Activity {
  id: string;
  action: string;
  time: string;
  status: "available" | "busy" | "maintenance" | "critical" | "moderate" | "minor" | "waiting" | "inprogress" | "completed";
}

interface ActivityFeedProps {
  activities: Activity[];
}

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start justify-between gap-4 border-b pb-3 last:border-b-0 last:pb-0" data-testid={`activity-${activity.id}`}>
              <div className="flex-1">
                <p className="text-sm" data-testid="text-activity-description">{activity.action}</p>
                <p className="text-xs text-muted-foreground mt-1" data-testid="text-activity-time">{activity.time}</p>
              </div>
              <StatusBadge status={activity.status} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
