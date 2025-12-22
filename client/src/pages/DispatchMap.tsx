import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import SimpleMap from "@/components/SimpleMap";
import { Ambulance, Incident } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatusBadge from "@/components/StatusBadge";
import { X, Plus, Loader2, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function DispatchMap() {
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  // Form state for new incident
  const [newIncident, setNewIncident] = useState({
    address: "",
    patientName: "",
    severity: "moderate",
    status: "waiting",
    latitude: 48.8566,
    longitude: 2.3522,
  });

  const { data: ambulances = [], isLoading: ambulancesLoading } = useQuery<Ambulance[]>({
    queryKey: ["/api/ambulances"],
  });

  const { data: incidents = [], isLoading: incidentsLoading } = useQuery<Incident[]>({
    queryKey: ["/api/incidents/active"],
  });

  const createIncidentMutation = useMutation({
    mutationFn: async (data: typeof newIncident) => {
      return await apiRequest("POST", "/api/incidents", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/incidents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/incidents/active"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      setIsDialogOpen(false);
      setNewIncident({
        address: "",
        patientName: "",
        severity: "moderate",
        status: "waiting",
        latitude: 48.8566,
        longitude: 2.3522,
      });
      toast({ title: "Incident created successfully" });
    },
    onError: () => {
      toast({ title: "Failed to create incident", variant: "destructive" });
    },
  });

  const assignMutation = useMutation({
    mutationFn: async ({ incidentId, ambulanceId }: { incidentId: number; ambulanceId: number }) => {
      return await apiRequest("POST", `/api/incidents/${incidentId}/assign`, { ambulanceId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/incidents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/incidents/active"] });
      queryClient.invalidateQueries({ queryKey: ["/api/ambulances"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      setSelectedIncident(null);
      toast({ title: "Ambulance assigned successfully" });
    },
    onError: () => {
      toast({ title: "Failed to assign ambulance", variant: "destructive" });
    },
  });

  const completeMutation = useMutation({
    mutationFn: async (incidentId: number) => {
      return await apiRequest("POST", `/api/incidents/${incidentId}/complete`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/incidents"] });
      queryClient.invalidateQueries({ queryKey: ["/api/incidents/active"] });
      queryClient.invalidateQueries({ queryKey: ["/api/incidents/completed"] });
      queryClient.invalidateQueries({ queryKey: ["/api/ambulances"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      setSelectedIncident(null);
      toast({ title: "Incident marked as completed" });
    },
    onError: () => {
      toast({ title: "Failed to complete incident", variant: "destructive" });
    },
  });

  const availableAmbulances = ambulances.filter(amb => amb.status === "available");

  const handleAssign = (ambulanceId: number) => {
    if (selectedIncident) {
      assignMutation.mutate({ incidentId: selectedIncident.id, ambulanceId });
    }
  };

  const handleComplete = () => {
    if (selectedIncident) {
      completeMutation.mutate(selectedIncident.id);
    }
  };

  const handleCreateIncident = () => {
    if (!newIncident.address || !newIncident.patientName) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    createIncidentMutation.mutate(newIncident);
  };

  const getAssignedAmbulance = (ambulanceId: number | null) => {
    if (!ambulanceId) return null;
    return ambulances.find(a => a.id === ambulanceId);
  };

  const isLoading = ambulancesLoading || incidentsLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-4rem)]">
      <div className="flex-1 relative">
        <SimpleMap 
          ambulances={ambulances} 
          incidents={incidents}
          onIncidentClick={setSelectedIncident}
        />
        
        <div className="absolute top-4 left-4 flex gap-2">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button data-testid="button-new-incident">
                <Plus className="h-4 w-4 mr-2" />
                New Incident
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Report New Incident</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label htmlFor="patientName">Patient Name</Label>
                  <Input
                    id="patientName"
                    placeholder="John Doe"
                    value={newIncident.patientName}
                    onChange={(e) => setNewIncident({ ...newIncident, patientName: e.target.value })}
                    data-testid="input-patient-name"
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    placeholder="123 Main Street, Paris"
                    value={newIncident.address}
                    onChange={(e) => setNewIncident({ ...newIncident, address: e.target.value })}
                    data-testid="input-address"
                  />
                </div>
                <div>
                  <Label htmlFor="severity">Severity</Label>
                  <Select
                    value={newIncident.severity}
                    onValueChange={(value) => setNewIncident({ ...newIncident, severity: value })}
                  >
                    <SelectTrigger data-testid="select-severity">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="minor">Minor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="incidentLatitude">Latitude</Label>
                    <Input
                      id="incidentLatitude"
                      type="number"
                      step="0.0001"
                      value={newIncident.latitude}
                      onChange={(e) => setNewIncident({ ...newIncident, latitude: parseFloat(e.target.value) })}
                      data-testid="input-incident-latitude"
                    />
                  </div>
                  <div>
                    <Label htmlFor="incidentLongitude">Longitude</Label>
                    <Input
                      id="incidentLongitude"
                      type="number"
                      step="0.0001"
                      value={newIncident.longitude}
                      onChange={(e) => setNewIncident({ ...newIncident, longitude: parseFloat(e.target.value) })}
                      data-testid="input-incident-longitude"
                    />
                  </div>
                </div>
                <Button 
                  onClick={handleCreateIncident}
                  className="w-full"
                  disabled={createIncidentMutation.isPending}
                  data-testid="button-submit-incident"
                >
                  {createIncidentMutation.isPending ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : null}
                  Create Incident
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="absolute bottom-4 left-4 bg-background/90 p-3 rounded-lg border">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span>Busy</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-400"></div>
              <span>Maintenance</span>
            </div>
          </div>
        </div>
      </div>

      {selectedIncident && (
        <div className="w-96 bg-background border-l p-6 overflow-y-auto">
          <div className="flex items-start justify-between mb-4 gap-2">
            <div>
              <h2 className="text-lg font-semibold">Incident Details</h2>
              <StatusBadge status={selectedIncident.severity as "critical" | "moderate" | "minor"} />
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => setSelectedIncident(null)}
              data-testid="button-close-panel"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Patient</p>
              <p className="font-medium" data-testid="text-patient-name">{selectedIncident.patientName}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Address</p>
              <p className="font-medium" data-testid="text-incident-address">{selectedIncident.address}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <StatusBadge status={selectedIncident.status as "waiting" | "inprogress" | "completed"} />
            </div>

            {selectedIncident.assignedAmbulanceId && (
              <div>
                <p className="text-sm text-muted-foreground">Assigned Ambulance</p>
                <p className="font-medium">{getAssignedAmbulance(selectedIncident.assignedAmbulanceId)?.callSign || "N/A"}</p>
              </div>
            )}

            {selectedIncident.status === "inprogress" && (
              <Button 
                onClick={handleComplete}
                disabled={completeMutation.isPending}
                className="w-full"
                variant="outline"
                data-testid="button-complete-incident"
              >
                {completeMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                  <CheckCircle className="h-4 w-4 mr-2" />
                )}
                Mark as Completed
              </Button>
            )}

            {!selectedIncident.assignedAmbulanceId && selectedIncident.status === "waiting" && (
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="text-base">Assign Ambulance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {availableAmbulances.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No available ambulances</p>
                  ) : (
                    availableAmbulances.map((ambulance) => (
                      <div key={ambulance.id} className="flex items-center justify-between p-3 border rounded-md gap-2">
                        <div>
                          <p className="font-medium text-sm">{ambulance.callSign}</p>
                          <p className="text-xs text-muted-foreground">{ambulance.crew}</p>
                        </div>
                        <Button 
                          size="sm"
                          onClick={() => handleAssign(ambulance.id)}
                          disabled={assignMutation.isPending}
                          data-testid={`button-assign-${ambulance.id}`}
                        >
                          {assignMutation.isPending ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                          ) : (
                            "Assign"
                          )}
                        </Button>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
