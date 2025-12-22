import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './store/hooks'
import { loadUserFromStorage } from './store/authSlice'
import Dashboard from './pages/Dashboard'
import DispatchMap from './pages/DispatchMap'
import FleetManagement from './pages/FleetManagement'
import IncidentHistory from './pages/IncidentHistory'
import Login from './pages/Login'
import Register from './pages/Register'
import { Toaster } from './components/ui/toaster'
import Navbar from './components/Navbar'
import Footer from './components/Footer'


function App() {
  const dispatch = useAppDispatch()
  const { isAuthenticated } = useAppSelector((state) => state.auth)

  // Load user from localStorage on app mount
  useEffect(() => {
    dispatch(loadUserFromStorage())
  }, [dispatch])

  

  return (
    <Router>
      <div className="min-h-screen bg-black text-foreground flex flex-col">
        <Navbar/>
        <main className="flex-1">
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />
            <Route path="/register" element={!isAuthenticated ? <Register /> : <Navigate to="/" />} />

            {/* Protected routes */}
            <Route path="/" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/map" element={isAuthenticated ? <DispatchMap /> : <Navigate to="/login" />} />
            <Route path="/fleet" element={isAuthenticated ? <FleetManagement /> : <Navigate to="/login" />} />
            <Route path="/incidents" element={isAuthenticated ? <IncidentHistory /> : <Navigate to="/login" />} />
          </Routes>
        </main>
        <Footer/>
        <Toaster />
      </div>
    </Router>
  )
}

export default App
