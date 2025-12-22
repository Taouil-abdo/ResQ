import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "@/components/StatusBadge";
import { Incident, Ambulance } from "@shared/schema";
import { Loader2 } from "lucide-react";

export default function IncidentHistory() {
  const { data: incidents = [], isLoading: incidentsLoading } = useQuery<Incident[]>({
    queryKey: ["/api/incidents/completed"],
  });

  const { data: ambulances = [] } = useQuery<Ambulance[]>({
    queryKey: ["/api/ambulances"],
  });

  const formatTime = (isoString: string | Date | null) => {
    if (!isoString) return "Unknown";
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHrs = Math.floor(diffMs / 3600000);
    
    if (diffHrs < 1) {
      const diffMins = Math.floor(diffMs / 60000);
      return `${diffMins} minutes ago`;
    } else if (diffHrs < 24) {
      return `${diffHrs} hours ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const getDuration = (incident: Incident) => {
    if (!incident.createdAt || !incident.completedAt) return "N/A";
    const start = new Date(incident.createdAt).getTime();
    const end = new Date(incident.completedAt).getTime();
    const diffMs = end - start;
    const mins = Math.floor(diffMs / 60000);
    return `${mins} min`;
  };

  const getAmbulanceCallSign = (ambulanceId: number | null) => {
    if (!ambulanceId) return "N/A";
    const ambulance = ambulances.find(a => a.id === ambulanceId);
    return ambulance?.callSign || "N/A";
  };

  if (incidentsLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Incident History</h1>
        <p className="text-sm text-muted-foreground mt-1">View all completed incidents</p>
      </div>

      {incidents.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No completed incidents yet
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {incidents.map((incident) => (
            <Card key={incident.id} className="hover-elevate" data-testid={`card-incident-${incident.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div className="flex-1">
                    <CardTitle className="text-base font-semibold">{incident.patientName}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1" data-testid="text-incident-address">
                      {incident.address}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <StatusBadge status={incident.severity as "critical" | "moderate" | "minor"} />
                    <StatusBadge status={incident.status as "completed"} />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Assigned To</p>
                    <p className="font-medium">{getAmbulanceCallSign(incident.assignedAmbulanceId)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Duration</p>
                    <p className="font-medium">{getDuration(incident)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Time</p>
                    <p className="font-medium">{formatTime(incident.createdAt)}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Severity</p>
                    <p className="font-medium capitalize">{incident.severity}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
