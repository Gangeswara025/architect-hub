import { useState, createContext, useContext } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import DashboardLayout from './layouts/DashboardLayout'
import DashboardPage from './pages/DashboardPage'
import ProjectsPage from './pages/ProjectsPage'
import EstimatePage from './pages/EstimatePage'
import QuotationPage from './pages/QuotationPage'
import ReportsPage from './pages/ReportsPage'
import SettingsPage from './pages/SettingsPage'
import ToastContainer from './components/ToastContainer'

export const AppContext = createContext(null)

export function useApp() {
  return useContext(AppContext)
}

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [toasts, setToasts] = useState([])
  const [currentEstimate, setCurrentEstimate] = useState(null)
  const [user, setUser] = useState({
    name: 'Rajesh Kumar',
    email: 'rajesh@archestimate.ai',
    company: 'ArchEstimate AI',
    role: 'Senior Architect'
  })

  const addToast = (type, title, message) => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, type, title, message }])
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 4000)
  }

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  const login = () => setIsLoggedIn(true)
  const logout = () => {
    setIsLoggedIn(false)
    setCurrentEstimate(null)
  }

  return (
    <AppContext.Provider value={{ isLoggedIn, login, logout, user, setUser, addToast, currentEstimate, setCurrentEstimate }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" /> : <LoginPage />} />
          <Route path="/dashboard" element={isLoggedIn ? <DashboardLayout /> : <Navigate to="/login" />}>
            <Route index element={<DashboardPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="estimates" element={<EstimatePage />} />
            <Route path="quotation" element={<QuotationPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </BrowserRouter>
    </AppContext.Provider>
  )
}

export default App
