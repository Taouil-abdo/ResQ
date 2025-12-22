import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import type { Incident } from '@/services/api'

interface IncidentDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onSubmit: (data: Partial<Incident>) => void
    incident?: Incident | null
    isLoading?: boolean
}

export function IncidentDialog({ open, onOpenChange, onSubmit, incident, isLoading }: IncidentDialogProps) {
    const [formData, setFormData] = useState({
        address: '',
        patientName: '',
        severity: 'MODERATE' as 'CRITICAL' | 'MODERATE' | 'LOW',
        status: 'PENDING' as 'PENDING' | 'IN_PROGRESS' | 'COMPLETED',
        lat: 0,
        lng: 0,
        assignedAmbulanceId: null as number | null,
    })

    const [errors, setErrors] = useState<Record<string, string>>({})

    // Populate form when editing
    useEffect(() => {
        if (incident) {
            setFormData({
                address: incident.address,
                patientName: incident.patientName,
                severity: incident.severity,
                status: incident.status,
                lat: incident.lat,
                lng: incident.lng,
                assignedAmbulanceId: incident.assignedAmbulanceId,
            })
        } else {
            // Reset form for new incident
            setFormData({
                address: '',
                patientName: '',
                severity: 'MODERATE',
                status: 'PENDING',
                lat: 48.8566,
                lng: 2.3522,
                assignedAmbulanceId: null,
            })
        }
        setErrors({})
    }, [incident, open])

    const validate = () => {
        const newErrors: Record<string, string> = {}

        if (!formData.address || formData.address.length < 5) {
            newErrors.address = 'Address must be at least 5 characters'
        }
        if (!formData.patientName || formData.patientName.length < 2) {
            newErrors.patientName = 'Patient name must be at least 2 characters'
        }
        if (!formData.lat || formData.lat < -90 || formData.lat > 90) {
            newErrors.lat = 'Latitude must be between -90 and 90'
        }
        if (!formData.lng || formData.lng < -180 || formData.lng > 180) {
            newErrors.lng = 'Longitude must be between -180 and 180'
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (validate()) {
            onSubmit(formData)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-zinc-950 border-zinc-800 text-white sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="text-white">
                        {incident ? 'Edit Incident' : 'Create New Incident'}
                    </DialogTitle>
                </DialogHeader>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="address" className="text-zinc-300">Address *</Label>
                        <Input
                            id="address"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            placeholder="123 Main St, Paris"
                            className="bg-zinc-900 border-zinc-700 text-white"
                        />
                        {errors.address && <p className="text-xs text-red-500">{errors.address}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="patientName" className="text-zinc-300">Patient Name *</Label>
                        <Input
                            id="patientName"
                            value={formData.patientName}
                            onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                            placeholder="John Doe"
                            className="bg-zinc-900 border-zinc-700 text-white"
                        />
                        {errors.patientName && <p className="text-xs text-red-500">{errors.patientName}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="severity" className="text-zinc-300">Severity *</Label>
                            <Select
                                value={formData.severity}
                                onValueChange={(value: any) => setFormData({ ...formData, severity: value })}
                            >
                                <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-zinc-900 border-zinc-700">
                                    <SelectItem value="CRITICAL">Critical</SelectItem>
                                    <SelectItem value="MODERATE">Moderate</SelectItem>
                                    <SelectItem value="LOW">Low</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="status" className="text-zinc-300">Status *</Label>
                            <Select
                                value={formData.status}
                                onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                            >
                                <SelectTrigger className="bg-zinc-900 border-zinc-700 text-white">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-zinc-900 border-zinc-700">
                                    <SelectItem value="PENDING">Pending</SelectItem>
                                    <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                                    <SelectItem value="COMPLETED">Completed</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="lat" className="text-zinc-300">Latitude *</Label>
                            <Input
                                id="lat"
                                type="number"
                                step="0.0001"
                                value={formData.lat}
                                onChange={(e) => setFormData({ ...formData, lat: parseFloat(e.target.value) })}
                                className="bg-zinc-900 border-zinc-700 text-white"
                            />
                            {errors.lat && <p className="text-xs text-red-500">{errors.lat}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="lng" className="text-zinc-300">Longitude *</Label>
                            <Input
                                id="lng"
                                type="number"
                                step="0.0001"
                                value={formData.lng}
                                onChange={(e) => setFormData({ ...formData, lng: parseFloat(e.target.value) })}
                                className="bg-zinc-900 border-zinc-700 text-white"
                            />
                            {errors.lng && <p className="text-xs text-red-500">{errors.lng}</p>}
                        </div>
                    </div>

                    <DialogFooter>
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => onOpenChange(false)}
                            className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="bg-primary hover:bg-primary/90"
                        >
                            {isLoading ? 'Saving...' : incident ? 'Update' : 'Create'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
