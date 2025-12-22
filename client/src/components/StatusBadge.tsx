import { Badge } from "@/components/ui/badge";

type StatusType = "available" | "busy" | "maintenance" | "critical" | "moderate" | "minor" | "waiting" | "inprogress" | "completed";

interface StatusBadgeProps {
  status: StatusType;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const getStatusColor = (status: StatusType) => {
    switch (status) {
      case "available":
      case "completed":
      case "minor":
        return "bg-status-available text-white";
      case "busy":
      case "inprogress":
      case "moderate":
        return "bg-status-moderate text-white";
      case "maintenance":
        return "bg-status-maintenance text-white";
      case "critical":
      case "waiting":
        return "bg-status-critical text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusLabel = (status: StatusType) => {
    switch (status) {
      case "inprogress":
        return "In Progress";
      default:
        return status.charAt(0).toUpperCase() + status.slice(1);
    }
  };

  return (
    <Badge className={`${getStatusColor(status)} rounded-full px-3 py-1 text-xs`} data-testid={`badge-status-${status}`}>
      {getStatusLabel(status)}
    </Badge>
  );
}
