import { useState } from 'react'
import { Heart } from 'lucide-react'
import { useNavigate, Link } from 'react-router-dom'
import axios from 'axios'
import PhoneFrame from '../components/PhoneFrame'

function Login() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [erreur, setErreur] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErreur('')

    try {
      const reponse = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        mot_de_passe: motDePasse
      })

      localStorage.setItem('token', reponse.data.token)
      localStorage.setItem('patient', JSON.stringify(reponse.data.patient))

      navigate('/dashboard')
    } catch (err) {
      setErreur(err.response?.data?.erreur || 'Erreur de connexion')
    }
  }

  return (
    <PhoneFrame>
      <div className="min-h-full bg-white flex flex-col items-center justify-center px-8 pt-11">
        <div className="w-20 h-20 bg-vert-medicare rounded-2xl flex items-center justify-center mb-4">
          <Heart className="text-white" size={36} />
        </div>

        <h1 className="text-3xl font-bold text-vert-medicare mb-1">MediCare</h1>
        <p className="text-gray-400 italic mb-8">"Votre santé, notre priorité"</p>

        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <label className="block text-vert-medicare font-bold mb-1">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemple@email.com"
            className="w-full bg-gray-100 rounded-xl px-4 py-3 mb-4 outline-none"
            required
          />

          <label className="block text-vert-medicare font-bold mb-1">Mot de passe</label>
          <input
            type="password"
            value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            placeholder="••••••••"
            className="w-full bg-gray-100 rounded-xl px-4 py-3 mb-6 outline-none"
            required
          />

          {erreur && <p className="text-rouge-accent text-sm mb-4">{erreur}</p>}

          <button
            type="submit"
            className="w-full bg-vert-medicare text-white font-bold py-3 rounded-xl mb-4"
          >
            Se connecter
          </button>

          <p className="text-center text-vert-medicare text-sm mb-2">Mot de passe oublié ?</p>
          <p className="text-center text-gray-400 text-sm">Pas encore de compte ?</p>
          <Link to="/inscription">
            <p className="text-center text-vert-medicare font-bold text-sm">Créer un compte</p>
          </Link>
        </form>
      </div>
    </PhoneFrame>
  )
}

export default Login