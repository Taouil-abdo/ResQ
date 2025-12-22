import KPICard from "../KPICard";
import { Ambulance, Activity, Clock } from "lucide-react";

export default function KPICardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <KPICard title="Available Ambulances" value="8" icon={Ambulance} trend="+2 from yesterday" />
      <KPICard title="Active Incidents" value="3" icon={Activity} trend="2 critical" />
      <KPICard title="Avg Response Time" value="6.2 min" icon={Clock} trend="-1.3 min this week" />
    </div>
  );
}
