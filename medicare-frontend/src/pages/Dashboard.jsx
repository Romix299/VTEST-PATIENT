import { useState, useEffect } from 'react'
import { Heart, Activity, TrendingUp, Calendar, Bell, Plus } from 'lucide-react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import PhoneFrame from '../components/PhoneFrame'

function Dashboard() {
  const [donnees, setDonnees] = useState(null)
  const patient = JSON.parse(localStorage.getItem('patient') || '{}')
  const navigate = useNavigate()

  useEffect(() => {
    const chargerDonnees = async () => {
      try {
        const token = localStorage.getItem('token')
        const reponse = await axios.get('http://localhost:5000/api/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        })
        setDonnees(reponse.data)
      } catch (err) {
        console.error(err)
      }
    }
    chargerDonnees()
  }, [])

  const joursSemaine = ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM']
  const hauteurs = [40, 55, 35, 60, 45, 50, 38]

  return (
    <PhoneFrame>
      <div className="min-h-full bg-white pb-20 pt-11">
        <div className="bg-vert-medicare rounded-b-3xl px-6 pt-6 pb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-white text-sm">Bonjour,</p>
              <h1 className="text-white text-2xl font-bold">{patient.prenom || 'Patient'} 👋</h1>
            </div>
            <button onClick={() => navigate('/messages')} className="relative">
              <Bell className="text-white" size={22} />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rouge-accent rounded-full"></span>
            </button>
          </div>

          <div className="flex gap-2">
            <div className="bg-white/20 rounded-xl px-3 py-3 flex-1 text-center">
              <Heart className="text-rouge-accent mx-auto mb-1" size={18} />
              <p className="text-white text-xs">Tension</p>
              <p className="text-white text-sm font-bold">
                {donnees?.statistiques?.tension || '120/80'}
              </p>
            </div>
            <div className="bg-white/20 rounded-xl px-3 py-3 flex-1 text-center">
              <Activity className="text-rouge-accent mx-auto mb-1" size={18} />
              <p className="text-white text-xs">Glucose</p>
              <p className="text-white text-sm font-bold">
                {donnees?.statistiques?.glucose || '95 mg/dL'}
              </p>
            </div>
            <div className="bg-white/20 rounded-xl px-3 py-3 flex-1 text-center">
              <TrendingUp className="text-rouge-accent mx-auto mb-1" size={18} />
              <p className="text-white text-xs">Suivi</p>
              <p className="text-white text-sm font-bold">7 Jours</p>
            </div>
          </div>
        </div>

        <div className="px-6 pt-5">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-vert-medicare font-bold text-base">Médicaments du jour</h2>
            <Plus size={20} className="text-rouge-accent" />
          </div>

          {donnees?.medicaments?.length > 0 ? (
            donnees.medicaments.map((med) => (
              <div key={med.id} className="border border-gray-200 rounded-xl px-4 py-3 mb-3 flex items-center gap-3">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  💊
                </div>
                <div>
                  <p className="font-semibold text-sm">{med.nom}</p>
                  <p className="text-gray-400 text-xs">{med.dosage} • {med.moment}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm mb-4">Aucun médicament enregistré</p>
          )}

          <h2 className="text-vert-medicare font-bold text-base mb-3 mt-5">Prochains rendez-vous</h2>

          {donnees?.prochains_rendez_vous?.length > 0 ? (
            donnees.prochains_rendez_vous.map((rdv) => (
              <div key={rdv.id} className="bg-vert-medicare rounded-xl px-4 py-4 mb-3 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <Calendar size={16} />
                  <p className="font-bold text-sm">{rdv.medecin}</p>
                </div>
                <p className="text-xs opacity-80">{rdv.specialite}</p>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">Aucun rendez-vous à venir</p>
          )}

          <h2 className="text-vert-medicare font-bold text-base mb-3 mt-5">Évolution santé</h2>

          <div className="border border-gray-200 rounded-xl px-4 py-4 mb-6">
            <div className="flex justify-between items-center mb-4">
              <p className="text-sm font-semibold">Tension artérielle</p>
              <span className="text-green-600 text-xs font-semibold">↓ Stable</span>
            </div>

            <div className="flex items-end justify-between gap-2 h-20">
              {hauteurs.map((h, i) => (
                <div key={i} className="flex flex-col items-center gap-1 flex-1">
                  <div
                    className="w-full bg-vert-medicare rounded-md"
                    style={{ height: `${h}px` }}
                  ></div>
                </div>
              ))}
            </div>

            <div className="flex justify-between gap-2 mt-2">
              {joursSemaine.map((jour) => (
                <span key={jour} className="text-xs text-gray-400 flex-1 text-center">
                  {jour}
                </span>
              ))}
            </div>
          </div>
        </div>

        <NavBar />
      </div>
    </PhoneFrame>
  )
}

export default Dashboard