import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/services/api'
import { Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useForm } from 'react-hook-form'

export default function FleetManagement() {

    const queryClient = useQueryClient()

    const { data: ambulances, isLoading } = useQuery({
        queryKey: ['ambulances'],
        queryFn: api.getAmbulances,
    })

    const updateStatusMutation = useMutation({

        mutationFn: ({ id, status }: { id: number, status: string }) =>
            api.updateAmbulanceStatus(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ambulances'] })
        }

    })

    const createAmbulanceMutation = useMutation({
        mutationFn: api.createAmbulance,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ambulances'] })
        }
    })

    const deleteAmbulanceMutation = useMutation({
        mutationFn: api.deleteAmbulance,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['ambulances'] })
        }
    })

    const { register, handleSubmit, reset } = useForm()

    const onSubmit = (data) => {
        createAmbulanceMutation.mutate({
            name: data.name,
            type: data.type,
            crew: data.crew.split(','),
            status: 'AVAILABLE',
            lat: 0,
            lng: 0,
        })
        reset()
    }

    if (isLoading) {
        return (
            <div className="flex h-full items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }

    return (
        <div className="flex-1 space-y-4 p-8 pt-6 bg-black">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl text-gray-600 font-bold tracking-tight">Fleet Management</h2>
                <Dialog>
                    <DialogTrigger asChild>
                        <Button variant="default">Add Ambulance</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle >Add New Ambulance</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="space-y-4">
                                <Input {...register('name')} placeholder="Ambulance Name" required />
                                <Input {...register('type')} placeholder="Type (ALS/BLS)" required />
                                <Input {...register('crew')} placeholder="Crew (comma-separated)" required />
                            </div>
                            <Button type="submit" className="mt-4">Submit</Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>ID</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Crew</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {ambulances?.map((ambulance) => (
                            <TableRow key={ambulance.id}>
                                <TableCell className="font-medium text-gray-300">{ambulance.id}</TableCell>
                                <TableCell className='text-gray-300'>{ambulance.name}</TableCell>
                                <TableCell className='text-gray-300'>{ambulance.type}</TableCell>
                                <TableCell className='text-gray-300'>{ambulance.crew.join(', ')}</TableCell>
                                <TableCell className='text-gray-300'>
                                    <Badge variant={
                                        ambulance.status === 'AVAILABLE' ? 'default' :
                                            ambulance.status === 'BUSY' ? 'destructive' : 'secondary'
                                    }>
                                        {ambulance.status}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    <Select
                                        defaultValue={ambulance.status}
                                        onValueChange={(value) => updateStatusMutation.mutate({ id: ambulance.id, status: value })}
                                    >
                                        <SelectTrigger className="w-[140px]">
                                            <SelectValue placeholder="Select status" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="AVAILABLE">Available</SelectItem>
                                            <SelectItem value="BUSY">Busy</SelectItem>
                                            <SelectItem value="MAINTENANCE">Maintenance</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </TableCell>
                                <TableCell>
                                    <Button
                                        variant="destructive"
                                        onClick={() => deleteAmbulanceMutation.mutate(ambulance.id)}
                                    >
                                        Delete
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
