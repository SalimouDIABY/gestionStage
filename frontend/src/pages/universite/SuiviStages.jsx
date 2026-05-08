import { useState, useEffect } from 'react'
import LayoutUniversite from '../../layouts/LayoutUniversite'
import { apiGetTousLesStages } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutConfig = {
  en_cours: { label: 'En cours', classe: 'bg-green-100 text-green-700' },
  termine: { label: 'Terminé', classe: 'bg-blue-100 text-blue-700' },
  abandonne: { label: 'Abandonné', classe: 'bg-red-100 text-red-600' },
}

export default function SuiviStages() {
  const { token } = useAuth()
  const [stages, setStages] = useState([])
  const [chargement, setChargement] = useState(true)
  const [recherche, setRecherche] = useState('')
  const [statutFiltre, setStatutFiltre] = useState('tous')
  const [stageSelectionne, setStageSelectionne] = useState(null)

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await apiGetTousLesStages(token)
        setStages(data)
      } catch (error) {
        console.error(error)
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [token])

  const stagesFiltres = stages.filter((s) => {
    const matchRecherche =
      s.nom_etudiant?.toLowerCase().includes(recherche.toLowerCase()) ||
      s.nom_entreprise?.toLowerCase().includes(recherche.toLowerCase())
    const matchStatut = statutFiltre === 'tous' || s.statut === statutFiltre
    return matchRecherche && matchStatut
  })

  const enCours = stages.filter((s) => s.statut === 'en_cours').length
  const termines = stages.filter((s) => s.statut === 'termine').length

  return (
    <LayoutUniversite>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Suivi des stages</h1>
        <p className="text-gray-500 mt-1">Suivez l'avancement de tous les stages en temps réel.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-green-600">{enCours}</p>
          <p className="text-sm text-gray-500 mt-1">Stages en cours</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-blue-600">{termines}</p>
          <p className="text-sm text-gray-500 mt-1">Stages terminés</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-gray-700">{stages.length}</p>
          <p className="text-sm text-gray-500 mt-1">Total stages</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Rechercher par étudiant ou entreprise..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <div className="flex gap-2">
          {[
            { val: 'tous', label: 'Tous' },
            { val: 'en_cours', label: 'En cours' },
            { val: 'termine', label: 'Terminés' },
          ].map((f) => (
            <button
              key={f.val}
              onClick={() => setStatutFiltre(f.val)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 ${
                statutFiltre === f.val
                  ? 'bg-green-700 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {chargement ? (
        <div className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-full mb-3" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="text-left px-6 py-4">Etudiant</th>
                <th className="text-left px-6 py-4">Filière</th>
                <th className="text-left px-6 py-4">Entreprise</th>
                <th className="text-left px-6 py-4">Poste</th>
                <th className="text-left px-6 py-4">Période</th>
                <th className="text-left px-6 py-4">Statut</th>
                <th className="text-left px-6 py-4">Détail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {stagesFiltres.map((stage) => {
                const config = statutConfig[stage.statut]
                return (
                  <tr key={stage.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-800">{stage.nom_etudiant}</td>
                    <td className="px-6 py-4 text-gray-500">{stage.filiere}</td>
                    <td className="px-6 py-4 text-gray-500">{stage.nom_entreprise}</td>
                    <td className="px-6 py-4 text-gray-500">{stage.poste}</td>
                    <td className="px-6 py-4 text-gray-500 text-xs">
                      {new Date(stage.date_debut).toLocaleDateString('fr-FR')} →{' '}
                      {new Date(stage.date_fin).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                        {config.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setStageSelectionne(stageSelectionne?.id === stage.id ? null : stage)}
                        className="text-xs text-green-700 hover:underline font-medium"
                      >
                        {stageSelectionne?.id === stage.id ? 'Fermer' : 'Voir →'}
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {stagesFiltres.length === 0 && (
            <div className="text-center text-gray-400 py-10">Aucun stage trouvé.</div>
          )}
        </div>
      )}

      {stageSelectionne && (
        <div className="mt-6 bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">
            Détail — {stageSelectionne.nom_etudiant}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">Entreprise</p>
              <p className="text-sm font-semibold text-gray-700">{stageSelectionne.nom_entreprise}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">Poste</p>
              <p className="text-sm font-semibold text-gray-700">{stageSelectionne.poste}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">Encadreur</p>
              <p className="text-sm font-semibold text-gray-700">{stageSelectionne.encadreur_nom || 'Non précisé'}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-xs text-gray-400 mb-1">Filière</p>
              <p className="text-sm font-semibold text-gray-700">{stageSelectionne.filiere}</p>
            </div>
          </div>
        </div>
      )}

    </LayoutUniversite>
  )
}