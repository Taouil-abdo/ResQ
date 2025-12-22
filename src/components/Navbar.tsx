import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { useAppDispatch ,useAppSelector } from '../store/hooks';
import { logout } from '../store/authSlice';



export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
      const dispatch = useAppDispatch()

  const { isAuthenticated, user } = useAppSelector((state) => state.auth)
    
    const handleLogout = () => {
        dispatch(logout())
    }

    return (
        <>
        {isAuthenticated && (
          <nav className="border-b border-zinc-800 px-4 py-3 flex items-center gap-6 bg-zinc-950 backdrop-blur-sm sticky top-0 z-50">
            <div className="flex items-center justify-between w-full">
              <div className="font-bold text-xl text-primary">ResQ</div>
              <div className="hidden md:flex gap-4 text-sm font-medium flex-1 justify-center">
                <Link to="/" className="text-zinc-400 hover:text-primary transition-colors">Dashboard</Link>
                <Link to="/map" className="text-zinc-400 hover:text-primary transition-colors">Dispatch Map</Link>
                <Link to="/fleet" className="text-zinc-400 hover:text-primary transition-colors">Fleet</Link>
                <Link to="/incidents" className="text-zinc-400 hover:text-primary transition-colors">History</Link>
              </div>
              <div className="hidden md:flex items-center gap-4">
                <div className="text-sm text-muted-foreground">
                  <span className="font-medium text-white">{user?.name}</span>
                  <span className="mx-2">•</span>
                  <span className="capitalize text-zinc-400">{user?.role}</span>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  className="hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-colors"
                >
                  Logout
                </Button>
              </div>
              <div className="md:hidden">
                <Button
                  variant="ghost"
                  onClick={() => setIsOpen(!isOpen)}
                  className="text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                >
                  <span className="sr-only">Open main menu</span>
                  {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
              </div>
            </div>
            {isOpen && (
              <div className="md:hidden bg-zinc-950 shadow-md">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                  <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">Dashboard</Link>
                  <Link to="/map" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">Dispatch Map</Link>
                  <Link to="/fleet" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">Fleet</Link>
                  <Link to="/incidents" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700">History</Link>
                  <div className="text-sm text-muted-foreground mt-2">
                    <span className="font-medium text-white">{user?.name}</span>
                    <span className="mx-2">•</span>
                    <span className="capitalize text-zinc-400">{user?.role}</span>
                  </div>
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    size="sm"
                    className="w-full mt-2 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/50 transition-colors"
                  >
                    Logout
                  </Button>
                </div>
              </div>
            )}
          </nav>
        )}
        </>
    )

}
        

       