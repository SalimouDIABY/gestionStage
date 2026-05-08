import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LayoutUniversite from '../../layouts/LayoutUniversite'
import { useAuth } from '../../context/AuthContext'
import { apiGetStatistiques, apiGetTousLesRapports } from '../../api/api'

const raccourcis = [
  { label: 'Gérer les étudiants', path: '/universite/etudiants', couleur: 'bg-blue-700 hover:bg-blue-800' },
  { label: 'Valider les rapports', path: '/universite/rapports', couleur: 'bg-yellow-600 hover:bg-yellow-700' },
  { label: 'Voir les statistiques', path: '/universite/statistiques', couleur: 'bg-purple-700 hover:bg-purple-800' },
  { label: 'Gérer les entreprises', path: '/universite/entreprises', couleur: 'bg-green-700 hover:bg-green-800' },
]

export default function TableauDeBordUniversite() {
  const { user, token } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [rapportsAttente, setRapportsAttente] = useState(0)
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    const charger = async () => {
      try {
        const [statsData, rapportsData] = await Promise.all([
          apiGetStatistiques(token),
          apiGetTousLesRapports(token),
        ])
        setStats(statsData)
        setRapportsAttente(rapportsData.filter((r) => r.statut === 'attente').length)
      } catch (error) {
        console.error(error)
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [token])

  const statsAffichees = stats ? [
    { label: 'Etudiants inscrits', valeur: stats.total_etudiants, couleur: 'bg-blue-100 text-blue-700' },
    { label: 'Stages en cours', valeur: stats.stages_en_cours, couleur: 'bg-green-100 text-green-700' },
    { label: 'Rapports en attente', valeur: rapportsAttente, couleur: 'bg-yellow-100 text-yellow-700' },
    { label: 'Entreprises partenaires', valeur: stats.total_entreprises, couleur: 'bg-purple-100 text-purple-700' },
  ] : []

  return (
    <LayoutUniversite>

      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Bonjour, {user?.nom}</h1>
        <p className="text-gray-500 mt-1">Voici un aperçu général de l'activité de la plateforme.</p>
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
          {statsAffichees.map((stat, index) => (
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
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Résumé global</h2>
          {stats && (
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b">
                <span className="text-sm text-gray-600">Stages terminés</span>
                <span className="text-sm font-semibold text-gray-800">{stats.stages_termines}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b">
                <span className="text-sm text-gray-600">Rapports validés</span>
                <span className="text-sm font-semibold text-gray-800">{stats.rapports_valides}</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b">
                <span className="text-sm text-gray-600">Conventions signées</span>
                <span className="text-sm font-semibold text-gray-800">{stats.conventions_signees}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-sm text-gray-600">Entreprises partenaires</span>
                <span className="text-sm font-semibold text-gray-800">{stats.total_entreprises}</span>
              </div>
            </div>
          )}
        </div>

      </div>

      {rapportsAttente > 0 && (
        <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-xl p-6">
          <h2 className="text-lg font-semibold text-yellow-800 mb-1">Rapports en attente de validation</h2>
          <p className="text-sm text-yellow-700">
            Vous avez <strong>{rapportsAttente} rapport(s)</strong> en attente de validation.
          </p>
          <button
            onClick={() => navigate('/universite/rapports')}
            className="mt-3 bg-yellow-600 hover:bg-yellow-700 text-white text-sm font-medium px-5 py-2 rounded-lg transition duration-200"
          >
            Voir les rapports →
          </button>
        </div>
      )}

    </LayoutUniversite>
  )
}