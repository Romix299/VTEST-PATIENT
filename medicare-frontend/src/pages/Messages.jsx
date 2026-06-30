import { useState } from 'react'
import { ArrowLeft, Send } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import PhoneFrame from '../components/PhoneFrame'
import NavBar from '../components/NavBar'

function Messages() {
  const navigate = useNavigate()
  const [nouveauMessage, setNouveauMessage] = useState('')

  const [messages, setMessages] = useState([
    {
      id: 1,
      expediteur: 'medecin',
      texte: 'Bonjour, comment vous sentez-vous depuis votre dernière prise de Metformine ?',
      heure: '09:14'
    },
    {
      id: 2,
      expediteur: 'patient',
      texte: 'Bonjour Docteur, ça va mieux. Les maux de tête ont diminué.',
      heure: '09:20'
    },
    {
      id: 3,
      expediteur: 'medecin',
      texte: 'Très bien. Continuez le traitement et n\'oubliez pas votre rendez-vous le 24 juillet.',
      heure: '09:22'
    },
    {
      id: 4,
      expediteur: 'medecin',
      texte: 'N\'hésitez pas à me contacter si vous ressentez à nouveau des palpitations.',
      heure: '09:23'
    }
  ])

  const envoyerMessage = (e) => {
    e.preventDefault()
    if (!nouveauMessage.trim()) return

    const message = {
      id: messages.length + 1,
      expediteur: 'patient',
      texte: nouveauMessage,
      heure: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    }

    setMessages([...messages, message])
    setNouveauMessage('')
  }

  return (
    <PhoneFrame>
      <div className="min-h-full bg-white pb-20 pt-11 flex flex-col">
        <div className="bg-vert-medicare px-4 pt-3 pb-4 flex items-center gap-3">
          <button onClick={() => navigate(-1)}>
            <ArrowLeft className="text-white" size={22} />
          </button>
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
            <span className="text-vert-medicare font-bold text-sm">DG</span>
          </div>
          <div>
            <p className="text-white font-bold text-sm">Dr. Guerrero</p>
            <p className="text-white/70 text-xs">Médecin généraliste</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.expediteur === 'patient' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={
                  msg.expediteur === 'patient'
                    ? 'bg-vert-medicare text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-[75%]'
                    : 'bg-gray-100 text-gray-800 rounded-2xl rounded-tl-sm px-4 py-2 max-w-[75%]'
                }
              >
                <p className="text-sm">{msg.texte}</p>
                <p
                  className={
                    msg.expediteur === 'patient'
                      ? 'text-white/70 text-xs mt-1 text-right'
                      : 'text-gray-400 text-xs mt-1 text-right'
                  }
                >
                  {msg.heure}
                </p>
              </div>
            </div>
          ))}
        </div>

        <form onSubmit={envoyerMessage} className="px-4 py-3 flex items-center gap-2 border-t border-gray-100">
          <input
            type="text"
            value={nouveauMessage}
            onChange={(e) => setNouveauMessage(e.target.value)}
            placeholder="Écrire un message..."
            className="flex-1 bg-gray-100 rounded-full px-4 py-2 text-sm outline-none"
          />
          <button
            type="submit"
            className="bg-vert-medicare text-white p-2 rounded-full"
          >
            <Send size={18} />
          </button>
        </form>

        <NavBar />
      </div>
    </PhoneFrame>
  )
}

export default Messages