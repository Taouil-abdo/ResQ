import ActivityFeed from "../ActivityFeed";

export default function ActivityFeedExample() {
  const mockActivities = [
    { id: "1", action: "AMB-101 assigned to cardiac arrest at Main Street", time: "2 minutes ago", status: "critical" as const },
    { id: "2", action: "AMB-205 completed transport to Central Hospital", time: "15 minutes ago", status: "completed" as const },
    { id: "3", action: "AMB-312 status changed to available", time: "28 minutes ago", status: "available" as const },
    { id: "4", action: "New incident reported: Fall injury at Park Avenue", time: "35 minutes ago", status: "moderate" as const },
    { id: "5", action: "AMB-150 entered maintenance", time: "1 hour ago", status: "maintenance" as const },
  ];

  return <ActivityFeed activities={mockActivities} />;
}
