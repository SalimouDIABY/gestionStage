import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LayoutEtudiant from '../../layouts/LayoutEtudiant'
import { apiMesCandidatures } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutConfig = {
  acceptee: { label: 'Acceptée', classe: 'bg-green-100 text-green-700', barre: 'bg-green-500' },
  attente: { label: 'En attente', classe: 'bg-yellow-100 text-yellow-700', barre: 'bg-yellow-400' },
  refusee: { label: 'Refusée', classe: 'bg-red-100 text-red-600', barre: 'bg-red-400' },
}

export default function MesCandidatures() {
  const navigate = useNavigate()
  const { token } = useAuth()
  const [candidatures, setCandidatures] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await apiMesCandidatures(token)
        setCandidatures(data)
      } catch (error) {
        setErreur('Impossible de charger vos candidatures.')
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [token])

  const total = candidatures.length
  const acceptees = candidatures.filter((c) => c.statut === 'acceptee').length
  const attente = candidatures.filter((c) => c.statut === 'attente').length
  const refusees = candidatures.filter((c) => c.statut === 'refusee').length

  return (
    <LayoutEtudiant>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mes candidatures</h1>
        <p className="text-gray-500 mt-1">Suivez le statut de toutes vos candidatures.</p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-5 text-center">
          <p className="text-3xl font-bold text-gray-800">{total}</p>
          <p className="text-xs text-gray-500 mt-1">Total envoyées</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 text-center">
          <p className="text-3xl font-bold text-green-600">{acceptees}</p>
          <p className="text-xs text-gray-500 mt-1">Acceptées</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 text-center">
          <p className="text-3xl font-bold text-yellow-500">{attente}</p>
          <p className="text-xs text-gray-500 mt-1">En attente</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-5 text-center">
          <p className="text-3xl font-bold text-red-500">{refusees}</p>
          <p className="text-xs text-gray-500 mt-1">Refusées</p>
        </div>
      </div>

      {erreur && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
          {erreur}
        </div>
      )}

      {chargement ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : candidatures.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
          Vous n'avez encore postulé à aucune offre.
          <div className="mt-4">
            <button
              onClick={() => navigate('/etudiant/offres')}
              className="bg-blue-700 text-white text-sm px-5 py-2 rounded-lg hover:bg-blue-800 transition"
            >
              Voir les offres disponibles →
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {candidatures.map((candidature) => {
            const config = statutConfig[candidature.statut]
            return (
              <div
                key={candidature.id}
                className="bg-white rounded-xl shadow-sm p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className={`w-1 h-full min-h-12 rounded-full flex-shrink-0 ${config.barre}`} />
                <div className="flex-1">
                  <h2 className="text-base font-semibold text-gray-800">{candidature.titre}</h2>
                  <p className="text-sm text-blue-700 font-medium">{candidature.nom_entreprise}</p>
                  <div className="flex gap-3 mt-2 text-xs text-gray-400">
                    <span>{candidature.domaine}</span>
                    <span>•</span>
                    <span>Envoyée le {new Date(candidature.date_candidature).toLocaleDateString('fr-FR')}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-3">
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                    {config.label}
                  </span>
                  <button
                    onClick={() => navigate(`/etudiant/offres/${candidature.offre_id}`)}
                    className="text-xs text-blue-700 hover:underline"
                  >
                    Voir l'offre →
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      )}

      <div className="mt-8 text-center">
        <button
          onClick={() => navigate('/etudiant/offres')}
          className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium px-6 py-3 rounded-lg transition duration-200"
        >
          Voir toutes les offres disponibles →
        </button>
      </div>

    </LayoutEtudiant>
  )
}