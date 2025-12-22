import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import type { Incident } from '@/services/api'

interface DeleteConfirmDialogProps {
    open: boolean
    onOpenChange: (open: boolean) => void
    onConfirm: () => void
    incident: Incident | null
    isLoading?: boolean
}

export function DeleteConfirmDialog({ open, onOpenChange, onConfirm, incident, isLoading }: DeleteConfirmDialogProps) {
    if (!incident) return null

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="bg-zinc-950 border-zinc-800 text-white sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-white">Delete Incident</DialogTitle>
                    <DialogDescription className="text-zinc-400">
                        Are you sure you want to delete this incident? This action cannot be undone.
                    </DialogDescription>
                </DialogHeader>
                <div className="py-4 space-y-2">
                    <p className="text-sm text-zinc-300">
                        <span className="font-semibold">ID:</span> #{incident.id}
                    </p>
                    <p className="text-sm text-zinc-300">
                        <span className="font-semibold">Patient:</span> {incident.patientName}
                    </p>
                    <p className="text-sm text-zinc-300">
                        <span className="font-semibold">Address:</span> {incident.address}
                    </p>
                </div>
                <DialogFooter>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => onOpenChange(false)}
                        disabled={isLoading}
                        className="border-zinc-700 text-zinc-300 hover:bg-zinc-800"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="button"
                        variant="destructive"
                        onClick={onConfirm}
                        disabled={isLoading}
                    >
                        {isLoading ? 'Deleting...' : 'Delete'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
