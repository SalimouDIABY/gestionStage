import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LayoutEtudiant from '../../layouts/LayoutEtudiant'
import { useAuth } from '../../context/AuthContext'
import { apiMesCandidatures, apiGetNotifications, apiGetMonStage } from '../../api/api'

const raccourcis = [
  { label: 'Voir les offres de stage', path: '/etudiant/offres', couleur: 'bg-blue-700 hover:bg-blue-800' },
  { label: 'Mes candidatures', path: '/etudiant/candidatures', couleur: 'bg-green-700 hover:bg-green-800' },
  { label: 'Mon stage en cours', path: '/etudiant/mon-stage', couleur: 'bg-orange-600 hover:bg-orange-700' },
]

export default function TableauDeBordEtudiant() {
  const { user, token } = useAuth()
  const navigate = useNavigate()
  const [candidatures, setCandidatures] = useState([])
  const [notifications, setNotifications] = useState([])
  const [stage, setStage] = useState(null)
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    const charger = async () => {
      try {
        const [cands, notifs] = await Promise.all([
          apiMesCandidatures(token),
          apiGetNotifications(token),
        ])
        setCandidatures(cands)
        setNotifications(notifs.slice(0, 3))

        try {
          const stageData = await apiGetMonStage(token)
          setStage(stageData)
        } catch {
          setStage(null)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [token])

  const stats = [
    { label: 'Candidatures envoyées', valeur: candidatures.length, couleur: 'bg-blue-100 text-blue-700' },
    { label: 'Candidatures acceptées', valeur: candidatures.filter((c) => c.statut === 'acceptee').length, couleur: 'bg-green-100 text-green-700' },
    { label: 'En attente de réponse', valeur: candidatures.filter((c) => c.statut === 'attente').length, couleur: 'bg-yellow-100 text-yellow-700' },
    { label: 'Candidatures refusées', valeur: candidatures.filter((c) => c.statut === 'refusee').length, couleur: 'bg-red-100 text-red-700' },
  ]

  const typeConfig = {
    succes: 'bg-green-500',
    info: 'bg-blue-500',
    avertissement: 'bg-orange-500',
    attente: 'bg-yellow-400',
  }

  return (
    <LayoutEtudiant>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Bonjour, {user?.nom}</h1>
        <p className="text-gray-500 mt-1">Voici un résumé de votre activité sur la plateforme.</p>
      </div>

      {chargement ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[1,2,3,4].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-8 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6">
              <p className="text-sm text-gray-500 mb-2">{stat.label}</p>
              <span className={`text-3xl font-bold px-3 py-1 rounded-lg ${stat.couleur}`}>
                {stat.valeur}
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Accès rapide</h2>
          <div className="space-y-3">
            {raccourcis.map((r, index) => (
              <button
                key={index}
                onClick={() => navigate(r.path)}
                className={`w-full text-left text-white text-sm font-medium px-5 py-3 rounded-lg transition duration-200 ${r.couleur}`}
              >
                {r.label} →
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Dernières notifications</h2>
          {notifications.length === 0 ? (
            <p className="text-sm text-gray-400">Aucune notification pour le moment.</p>
          ) : (
            <div className="space-y-3">
              {notifications.map((notif, index) => (
                <div key={index} className="flex items-start gap-3 border-b pb-3 last:border-0">
                  <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${typeConfig[notif.type] || 'bg-blue-500'}`} />
                  <div>
                    <p className="text-sm text-gray-700">{notif.message}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {new Date(notif.date_envoi).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
          <button
            onClick={() => navigate('/etudiant/notifications')}
            className="mt-3 text-xs text-blue-700 hover:underline"
          >
            Voir toutes les notifications →
          </button>
        </div>

      </div>

      {stage && (
        <div className="mt-6 bg-green-50 border border-green-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-green-800 mb-1">Stage en cours</h2>
          <p className="text-sm text-green-700">
            Vous effectuez actuellement un stage chez <strong>{stage.nom_entreprise}</strong> —{' '}
            <strong>{stage.poste}</strong>
          </p>
          <p className="text-xs text-green-600 mt-1">
            Du {new Date(stage.date_debut).toLocaleDateString('fr-FR')} au{' '}
            {new Date(stage.date_fin).toLocaleDateString('fr-FR')}
          </p>
          <button
            onClick={() => navigate('/etudiant/mon-stage')}
            className="mt-3 bg-green-700 hover:bg-green-800 text-white text-sm font-medium px-5 py-2 rounded-lg transition duration-200"
          >
            Voir mon stage →
          </button>
        </div>
      )}

    </LayoutEtudiant>
  )
}