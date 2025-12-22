import AmbulanceTable from "../AmbulanceTable";

export default function AmbulanceTableExample() {
  const mockAmbulances = [
    { id: "1", callSign: "AMB-101", status: "available" as const, latitude: 48.8606, longitude: 2.3376, equipment: ["Defibrillator", "Oxygen"], crew: "Team A" },
    { id: "2", callSign: "AMB-205", status: "busy" as const, latitude: 48.8566, longitude: 2.3522, equipment: ["Defibrillator", "Stretcher"], crew: "Team B" },
    { id: "3", callSign: "AMB-312", status: "available" as const, latitude: 48.8496, longitude: 2.3430, equipment: ["First Aid Kit"], crew: "Team C" },
    { id: "4", callSign: "AMB-150", status: "maintenance" as const, latitude: 48.8526, longitude: 2.3488, equipment: ["Defibrillator", "Oxygen", "Stretcher"], crew: "Team D" },
  ];

  return (
    <AmbulanceTable 
      ambulances={mockAmbulances}
      onStatusChange={(id, newStatus) => console.log(`Change ambulance ${id} to ${newStatus}`)}
    />
  );
}
