import { BrowserRouter, Routes, Route } from 'react-router-dom'
import SplashScreen from './pages/SplashScreen'
import Login from './pages/Login'
import Inscription from './pages/Inscription'
import Dashboard from './pages/Dashboard'
import Symptomes from './pages/Symptomes'
import Medicaments from './pages/Medicaments'
import Agenda from './pages/Agenda'
import Profil from './pages/Profil'
import Messages from './pages/Messages'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SplashScreen />} />
        <Route path="/login" element={<Login />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/symptomes" element={<Symptomes />} />
        <Route path="/medicaments" element={<Medicaments />} />
        <Route path="/agenda" element={<Agenda />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/messages" element={<Messages />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App