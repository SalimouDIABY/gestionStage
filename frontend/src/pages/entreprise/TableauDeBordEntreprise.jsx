import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LayoutEntreprise from '../../layouts/LayoutEntreprise'
import { useAuth } from '../../context/AuthContext'
import { apiGetOffresEntreprise, apiCandidaturesRecues, apiGetMesStagiaires } from '../../api/api'

const raccourcis = [
  { label: 'Voir les candidatures', path: '/entreprise/candidatures', couleur: 'bg-blue-700 hover:bg-blue-800' },
  { label: 'Publier une offre', path: '/entreprise/mes-offres', couleur: 'bg-orange-700 hover:bg-orange-800' },
  { label: 'Mes stagiaires', path: '/entreprise/mes-stagiaires', couleur: 'bg-green-700 hover:bg-green-800' },
  { label: 'Demander des stagiaires', path: '/entreprise/demande-stagiaires', couleur: 'bg-purple-700 hover:bg-purple-800' },
]

export default function TableauDeBordEntreprise() {
  const { user, token } = useAuth()
  const navigate = useNavigate()
  const [offres, setOffres] = useState([])
  const [candidatures, setCandidatures] = useState([])
  const [stagiaires, setStagiaires] = useState([])
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    const charger = async () => {
      try {
        const [offresData, candidaturesData, stagiairesData] = await Promise.all([
          apiGetOffresEntreprise(token),
          apiCandidaturesRecues(token),
          apiGetMesStagiaires(token),
        ])
        setOffres(offresData)
        setCandidatures(candidaturesData)
        setStagiaires(stagiairesData)
      } catch (error) {
        console.error(error)
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [token])

  const stats = [
    { label: 'Offres actives', valeur: offres.filter((o) => o.statut === 'active').length, couleur: 'bg-orange-100 text-orange-700' },
    { label: 'Candidatures reçues', valeur: candidatures.length, couleur: 'bg-blue-100 text-blue-700' },
    { label: 'Stagiaires en cours', valeur: stagiaires.filter((s) => s.statut === 'en_cours').length, couleur: 'bg-green-100 text-green-700' },
    { label: 'Stages terminés', valeur: stagiaires.filter((s) => s.statut === 'termine').length, couleur: 'bg-purple-100 text-purple-700' },
  ]

  const candidaturesAttente = candidatures.filter((c) => c.statut === 'attente').length

  return (
    <LayoutEntreprise>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Bonjour, {user?.nom}</h1>
        <p className="text-gray-500 mt-1">Voici un aperçu de votre activité sur la plateforme.</p>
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
          <div className="grid grid-cols-2 gap-3">
            {raccourcis.map((r, index) => (
              <button
                key={index}
                onClick={() => navigate(r.path)}
                className={`text-white text-sm font-medium px-4 py-3 rounded-lg transition duration-200 ${r.couleur}`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Résumé</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Candidatures en attente</span>
              <span className="text-sm font-semibold text-yellow-600">{candidaturesAttente}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Candidatures acceptées</span>
              <span className="text-sm font-semibold text-green-600">
                {candidatures.filter((c) => c.statut === 'acceptee').length}
              </span>
            </div>
            <div className="flex items-center justify-between py-2 border-b">
              <span className="text-sm text-gray-600">Offres expirées</span>
              <span className="text-sm font-semibold text-gray-600">
                {offres.filter((o) => o.statut === 'expiree').length}
              </span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-gray-600">Total offres publiées</span>
              <span className="text-sm font-semibold text-gray-800">{offres.length}</span>
            </div>
          </div>
        </div>

      </div>

      {candidaturesAttente > 0 && (
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-blue-800 mb-1">Candidatures non traitées</h2>
          <p className="text-sm text-blue-700">
            Vous avez <strong>{candidaturesAttente} candidature(s)</strong> en attente de traitement.
          </p>
          <button
            onClick={() => navigate('/entreprise/candidatures')}
            className="mt-3 bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium px-5 py-2 rounded-lg transition duration-200"
          >
            Traiter les candidatures →
          </button>
        </div>
      )}

    </LayoutEntreprise>
  )
}