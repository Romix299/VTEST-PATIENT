import { useState, useEffect } from 'react'
import { Camera, CreditCard, Plus, Lightbulb, FileText, Lock, LogOut, X, Pencil, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import NavBar from '../components/NavBar'
import PhoneFrame from '../components/PhoneFrame'

function Profil() {
  const patient = JSON.parse(localStorage.getItem('patient') || '{}')
  const navigate = useNavigate()
  const [cartes, setCartes] = useState([])
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [typeCarte, setTypeCarte] = useState('Carte Vitale')
  const [numero, setNumero] = useState('')
  const [nomOrganisme, setNomOrganisme] = useState('')

  const [infos, setInfos] = useState(null)
  const [modeEdition, setModeEdition] = useState(false)
  const [dateNaissance, setDateNaissance] = useState('')
  const [groupeSanguin, setGroupeSanguin] = useState('')
  const [poids, setPoids] = useState('')
  const [taille, setTaille] = useState('')

  useEffect(() => {
    chargerCartes()
    chargerInfos()
  }, [])

  const chargerInfos = async () => {
    try {
      const token = localStorage.getItem('token')
      const reponse = await axios.get('http://localhost:5000/api/profil', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setInfos(reponse.data)
      setDateNaissance(reponse.data.date_naissance ? reponse.data.date_naissance.split('T')[0] : '')
      setGroupeSanguin(reponse.data.groupe_sanguin || '')
      setPoids(reponse.data.poids || '')
      setTaille(reponse.data.taille || '')
    } catch (err) {
      console.error(err)
    }
  }

  const enregistrerInfos = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      const reponse = await axios.put(
        'http://localhost:5000/api/profil',
        {
          date_naissance: dateNaissance || null,
          groupe_sanguin: groupeSanguin,
          poids: poids || null,
          taille: taille || null
        },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setInfos(reponse.data)
      setModeEdition(false)
    } catch (err) {
      console.error(err)
    }
  }

  const chargerCartes = async () => {
    try {
      const token = localStorage.getItem('token')
      const reponse = await axios.get('http://localhost:5000/api/cartes', {
        headers: { Authorization: `Bearer ${token}` }
      })
      setCartes(reponse.data)
    } catch (err) {
      console.error(err)
    }
  }

  const ajouterCarte = async (e) => {
    e.preventDefault()
    try {
      const token = localStorage.getItem('token')
      await axios.post(
        'http://localhost:5000/api/cartes',
        { type_carte: typeCarte, numero, nom_organisme: nomOrganisme },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setNumero('')
      setNomOrganisme('')
      setAfficherFormulaire(false)
      chargerCartes()
    } catch (err) {
      console.error(err)
    }
  }

  const supprimerCarte = async (id) => {
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`http://localhost:5000/api/cartes/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      chargerCartes()
    } catch (err) {
      console.error(err)
    }
  }

  const handleDeconnexion = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('patient')
    navigate('/login')
  }

  const getCouleurCarte = (type) => {
    if (type === 'Carte Vitale') return 'bg-vert-medicare'
    if (type === 'Tiers payant') return 'bg-vert-clair'
    return 'bg-gray-600'
  }

  const formaterDate = (date) => {
    if (!date) return 'Non renseigné'
    return new Date(date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' }).toUpperCase()
  }

  return (
    <PhoneFrame>
      <div className="min-h-full bg-white pb-20 pt-11">
        <div className="bg-vert-medicare rounded-b-3xl px-6 pt-6 pb-8 flex flex-col items-center">
          <div className="relative mb-3">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
              <span className="text-vert-medicare text-2xl font-bold">
                {patient.prenom?.[0]?.toUpperCase() || 'P'}
              </span>
            </div>
            <div className="absolute bottom-0 right-0 w-7 h-7 bg-vert-clair rounded-full flex items-center justify-center">
              <Camera size={14} className="text-vert-medicare" />
            </div>
          </div>
          <h1 className="text-white text-lg font-bold italic">
            {patient.prenom} {patient.nom}
          </h1>
          <p className="text-white/80 text-sm italic">{patient.email}</p>
        </div>

        <div className="px-6 pt-5">
          <div className="border border-gray-200 rounded-xl px-4 py-4 mb-5">
            <div className="flex items-center gap-2 mb-3">
              <CreditCard size={18} className="text-vert-medicare" />
              <h2 className="font-bold text-sm">Mes cartes</h2>
            </div>

            {cartes.map((carte) => (
              <div key={carte.id} className={`${getCouleurCarte(carte.type_carte)} rounded-xl px-4 py-3 mb-3 text-white relative`}>
                <button
                  onClick={() => supprimerCarte(carte.id)}
                  className="absolute top-2 right-2 text-white/70"
                >
                  <X size={16} />
                </button>
                <p className="font-bold text-sm">{carte.type_carte}</p>
                {carte.numero && <p className="text-xs opacity-80">N° {carte.numero}</p>}
                {carte.nom_organisme && <p className="text-xs opacity-80">{carte.nom_organisme}</p>}
              </div>
            ))}

            {afficherFormulaire ? (
              <form onSubmit={ajouterCarte} className="border border-gray-200 rounded-xl p-3 mt-2">
                <select
                  value={typeCarte}
                  onChange={(e) => setTypeCarte(e.target.value)}
                  className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
                >
                  <option>Carte Vitale</option>
                  <option>Tiers payant</option>
                  <option>Autre carte</option>
                </select>
                <input
                  type="text"
                  placeholder="Numéro de carte"
                  value={numero}
                  onChange={(e) => setNumero(e.target.value)}
                  className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
                />
                <input
                  type="text"
                  placeholder="Organisme (ex: Harmonie Mutuelle)"
                  value={nomOrganisme}
                  onChange={(e) => setNomOrganisme(e.target.value)}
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
                className="w-full border-2 border-dashed border-gray-300 rounded-xl py-3 flex items-center justify-center gap-2 text-gray-500 text-sm"
              >
                <Plus size={16} className="text-rouge-accent" /> Ajouter une carte
              </button>
            )}
          </div>

          <div className="border border-gray-200 rounded-xl px-4 py-4 mb-5">
            <div className="flex justify-between items-center mb-3">
              <h2 className="font-bold text-sm">Informations personnelles</h2>
              {!modeEdition && (
                <button onClick={() => setModeEdition(true)}>
                  <Pencil size={16} className="text-vert-medicare" />
                </button>
              )}
            </div>

            {modeEdition ? (
              <form onSubmit={enregistrerInfos}>
                <label className="text-xs text-gray-400">Date de naissance</label>
                <input
                  type="date"
                  value={dateNaissance}
                  onChange={(e) => setDateNaissance(e.target.value)}
                  className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
                />

                <label className="text-xs text-gray-400">Groupe sanguin</label>
                <select
                  value={groupeSanguin}
                  onChange={(e) => setGroupeSanguin(e.target.value)}
                  className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
                >
                  <option value="">Non renseigné</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>

                <label className="text-xs text-gray-400">Poids (Kg)</label>
                <input
                  type="number"
                  value={poids}
                  onChange={(e) => setPoids(e.target.value)}
                  placeholder="65"
                  className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-2 text-sm outline-none"
                />

                <label className="text-xs text-gray-400">Taille (cm)</label>
                <input
                  type="number"
                  value={taille}
                  onChange={(e) => setTaille(e.target.value)}
                  placeholder="170"
                  className="w-full bg-gray-100 rounded-lg px-3 py-2 mb-3 text-sm outline-none"
                />

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-vert-medicare text-white text-sm font-semibold py-2 rounded-lg flex items-center justify-center gap-1"
                  >
                    <Check size={16} /> Enregistrer
                  </button>
                  <button
                    type="button"
                    onClick={() => setModeEdition(false)}
                    className="flex-1 bg-gray-200 text-gray-600 text-sm font-semibold py-2 rounded-lg"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            ) : (
              <>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Date de naissance</span>
                  <span className="font-semibold italic">{formaterDate(infos?.date_naissance)}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Groupe sanguin</span>
                  <span className="font-semibold italic">{infos?.groupe_sanguin || 'Non renseigné'}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-400">Poids</span>
                  <span className="font-semibold italic">{infos?.poids ? `${infos.poids} Kg` : 'Non renseigné'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Taille</span>
                  <span className="font-semibold italic">{infos?.taille ? `${infos.taille} cm` : 'Non renseigné'}</span>
                </div>
              </>
            )}
          </div>

          <div className="border border-gray-200 rounded-xl overflow-hidden mb-5">
            <button className="w-full flex items-center gap-3 px-4 py-3 border-b border-gray-100">
              <Lightbulb size={18} className="text-vert-medicare" />
              <span className="text-sm font-semibold italic">Notifications</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3 border-b border-gray-100">
              <FileText size={18} className="text-vert-medicare" />
              <span className="text-sm font-semibold italic">Mes documents</span>
            </button>
            <button className="w-full flex items-center gap-3 px-4 py-3">
              <Lock size={18} className="text-vert-medicare" />
              <span className="text-sm font-semibold italic">Sécurité</span>
            </button>
          </div>

          <button
            onClick={handleDeconnexion}
            className="w-full bg-red-100 text-rouge-accent font-bold py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <LogOut size={18} /> Se déconnecter
          </button>
        </div>

        <NavBar />
      </div>
    </PhoneFrame>
  )
}

export default Profil