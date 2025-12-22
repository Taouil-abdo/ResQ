import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import AmbulanceTable from "@/components/AmbulanceTable";
import { Ambulance } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Loader2 } from "lucide-react";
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
import { useToast } from "@/hooks/use-toast";

export default function FleetManagement() {
  const [activeTab, setActiveTab] = useState("all");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();

  // Form state for new ambulance
  const [newAmbulance, setNewAmbulance] = useState({
    callSign: "",
    status: "available",
    crew: "",
    latitude: 48.8566,
    longitude: 2.3522,
    equipment: [] as string[],
  });

  const { data: ambulances = [], isLoading } = useQuery<Ambulance[]>({
    queryKey: ["/api/ambulances"],
  });

  const createMutation = useMutation({
    mutationFn: async (data: typeof newAmbulance) => {
      return await apiRequest("POST", "/api/ambulances", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ambulances"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      setIsDialogOpen(false);
      setNewAmbulance({
        callSign: "",
        status: "available",
        crew: "",
        latitude: 48.8566,
        longitude: 2.3522,
        equipment: [],
      });
      toast({ title: "Ambulance added successfully" });
    },
    onError: () => {
      toast({ title: "Failed to add ambulance", variant: "destructive" });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      return await apiRequest("PATCH", `/api/ambulances/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/ambulances"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({ title: "Status updated" });
    },
    onError: () => {
      toast({ title: "Failed to update status", variant: "destructive" });
    },
  });

  const handleStatusChange = (id: number, newStatus: "available" | "busy" | "maintenance") => {
    updateMutation.mutate({ id, status: newStatus });
  };

  const handleAddAmbulance = () => {
    if (!newAmbulance.callSign || !newAmbulance.crew) {
      toast({ title: "Please fill in all required fields", variant: "destructive" });
      return;
    }
    createMutation.mutate(newAmbulance);
  };

  const filteredAmbulances = activeTab === "all" 
    ? ambulances 
    : ambulances.filter(amb => amb.status === activeTab);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold">Fleet Management</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your ambulance fleet</p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-ambulance">
              <Plus className="h-4 w-4 mr-2" />
              Add Ambulance
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Ambulance</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div>
                <Label htmlFor="callSign">Call Sign</Label>
                <Input
                  id="callSign"
                  placeholder="AMB-101"
                  value={newAmbulance.callSign}
                  onChange={(e) => setNewAmbulance({ ...newAmbulance, callSign: e.target.value })}
                  data-testid="input-call-sign"
                />
              </div>
              <div>
                <Label htmlFor="crew">Crew</Label>
                <Input
                  id="crew"
                  placeholder="Team A"
                  value={newAmbulance.crew}
                  onChange={(e) => setNewAmbulance({ ...newAmbulance, crew: e.target.value })}
                  data-testid="input-crew"
                />
              </div>
              <div>
                <Label htmlFor="status">Status</Label>
                <Select
                  value={newAmbulance.status}
                  onValueChange={(value) => setNewAmbulance({ ...newAmbulance, status: value })}
                >
                  <SelectTrigger data-testid="select-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="available">Available</SelectItem>
                    <SelectItem value="busy">Busy</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="latitude">Latitude</Label>
                  <Input
                    id="latitude"
                    type="number"
                    step="0.0001"
                    value={newAmbulance.latitude}
                    onChange={(e) => setNewAmbulance({ ...newAmbulance, latitude: parseFloat(e.target.value) })}
                    data-testid="input-latitude"
                  />
                </div>
                <div>
                  <Label htmlFor="longitude">Longitude</Label>
                  <Input
                    id="longitude"
                    type="number"
                    step="0.0001"
                    value={newAmbulance.longitude}
                    onChange={(e) => setNewAmbulance({ ...newAmbulance, longitude: parseFloat(e.target.value) })}
                    data-testid="input-longitude"
                  />
                </div>
              </div>
              <Button 
                onClick={handleAddAmbulance} 
                className="w-full"
                disabled={createMutation.isPending}
                data-testid="button-submit-ambulance"
              >
                {createMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : null}
                Add Ambulance
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all" data-testid="tab-all">All ({ambulances.length})</TabsTrigger>
          <TabsTrigger value="available" data-testid="tab-available">
            Available ({ambulances.filter(a => a.status === "available").length})
          </TabsTrigger>
          <TabsTrigger value="busy" data-testid="tab-busy">
            Busy ({ambulances.filter(a => a.status === "busy").length})
          </TabsTrigger>
          <TabsTrigger value="maintenance" data-testid="tab-maintenance">
            Maintenance ({ambulances.filter(a => a.status === "maintenance").length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          <AmbulanceTable 
            ambulances={filteredAmbulances}
            onStatusChange={handleStatusChange}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
