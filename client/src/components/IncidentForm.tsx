import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface IncidentFormData {
  address: string;
  patientName: string;
  severity: "critical" | "moderate" | "minor";
}

interface IncidentFormProps {
  onSubmit: (data: IncidentFormData) => void;
}

export default function IncidentForm({ onSubmit }: IncidentFormProps) {
  const [formData, setFormData] = useState<IncidentFormData>({
    address: "",
    patientName: "",
    severity: "moderate",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ address: "", patientName: "", severity: "moderate" });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Create New Incident</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input
              id="address"
              placeholder="Enter incident address"
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              required
              data-testid="input-address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="patientName">Patient Name</Label>
            <Input
              id="patientName"
              placeholder="Enter patient name"
              value={formData.patientName}
              onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
              required
              data-testid="input-patient-name"
            />
          </div>

          <div className="space-y-2">
            <Label>Severity Level</Label>
            <RadioGroup
              value={formData.severity}
              onValueChange={(value) => setFormData({ ...formData, severity: value as "critical" | "moderate" | "minor" })}
              data-testid="radio-severity"
            >
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="critical" id="critical" />
                <Label htmlFor="critical" className="text-status-critical font-medium cursor-pointer">Critical</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="moderate" id="moderate" />
                <Label htmlFor="moderate" className="text-status-moderate font-medium cursor-pointer">Moderate</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="minor" id="minor" />
                <Label htmlFor="minor" className="text-status-minor font-medium cursor-pointer">Minor</Label>
              </div>
            </RadioGroup>
          </div>

          <Button type="submit" className="w-full" data-testid="button-create-incident">
            Create Incident
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
