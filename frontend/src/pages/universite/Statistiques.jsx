import { useState, useEffect } from 'react'
import LayoutUniversite from '../../layouts/LayoutUniversite'
import { apiGetStatistiques } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

export default function Statistiques() {
  const { token } = useAuth()
  const [stats, setStats] = useState(null)
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await apiGetStatistiques(token)
        setStats(data)
      } catch (error) {
        console.error(error)
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [token])

  if (chargement) {
    return (
      <LayoutUniversite>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-8 bg-gray-200 rounded w-1/2 mb-2" />
              <div className="h-4 bg-gray-200 rounded w-3/4" />
            </div>
          ))}
        </div>
      </LayoutUniversite>
    )
  }

  const statsGlobales = stats ? [
    { label: 'Total étudiants', valeur: stats.total_etudiants, couleur: 'bg-blue-100 text-blue-700' },
    { label: 'Stages en cours', valeur: stats.stages_en_cours, couleur: 'bg-green-100 text-green-700' },
    { label: 'Stages terminés', valeur: stats.stages_termines, couleur: 'bg-purple-100 text-purple-700' },
    { label: 'Entreprises partenaires', valeur: stats.total_entreprises, couleur: 'bg-orange-100 text-orange-700' },
    { label: 'Rapports validés', valeur: stats.rapports_valides, couleur: 'bg-teal-100 text-teal-700' },
    { label: 'Conventions signées', valeur: stats.conventions_signees, couleur: 'bg-pink-100 text-pink-700' },
  ] : []

  const maxStagiaires = stats?.parEntreprise?.length > 0
    ? Math.max(...stats.parEntreprise.map((e) => e.stagiaires))
    : 1

  return (
    <LayoutUniversite>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Statistiques</h1>
          <p className="text-gray-500 mt-1">Vue globale sur les stages académiques.</p>
        </div>
      </div>

      {/* Chiffres globaux */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statsGlobales.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-sm text-gray-500 mb-2">{stat.label}</p>
            <span className={`text-3xl font-bold px-3 py-1 rounded-lg ${stat.couleur}`}>
              {stat.valeur}
            </span>
          </div>
        ))}
      </div>

      {/* Alerte rapports en attente */}
      {stats?.rapports_attente > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-yellow-700">
            <strong>{stats.rapports_attente} rapport(s)</strong> en attente de validation.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        {/* Stagiaires par entreprise */}
        {stats?.parEntreprise?.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Stagiaires par entreprise</h2>
            <div className="space-y-3">
              {stats.parEntreprise.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">{item.entreprise}</span>
                    <span className="text-sm font-semibold text-gray-800">{item.stagiaires}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(item.stagiaires / maxStagiaires) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Par filière */}
        {stats?.parFiliere?.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-800">Répartition par filière</h2>
            </div>
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
                <tr>
                  <th className="text-left px-6 py-3">Filière</th>
                  <th className="text-left px-6 py-3">En stage</th>
                  <th className="text-left px-6 py-3">Terminés</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {stats.parFiliere.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-3 font-medium text-gray-800">{item.filiere}</td>
                    <td className="px-6 py-3">
                      <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                        {item.en_stage}
                      </span>
                    </td>
                    <td className="px-6 py-3">
                      <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-1 rounded-full">
                        {item.termines}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>

    </LayoutUniversite>
  )
}