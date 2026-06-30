import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import PhoneFrame from '../components/PhoneFrame'

function SplashScreen() {
  const navigate = useNavigate()

  useEffect(() => {
    const minuteur = setTimeout(() => {
      navigate('/login')
    }, 3000)

    return () => clearTimeout(minuteur)
  }, [navigate])

  return (
    <PhoneFrame>
      <div className="min-h-full bg-vert-medicare flex flex-col items-center justify-center pt-11">
        <div className="bg-white rounded-3xl flex items-center justify-center mb-5" style={{ width: '110px', height: '110px' }}>
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 21s-7.5-4.6-10-9.3C0.3 8.6 1.7 5 5.2 4.1 7.6 3.5 9.8 4.7 12 7c2.2-2.3 4.4-3.5 6.8-2.9 3.5 0.9 4.9 4.5 3.2 7.6C19.5 16.4 12 21 12 21z"
              stroke="#1A4731"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d="M5 12h2.5l1.5-3 2 5 1.5-3h2.5l1.5 2H19"
              stroke="#B93A3A"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <h1 className="text-white text-3xl font-bold mb-1">MediCare</h1>
        <p className="text-white/70 text-sm italic">Votre santé, notre priorité</p>
      </div>
    </PhoneFrame>
  )
}

export default SplashScreen