import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api, type Incident } from '@/services/api'
import { IncidentDialog } from '@/components/IncidentDialog'
import { DeleteConfirmDialog } from '@/components/DeleteConfirmDialog'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { Loader2, Plus, Pencil, Trash2 } from 'lucide-react'
import { useToast } from "@/hooks/use-toast"

export default function IncidentHistory() {
    const [severityFilter, setSeverityFilter] = useState<string>('ALL')
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
    const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)
    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
    const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null)

    const queryClient = useQueryClient()
    const { toast } = useToast()

    const { data: incidents, isLoading } = useQuery({
        queryKey: ['incidents'],
        queryFn: api.getIncidents,
    })

    // Create mutation
    const createMutation = useMutation({
        mutationFn: (data: Partial<Incident>) => api.createIncident(data as any),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['incidents'] })
            setIsCreateDialogOpen(false)
            toast({
                title: "Success",
                description: "Incident created successfully",
            })
        },
        onError: (error: Error) => {
            toast({
                title: "Error",
                description: error.message || "Failed to create incident",
                variant: "destructive",
            })
        },
    })

    // Update mutation
    const updateMutation = useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<Incident> }) =>
            api.updateIncident(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['incidents'] })
            setIsEditDialogOpen(false)
            setSelectedIncident(null)
            toast({
                title: "Success",
                description: "Incident updated successfully",
            })
        },
        onError: (error: Error) => {
            toast({
                title: "Error",
                description: error.message || "Failed to update incident",
                variant: "destructive",
            })
        },
    })

    // Delete mutation
    const deleteMutation = useMutation({
        mutationFn: (id: number) => api.deleteIncident(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['incidents'] })
            setIsDeleteDialogOpen(false)
            setSelectedIncident(null)
            toast({
                title: "Success",
                description: "Incident deleted successfully",
            })
        },
        onError: (error: Error) => {
            toast({
                title: "Error",
                description: error.message || "Failed to delete incident",
                variant: "destructive",
            })
        },
    })

    const handleCreate = (data: Partial<Incident>) => {
        createMutation.mutate(data)
    }

    const handleUpdate = (data: Partial<Incident>) => {
        if (selectedIncident) {
            updateMutation.mutate({ id: selectedIncident.id, data })
        }
    }

    const handleDelete = () => {
        if (selectedIncident) {
            deleteMutation.mutate(selectedIncident.id)
        }
    }

    const handleEdit = (incident: Incident) => {
        setSelectedIncident(incident)
        setIsEditDialogOpen(true)
    }

    const handleDeleteClick = (incident: Incident) => {
        setSelectedIncident(incident)
        setIsDeleteDialogOpen(true)
    }

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center bg-black">
                <Loader2 className="h-8 w-8 animate-spin text-white" />
            </div>
        )
    }

    const filteredIncidents = incidents?.filter(incident => {
        if (severityFilter !== 'ALL' && incident.severity !== severityFilter) return false
        return true
    }) || []

    const sortedIncidents = [...filteredIncidents].sort((a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )

    return (
        <div className="flex-1 space-y-6 p-8 pt-6 bg-black">
            <div className="flex items-center justify-between">
                <div className="space-y-1">
                    <h2 className="text-3xl font-bold tracking-tight text-white">Incident History</h2>
                    <p className="text-zinc-400">Manage and track all emergency incidents</p>
                </div>
                <div className="flex items-center space-x-2">
                    <Select value={severityFilter} onValueChange={setSeverityFilter}>
                        <SelectTrigger className="w-[180px] bg-zinc-950 border-zinc-800 text-white">
                            <SelectValue placeholder="Filter by severity" />
                        </SelectTrigger>
                        <SelectContent className="bg-zinc-950 border-zinc-800">
                            <SelectItem value="ALL">All Severities</SelectItem>
                            <SelectItem value="CRITICAL">Critical</SelectItem>
                            <SelectItem value="MODERATE">Moderate</SelectItem>
                            <SelectItem value="LOW">Low</SelectItem>
                        </SelectContent>
                    </Select>
                    <Button
                        onClick={() => setIsCreateDialogOpen(true)}
                        className="bg-primary hover:bg-primary/90"
                    >
                        <Plus className="h-4 w-4 mr-2" />
                        New Incident
                    </Button>
                </div>
            </div>

            <div className="rounded-md border border-zinc-800 bg-zinc-950">
                <Table>
                    <TableHeader>
                        <TableRow className="border-zinc-800 hover:bg-zinc-900">
                            <TableHead className="text-zinc-400">ID</TableHead>
                            <TableHead className="text-zinc-400">Date</TableHead>
                            <TableHead className="text-zinc-400">Address</TableHead>
                            <TableHead className="text-zinc-400">Patient</TableHead>
                            <TableHead className="text-zinc-400">Severity</TableHead>
                            <TableHead className="text-zinc-400">Status</TableHead>
                            <TableHead className="text-zinc-400">Assigned Unit</TableHead>
                            <TableHead className="text-zinc-400 text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {sortedIncidents.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} className="text-center text-zinc-500 py-8">
                                    No incidents found
                                </TableCell>
                            </TableRow>
                        ) : (
                            sortedIncidents.map((incident) => (
                                <TableRow key={incident.id} className="border-zinc-800 hover:bg-zinc-900">
                                    <TableCell className="font-medium text-white">#{incident.id}</TableCell>
                                    <TableCell className="text-zinc-300">{new Date(incident.createdAt).toLocaleString()}</TableCell>
                                    <TableCell className="text-zinc-300">{incident.address}</TableCell>
                                    <TableCell className="text-zinc-300">{incident.patientName}</TableCell>
                                    <TableCell>
                                        <Badge variant={
                                            incident.severity === 'CRITICAL' ? 'destructive' :
                                                incident.severity === 'MODERATE' ? 'secondary' : 'outline'
                                        }>
                                            {incident.severity}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="border-zinc-700 text-zinc-300">
                                            {incident.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-zinc-300">
                                        {incident.assignedAmbulanceId ? `AMB-${incident.assignedAmbulanceId.toString().padStart(2, '0')}` : '-'}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleEdit(incident)}
                                                className="text-zinc-400 hover:text-white hover:bg-zinc-800"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => handleDeleteClick(incident)}
                                                className="text-zinc-400 hover:text-red-500 hover:bg-zinc-800"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            {/* Create Dialog */}
            <IncidentDialog
                open={isCreateDialogOpen}
                onOpenChange={setIsCreateDialogOpen}
                onSubmit={handleCreate}
                isLoading={createMutation.isPending}
            />

            {/* Edit Dialog */}
            <IncidentDialog
                open={isEditDialogOpen}
                onOpenChange={setIsEditDialogOpen}
                onSubmit={handleUpdate}
                incident={selectedIncident}
                isLoading={updateMutation.isPending}
            />

            {/* Delete Confirmation Dialog */}
            <DeleteConfirmDialog
                open={isDeleteDialogOpen}
                onOpenChange={setIsDeleteDialogOpen}
                onConfirm={handleDelete}
                incident={selectedIncident}
                isLoading={deleteMutation.isPending}
            />
        </div>
    )
}
