import { useState, useEffect } from 'react'
import { Bell, AlertCircle, Activity, Heart, Plus } from 'lucide-react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import PhoneFrame from '../components/PhoneFrame'

function Symptomes() {
  const [symptomes, setSymptomes] = useState([])
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [type, setType] = useState('')
  const [intensite, setIntensite] = useState('Léger')
  const [description, setDescription] = useState('')
  const patient = JSON.parse(localStorage.getItem('patient') || '{}')
  const navigate = useNavigate()

  useEffect(() => {
    charger()
  }, [])

  const charger = async () => {
    try {
      const token = localStorage.getItem('token')
      const reponse = await axios.get('http://localhost:5000/api/symptomes', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setSymptomes(reponse.data)
    } catch (err) {
      console.error(err)
    }
  }

  const ajouterSymptome = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      await axios.post(
        'http://localhost:5000/api/symptomes',
        { type, intensite, description },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setType('')
      setIntensite('Léger')
      setDescription('')
      setAfficherFormulaire(false)
      charger()
    } catch (err) {
      console.error(err)
    }
  }

  const getIcone = (typeSymptome) => {
    if (typeSymptome?.toLowerCase().includes('tete') || typeSymptome?.toLowerCase().includes('tête')) return AlertCircle
    if (typeSymptome?.toLowerCase().includes('fatigue')) return Activity
    return Heart
  }

  const getCouleurBadge = (intensiteVal) => {
    if (intensiteVal === 'Modéré') return 'bg-orange-100 text-orange-600'
    if (intensiteVal === 'Léger') return 'bg-yellow-100 text-yellow-600'
    if (intensiteVal === 'Sévère') return 'bg-red-100 text-red-600'
    return 'bg-gray-100 text-gray-600'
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
            <form onSubmit={ajouterSymptome} className="border border-gray-200 rounded-xl p-3 mb-5">
              <label className="text-xs text-gray-400">Type de symptôme</label>
              <input
                type="text"
                value={type}
                onChange={(e) => setType(e.target.value)}
                placeholder="Ex: Maux de tête"
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
                required
              />

              <label className="text-xs text-gray-400">Intensité</label>
              <select
                value={intensite}
                onChange={(e) => setIntensite(e.target.value)}
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
              >
                <option value="Léger">Léger</option>
                <option value="Modéré">Modéré</option>
                <option value="Sévère">Sévère</option>
              </select>

              <label className="text-xs text-gray-400">Description (facultatif)</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez votre symptôme..."
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-3 text-sm outline-none resize-none"
                rows={2}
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
              <Plus size={18} className="text-rouge-accent" /> Ajouter un symptôme
            </button>
          )}

          <h2 className="text-vert-medicare font-bold text-base mb-3">Historique des symptômes</h2>

          {symptomes.length > 0 ? (
            symptomes.map((symptome) => {
              const Icone = getIcone(symptome.type)
              return (
                <div key={symptome.id} className="border border-gray-200 rounded-xl px-4 py-3 mb-3">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center">
                      <Icone size={18} className="text-rouge-accent" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-sm">{symptome.type}</p>
                      <p className="text-gray-400 text-xs">
                        {new Date(symptome.date_symptome).toLocaleDateString('fr-FR')}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${getCouleurBadge(symptome.intensite)}`}>
                      {symptome.intensite}
                    </span>
                  </div>
                  {symptome.description && (
                    <p className="text-gray-500 text-sm">{symptome.description}</p>
                  )}
                </div>
              )
            })
          ) : (
            <p className="text-gray-400 text-sm">Aucun symptôme enregistré pour le moment</p>
          )}
        </div>

        <NavBar />
      </div>
    </PhoneFrame>
  )
}

export default Symptomes