import { useState, useEffect } from 'react'
import { Bell, Pill, Plus } from 'lucide-react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import NavBar from '../components/NavBar'
import PhoneFrame from '../components/PhoneFrame'

function Medicaments() {
  const [medicaments, setMedicaments] = useState([])
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [nom, setNom] = useState('')
  const [dosage, setDosage] = useState('')
  const [frequence, setFrequence] = useState('')
  const [moment, setMoment] = useState('Matin')
  const [suggestions, setSuggestions] = useState([])
  const [afficherSuggestions, setAfficherSuggestions] = useState(false)
  const patient = JSON.parse(localStorage.getItem('patient') || '{}')
  const navigate = useNavigate()

  useEffect(() => {
    charger()
  }, [])

  const charger = async () => {
    try {
      const token = localStorage.getItem('token')
      const reponse = await axios.get('http://localhost:5000/api/medicaments', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setMedicaments(reponse.data)
    } catch (err) {
      console.error(err)
    }
  }

  const rechercherMedicament = async (texte) => {
    setNom(texte)
    if (texte.length < 2) {
      setSuggestions([])
      setAfficherSuggestions(false)
      return
    }
    try {
      const reponse = await axios.get(`http://localhost:5000/api/medicaments-reference?recherche=${texte}`)
      setSuggestions(reponse.data)
      setAfficherSuggestions(true)
    } catch (err) {
      console.error(err)
    }
  }

  const choisirSuggestion = (medicament) => {
    setNom(medicament.nom)
    setDosage(medicament.dosage)
    setAfficherSuggestions(false)
    setSuggestions([])
  }

  const ajouterMedicament = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      await axios.post(
        'http://localhost:5000/api/medicaments',
        { nom, dosage, frequence, moment },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setNom('')
      setDosage('')
      setFrequence('')
      setMoment('Matin')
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
            <form onSubmit={ajouterMedicament} className="border border-gray-200 rounded-xl p-3 mb-5">
              <label className="text-xs text-gray-400">Nom du médicament</label>
              <div className="relative mb-2">
                <input
                  type="text"
                  value={nom}
                  onChange={(e) => rechercherMedicament(e.target.value)}
                  onFocus={() => nom.length >= 2 && setAfficherSuggestions(true)}
                  placeholder="Tapez pour rechercher..."
                  className="w-full bg-gray-100 rounded-lg px-3 py-2 text-sm outline-none"
                  required
                  autoComplete="off"
                />
                {afficherSuggestions && suggestions.length > 0 && (
                  <div className="absolute z-10 w-full bg-white border border-gray-200 rounded-lg mt-1 shadow-lg max-h-40 overflow-y-auto">
                    {suggestions.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => choisirSuggestion(s)}
                        className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 border-b border-gray-100 last:border-0"
                      >
                        <span className="font-semibold">{s.nom}</span>
                        <span className="text-gray-400 ml-2">{s.dosage} • {s.forme}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <label className="text-xs text-gray-400">Dosage</label>
              <input
                type="text"
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                placeholder="Ex: 500mg"
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
              />

              <label className="text-xs text-gray-400">Fréquence</label>
              <input
                type="text"
                value={frequence}
                onChange={(e) => setFrequence(e.target.value)}
                placeholder="Ex: 2 fois par jour"
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
              />

              <label className="text-xs text-gray-400">Moment de prise</label>
              <select
                value={moment}
                onChange={(e) => setMoment(e.target.value)}
                className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-3 text-sm outline-none"
              >
                <option value="Matin">Matin</option>
                <option value="Midi">Midi</option>
                <option value="Soir">Soir</option>
                <option value="Matin et soir">Matin et soir</option>
              </select>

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
              <Plus size={18} className="text-rouge-accent" /> Ajouter un Médicament
            </button>
          )}

          <h2 className="text-vert-medicare font-bold text-base mb-3">Mes médicaments</h2>

          {medicaments.length > 0 ? (
            medicaments.map((med) => (
              <div key={med.id} className="border border-gray-200 rounded-xl px-4 py-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center">
                    <Pill size={18} className="text-vert-medicare" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{med.nom}</p>
                    <p className="text-gray-400 text-xs">
                      {med.dosage} • {med.frequence}
                    </p>
                    {med.moment && (
                      <p className="text-gray-400 text-xs italic">{med.moment}</p>
                    )}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-sm">Aucun médicament enregistré pour le moment</p>
          )}
        </div>

        <NavBar />
      </div>
    </PhoneFrame>
  )
}

export default Medicaments