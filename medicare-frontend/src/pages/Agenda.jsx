import { useState, useEffect } from 'react'
import { Bell, Calendar, Plus } from 'lucide-react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import PhoneFrame from '../components/PhoneFrame'

function Agenda() {
  const [rendezVous, setRendezVous] = useState([])
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [medecin, setMedecin] = useState('')
  const [specialite, setSpecialite] = useState('')
  const [dateRdv, setDateRdv] = useState('')
  const [heureRdv, setHeureRdv] = useState('')
  const [lieu, setLieu] = useState('')
  const patient = JSON.parse(localStorage.getItem('patient') || '{}')
  const navigate = useNavigate()

  useEffect(() => {
    charger()
  }, [])

  const charger = async () => {
    try {
      const token = localStorage.getItem('token')
      const reponse = await axios.get('http://localhost:5000/api/rendez-vous', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setRendezVous(reponse.data)
    } catch (err) {
      console.error(err)
    }
  }

  const ajouterRendezVous = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const dateComplete = `${dateRdv}T${heureRdv}:00`
      await axios.post(
        'http://localhost:5000/api/rendez-vous',
        { medecin, specialite, date_rdv: dateComplete, lieu },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setMedecin('')
      setSpecialite('')
      setDateRdv('')
      setHeureRdv('')
      setLieu('')
      setAfficherFormulaire(false)
      charger()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <PhoneFrame>
      <div className="min-h-full bg-white pb-20 pt-11">
        <div className="bg-vert-medicare rounded-b-3xl px-6 pt-6 pb-8">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-white text-sm italic">Bonjour,</p>
              <h1 className="text-white text-xl font-bold italic">{patient.prenom || 'Patient'}</h1>
            </div>
            <button onClick={() => navigate('/messages')}>
              <Bell className="text-white" size={22} />
            </button>
          </div>
        </div>

        <div className="px-6 pt-5">
          {afficherFormulaire ? (
            <form onSubmit={ajouterRendezVous} className="border border-gray-200 rounded-xl p-3 mb-5">
              <label className="text-xs text-gray-400">Médecin</label>
              <input
                type="text"
                value={medecin}
                onChange={(e) => setMedecin(e.target.value)}
                placeholder="Ex: Dr. Guerrero"
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
                required
              />

              <label className="text-xs text-gray-400">Spécialité</label>
              <input
                type="text"
                value={specialite}
                onChange={(e) => setSpecialite(e.target.value)}
                placeholder="Ex: Cardiologue"
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
              />

              <div className="flex gap-2 mb-2">
                <div className="flex-1">
                  <label className="text-xs text-gray-400">Date</label>
                  <input
                    type="date"
                    value={dateRdv}
                    onChange={(e) => setDateRdv(e.target.value)}
                    className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm outline-none"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="text-xs text-gray-400">Heure</label>
                  <input
                    type="time"
                    value={heureRdv}
                    onChange={(e) => setHeureRdv(e.target.value)}
                    className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm outline-none"
                    required
                  />
                </div>
              </div>

              <label className="text-xs text-gray-400">Lieu</label>
              <input
                type="text"
                value={lieu}
                onChange={(e) => setLieu(e.target.value)}
                placeholder="Ex: Cabinet médical, 12 rue Victor Hugo"
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-3 text-sm outline-none"
              />

              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 bg-vert-medicare text-white text-sm font-semibold py-2 rounded-lg"
                >
                  Enregistrer
                </button>
                <button
                  type="button"
                  onClick={() => setAfficherFormulaire(false)}
                  className="flex-1 bg-gray-200 text-gray-600 text-sm font-semibold py-2 rounded-lg"
                >
                  Annuler
                </button>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setAfficherFormulaire(true)}
              className="w-full bg-vert-clair text-vert-medicare font-semibold py-3 rounded-xl mb-5 flex items-center justify-center gap-2"
            >
              <Plus size={18} className="text-rouge-accent" /> Ajouter un rendez-vous
            </button>
          )}

          <h2 className="text-vert-medicare font-bold text-base mb-3">Rendez-vous à venir</h2>

          {rendezVous.length > 0 ? (
            rendezVous.map((rdv, index) => (
              <div
                key={rdv.id}
                className={
                  index === 0
                    ? 'bg-vert-medicare text-white rounded-xl px-4 py-4 mb-3'
                    : 'border border-gray-200 rounded-xl px-4 py-4 mb-3'
                }
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className={
                      index === 0
                        ? 'w-9 h-9 bg-white/20 rounded-full flex items-center justify-center'
                        : 'w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center'
                    }
                  >
                    <Calendar size={18} className={index === 0 ? 'text-white' : 'text-vert-medicare'} />
                  </div>
                  <div>
                    <p className="font-bold text-sm">{rdv.medecin}</p>
                    <p className={index === 0 ? 'text-xs opacity-80' : 'text-xs text-gray-400'}>
                      {rdv.specialite}
                    </p>
                  </div>
                </div>

                <div className={index === 0 ? 'border-t border-white/20 pt-2 flex justify-between' : 'border-t border-gray-200 pt-2 flex justify-between'}>
                  <span className="text-sm font-semibold">
                    {new Date(rdv.date_rdv).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })}
                  </span>
                  <span className="text-sm font-bold">
                    {new Date(rdv.date_rdv).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>

                {rdv.lieu && (
                  <p className={index === 0 ? 'text-xs opacity-80 mt-1' : 'text-xs text-gray-400 mt-1'}>
                    {rdv.lieu}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">Aucun rendez-vous programmé</p>
          )}
        </div>

        <NavBar />
      </div>
    </PhoneFrame>
  )
}

export default Agenda