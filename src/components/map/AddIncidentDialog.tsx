import * as React from "react"
import { useState } from "react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "@/services/api"
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from "@/components/ui/select"
import { Plus } from "lucide-react"

export function AddIncidentDialog() {
    const [open, setOpen] = useState(false)
    const queryClient = useQueryClient()

    const createMutation = useMutation({
        mutationFn: api.createIncident,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['incidents'] })
            setOpen(false)
        }
    })

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)

        createMutation.mutate({
            address: formData.get('address') as string,
            patientName: formData.get('patientName') as string,
            severity: formData.get('severity') as any,
            status: 'PENDING',
            lat: 48.8566 + (Math.random() - 0.5) * 0.1, // Mock location
            lng: 2.3522 + (Math.random() - 0.5) * 0.1, // Mock location
            assignedAmbulanceId: null,
        })
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <div className="shadow-md bg-primary hover:bg-primary/90 cursor-pointer flex items-center px-4 py-2 rounded-md">
                    <Plus className="mr-2 h-4 w-4 text-white" />
                    <span className="text-gray-100">New Incident</span>
                </div>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px] bg-zinc-950 border-zinc-800 text-white">
                <DialogHeader>
                    <DialogTitle className="text-white">Create New Incident</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                        Enter the details of the emergency. Location will be mocked near Paris.
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSubmit}>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="patientName" className="text-right text-zinc-300">
                                Patient
                            </Label>
                            <Input
                                id="patientName"
                                name="patientName"
                                placeholder="John Doe"
                                className="col-span-3 bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="address" className="text-right text-zinc-300">
                                Address
                            </Label>
                            <Input
                                id="address"
                                name="address"
                                placeholder="123 Main St"
                                className="col-span-3 bg-zinc-900 border-zinc-700 text-white placeholder:text-zinc-500"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="severity" className="text-right text-zinc-300">
                                Severity
                            </Label>
                            <select name="severity" id="severity" className="border rounded-md p-2 col-span-3 bg-zinc-900 border-zinc-700 text-white">
                                <option value="LOW" className="hover:bg-zinc-800">Low</option>
                                <option value="MODERATE" className="hover:bg-zinc-800">Moderate</option>
                                <option value="CRITICAL" className="hover:bg-zinc-800">Critical</option>
                            </select>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="submit" disabled={createMutation.isPending} className="bg-primary hover:bg-primary/90">
                            {createMutation.isPending ? "Creating..." : "Create Incident"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
