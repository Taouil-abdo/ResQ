import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import StatusBadge from "./StatusBadge";
import { Ambulance } from "@shared/schema";

interface AmbulanceTableProps {
  ambulances: Ambulance[];
  onStatusChange?: (id: number, newStatus: "available" | "busy" | "maintenance") => void;
}

export default function AmbulanceTable({ ambulances, onStatusChange }: AmbulanceTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Call Sign</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Crew</TableHead>
          <TableHead>Equipment</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {ambulances.length === 0 ? (
          <TableRow>
            <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
              No ambulances found
            </TableCell>
          </TableRow>
        ) : (
          ambulances.map((ambulance) => (
            <TableRow key={ambulance.id} data-testid={`row-ambulance-${ambulance.id}`}>
              <TableCell className="font-medium" data-testid="text-callsign">{ambulance.callSign}</TableCell>
              <TableCell>
                <StatusBadge status={ambulance.status as "available" | "busy" | "maintenance"} />
              </TableCell>
              <TableCell data-testid="text-crew">{ambulance.crew}</TableCell>
              <TableCell data-testid="text-equipment">{ambulance.equipment?.join(", ") || "None"}</TableCell>
              <TableCell className="text-xs text-muted-foreground" data-testid="text-location">
                {ambulance.latitude.toFixed(4)}, {ambulance.longitude.toFixed(4)}
              </TableCell>
              <TableCell>
                <Button 
                  size="sm" 
                  variant="outline"
                  onClick={() => onStatusChange?.(ambulance.id, ambulance.status === "available" ? "maintenance" : "available")}
                  data-testid={`button-change-status-${ambulance.id}`}
                >
                  Change Status
                </Button>
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
}
