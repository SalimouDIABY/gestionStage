import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Connexion() {
  const [email, setEmail] = useState('')
  const [motDePasse, setMotDePasse] = useState('')
  const [chargement, setChargement] = useState(false)
  const { login, erreur } = useAuth()
  const navigate = useNavigate()

  const handleConnexion = async (e) => {
    e.preventDefault()
    setChargement(true)
    const role = await login(email, motDePasse)
    setChargement(false)

    if (role === 'etudiant') navigate('/etudiant/tableau-de-bord')
    else if (role === 'universite') navigate('/universite/tableau-de-bord')
    else if (role === 'entreprise') navigate('/entreprise/tableau-de-bord')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl font-bold">S</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Gestion des Stages</h1>
          <p className="text-gray-500 text-sm mt-1">Connectez-vous à votre espace</p>
        </div>

        <form onSubmit={handleConnexion} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="exemple@email.com"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
            <input
              type="password"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {erreur && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
              {erreur}
            </div>
          )}

          <button
            type="submit"
            disabled={chargement}
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-60"
          >
            {chargement ? 'Connexion en cours...' : 'Se connecter'}
          </button>
        </form>

        <div className="mt-8 border-t pt-6">
          <p className="text-xs text-gray-400 text-center mb-3">Comptes de test (mot de passe : 1234)</p>
          <div className="space-y-2">
            <div className="bg-gray-50 rounded-lg px-4 py-2 text-xs text-gray-600">
              <span className="font-semibold text-blue-700">Etudiant :</span> etudiant@test.com
            </div>
            <div className="bg-gray-50 rounded-lg px-4 py-2 text-xs text-gray-600">
              <span className="font-semibold text-green-700">Université :</span> universite@test.com
            </div>
            <div className="bg-gray-50 rounded-lg px-4 py-2 text-xs text-gray-600">
              <span className="font-semibold text-orange-600">Entreprise :</span> entreprise@test.com
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}