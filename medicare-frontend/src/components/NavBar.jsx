import { Home, Heart, Pill, Calendar, User } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

function NavBar() {
  const navigate = useNavigate()
  const location = useLocation()

  const items = [
    { icon: Home, label: 'Accueil', path: '/dashboard' },
    { icon: Heart, label: 'Symptômes', path: '/symptomes' },
    { icon: Pill, label: 'Médic.', path: '/medicaments' },
    { icon: Calendar, label: 'Agenda', path: '/agenda' },
    { icon: User, label: 'Profil', path: '/profil' },
  ]

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 z-40">
      {items.map((item) => {
        const Icon = item.icon
        const actif = location.pathname === item.path
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className="flex flex-col items-center gap-1 px-2"
          >
            <Icon
              size={22}
              className={actif ? 'text-vert-medicare' : 'text-gray-400'}
            />
            <span
              className={`text-xs ${actif ? 'text-vert-medicare font-semibold' : 'text-gray-400'}`}
            >
              {item.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default NavBar