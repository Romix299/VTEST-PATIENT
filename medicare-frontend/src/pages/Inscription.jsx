import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import PhoneFrame from '../components/PhoneFrame'

function Inscription() {
  const [nom, setNom] = useState('')
  const [prenom, setPrenom] = useState('')
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')

    try {
      const reponse = await axios.post('http://localhost:5000/api/auth/register', {
        nom,
        prenom,
        email,
        mot_de_passe: motDePasse
      })

      localStorage.setItem('token', reponse.data.token)
      localStorage.setItem('patient', JSON.stringify(reponse.data.patient))

      navigate('/dashboard')
    } catch (err) {
      setErreur(err.response?.data?.erreur || 'Erreur lors de l inscription')
    }
  }

  return (
    <PhoneFrame>
      <div className="min-h-full bg-white flex flex-col items-center justify-center px-8 pt-11">
        <div className="w-16 h-16 bg-vert-medicare rounded-2xl flex items-center justify-center mb-3">
          <Heart className="text-white" size={28} />
        </div>

        <h1 className="text-2xl font-bold text-vert-medicare mb-1">Créer un compte</h1>
        <p className="text-gray-400 italic mb-6 text-sm">Rejoignez MediCare</p>

        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <label className="block text-vert-medicare font-bold mb-1 text-sm">Prénom</label>
          <input
            type="text"
            value={prenom}
            onChange={(e) => setPrenom(e.target.value)}
            placeholder="Christ"
            className="w-full bg-gray-100 rounded-xl px-4 py-3 mb-3 outline-none text-sm"
            required
          />

          <label className="block text-vert-medicare font-bold mb-1 text-sm">Nom</label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Diatha"
            className="w-full bg-gray-100 rounded-xl px-4 py-3 mb-3 outline-none text-sm"
            required
          />

          <label className="block text-vert-medicare font-bold mb-1 text-sm">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@email.com"
            className="w-full bg-gray-100 rounded-xl px-4 py-3 mb-3 outline-none text-sm"
            required
          />

          <label className="block text-vert-medicare font-bold mb-1 text-sm">Mot de passe</label>
          <input
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-gray-100 rounded-xl px-4 py-3 mb-5 outline-none text-sm"
            required
          />

          {erreur && <p className="text-rouge-accent text-sm mb-4">{erreur}</p>}

          <button
            type="submit"
            className="w-full bg-vert-medicare text-white font-bold py-3 rounded-xl mb-4"
          >
            Créer mon compte
          </button>

          <p className="text-center text-gray-400 text-sm">
            Déjà un compte ?{' '}
            <Link to="/login" className="text-vert-medicare font-bold">
              Se connecter
            </Link>
          </p>
        </form>
      </div>
    </PhoneFrame>
  )
}

export default Inscription