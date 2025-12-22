import { Button } from "@/components/ui/button"
import { type Ambulance } from "@/services/api"

interface AmbulanceFilterProps {
    filter: Ambulance['status'] | 'ALL'
    setFilter: (filter: Ambulance['status'] | 'ALL') => void
}

export function AmbulanceFilter({ filter, setFilter }: AmbulanceFilterProps) {
    return (
        <div className="absolute top-4 right-4 z-[1000] bg-white p-2 rounded-md shadow-md flex gap-2">
            <Button
                variant={filter === 'ALL' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('ALL')}
            >
                All
            </Button>
            <Button
                variant={filter === 'AVAILABLE' ? 'default' : 'outline'}
                size="sm"
                className={filter === 'AVAILABLE' ? 'bg-green-500 hover:bg-green-600' : 'text-green-600 border-green-200 hover:bg-green-50'}
                onClick={() => setFilter('AVAILABLE')}
            >
                Available
            </Button>
            <Button
                variant={filter === 'BUSY' ? 'default' : 'outline'}
                size="sm"
                className={filter === 'BUSY' ? 'bg-red-500 hover:bg-red-600' : 'text-red-600 border-red-200 hover:bg-red-50'}
                onClick={() => setFilter('BUSY')}
            >
                Busy
            </Button>
        </div>
    )
}
