import { useQuery } from "@tanstack/react-query";
import { Ambulance, Activity, Clock, Loader2 } from "lucide-react";
import KPICard from "@/components/KPICard";
import ActivityFeed from "@/components/ActivityFeed";
import { Incident, Ambulance as AmbulanceType } from "@shared/schema";

interface Stats {
  totalAmbulances: number;
  availableAmbulances: number;
  busyAmbulances: number;
  maintenanceAmbulances: number;
  activeIncidents: number;
  completedIncidents: number;
  totalIncidents: number;
  criticalIncidents: number;
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<Stats>({
    queryKey: ["/api/stats"],
  });

  const { data: incidents = [], isLoading: incidentsLoading } = useQuery<Incident[]>({
    queryKey: ["/api/incidents"],
  });

  const { data: ambulances = [], isLoading: ambulancesLoading } = useQuery<AmbulanceType[]>({
    queryKey: ["/api/ambulances"],
  });

  const isLoading = statsLoading || incidentsLoading || ambulancesLoading;

  // Build recent activities from actual data
  const recentActivities = incidents.slice(0, 6).map((incident) => {
    const ambulance = ambulances.find(a => a.id === incident.assignedAmbulanceId);
    
    let action = "";
    let status: "critical" | "completed" | "available" | "moderate" | "maintenance" | "busy" = "moderate";
    
    if (incident.status === "completed") {
      action = `${ambulance?.callSign || "Ambulance"} completed transport for ${incident.patientName}`;
      status = "completed";
    } else if (incident.status === "inprogress") {
      action = `${ambulance?.callSign || "Ambulance"} responding to ${incident.severity} incident at ${incident.address}`;
      status = incident.severity === "critical" ? "critical" : incident.severity === "moderate" ? "moderate" : "available";
    } else {
      action = `New incident reported: ${incident.patientName} at ${incident.address}`;
      status = incident.severity === "critical" ? "critical" : "moderate";
    }
    
    const timeDiff = Date.now() - new Date(incident.createdAt || Date.now()).getTime();
    const mins = Math.floor(timeDiff / 60000);
    const time = mins < 60 ? `${mins} minutes ago` : `${Math.floor(mins / 60)} hours ago`;
    
    return {
      id: incident.id.toString(),
      action,
      time,
      status,
    };
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview of ambulance dispatch operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <KPICard 
          title="Available Ambulances" 
          value={stats?.availableAmbulances?.toString() || "0"} 
          icon={Ambulance} 
          trend={`${stats?.totalAmbulances || 0} total in fleet`} 
        />
        <KPICard 
          title="Active Incidents" 
          value={stats?.activeIncidents?.toString() || "0"} 
          icon={Activity} 
          trend={`${stats?.criticalIncidents || 0} critical`} 
        />
        <KPICard 
          title="Completed Today" 
          value={stats?.completedIncidents?.toString() || "0"} 
          icon={Clock} 
          trend={`${stats?.totalIncidents || 0} total incidents`} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityFeed activities={recentActivities} />
        </div>
        <div className="bg-card p-6 rounded-lg border">
          <h2 className="text-lg font-semibold mb-4">Quick Stats</h2>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Total Fleet</p>
              <p className="text-2xl font-bold" data-testid="text-total-fleet">{stats?.totalAmbulances || 0}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Busy Ambulances</p>
              <p className="text-2xl font-bold" data-testid="text-busy-ambulances">{stats?.busyAmbulances || 0}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">In Maintenance</p>
              <p className="text-2xl font-bold" data-testid="text-maintenance">{stats?.maintenanceAmbulances || 0}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
