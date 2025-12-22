import SimpleMap from "../SimpleMap";

export default function SimpleMapExample() {
  const mockAmbulances = [
    { id: "1", callSign: "AMB-101", status: "available" as const, latitude: 48.8606, longitude: 2.3376, equipment: ["Defibrillator", "Oxygen"], crew: "Team A" },
    { id: "2", callSign: "AMB-205", status: "busy" as const, latitude: 48.8566, longitude: 2.3522, equipment: ["Defibrillator", "Stretcher"], crew: "Team B" },
    { id: "3", callSign: "AMB-312", status: "available" as const, latitude: 48.8496, longitude: 2.3430, equipment: ["First Aid Kit"], crew: "Team C" },
  ];

  const mockIncidents = [
    { id: "1", address: "123 Main Street", patientName: "John Doe", severity: "critical" as const, status: "waiting" as const, latitude: 48.8656, longitude: 2.3612, createdAt: new Date().toISOString() },
    { id: "2", address: "456 Park Avenue", patientName: "Jane Smith", severity: "moderate" as const, status: "inprogress" as const, latitude: 48.8526, longitude: 2.3488, assignedAmbulance: "AMB-205", createdAt: new Date().toISOString() },
  ];

  return (
    <div className="h-96 w-full">
      <SimpleMap 
        ambulances={mockAmbulances} 
        incidents={mockIncidents}
        onIncidentClick={(incident) => console.log("Incident clicked:", incident)}
      />
    </div>
  );
}
