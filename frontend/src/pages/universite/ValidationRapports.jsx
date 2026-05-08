import { useState, useEffect } from 'react'
import LayoutUniversite from '../../layouts/LayoutUniversite'
import { apiGetTousLesRapports, apiTraiterRapport } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutConfig = {
  attente: { label: 'En attente', classe: 'bg-yellow-100 text-yellow-700' },
  valide: { label: 'Validé', classe: 'bg-green-100 text-green-700' },
  corriger: { label: 'À corriger', classe: 'bg-orange-100 text-orange-700' },
  refuse: { label: 'Refusé', classe: 'bg-red-100 text-red-600' },
}

export default function ValidationRapports() {
  const { token } = useAuth()
  const [rapports, setRapports] = useState([])
  const [chargement, setChargement] = useState(true)
  const [filtreStatut, setFiltreStatut] = useState('tous')
  const [rapportSelectionne, setRapportSelectionne] = useState(null)
  const [commentaire, setCommentaire] = useState('')
  const [succes, setSucces] = useState('')

  useEffect(() => {
    charger()
  }, [token])

  const charger = async () => {
    try {
      const data = await apiGetTousLesRapports(token)
      setRapports(data)
    } catch (error) {
      console.error(error)
    } finally {
      setChargement(false)
    }
  }

  const enAttente = rapports.filter((r) => r.statut === 'attente').length
  const valides = rapports.filter((r) => r.statut === 'valide').length
  const acorriger = rapports.filter((r) => r.statut === 'corriger').length

  const rapportsFiltres = rapports.filter((r) => {
    if (filtreStatut === 'tous') return true
    return r.statut === filtreStatut
  })

  const handleAction = async (id, action) => {
    try {
      await apiTraiterRapport(id, action, commentaire, token)
      setSucces(
        action === 'valide' ? 'Rapport validé avec succès.' :
        action === 'corriger' ? 'Demande de correction envoyée.' :
        'Rapport refusé.'
      )
      setRapportSelectionne(null)
      setCommentaire('')
      await charger()
      setTimeout(() => setSucces(''), 3000)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <LayoutUniversite>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Validation des rapports</h1>
        <p className="text-gray-500 mt-1">Examinez et validez les rapports déposés par les étudiants.</p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-yellow-500">{enAttente}</p>
          <p className="text-sm text-gray-500 mt-1">En attente</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-green-600">{valides}</p>
          <p className="text-sm text-gray-500 mt-1">Validés</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-orange-500">{acorriger}</p>
          <p className="text-sm text-gray-500 mt-1">À corriger</p>
        </div>
      </div>

      {succes && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
          {succes}
        </div>
      )}

      {/* Filtres */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { val: 'tous', label: 'Tous' },
          { val: 'attente', label: 'En attente' },
          { val: 'valide', label: 'Validés' },
          { val: 'corriger', label: 'À corriger' },
          { val: 'refuse', label: 'Refusés' },
        ].map((f) => (
          <button
            key={f.val}
            onClick={() => setFiltreStatut(f.val)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 ${
              filtreStatut === f.val
                ? 'bg-green-700 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Liste */}
      {chargement ? (
        <div className="space-y-4">
          {[1,2,3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {rapportsFiltres.map((rapport) => {
            const config = statutConfig[rapport.statut]
            const estSelectionne = rapportSelectionne?.id === rapport.id
            return (
              <div key={rapport.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h2 className="text-base font-semibold text-gray-800">{rapport.titre}</h2>
                    <p className="text-sm text-green-700 font-medium">{rapport.nom_etudiant}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {rapport.nom_entreprise} — Déposé le {new Date(rapport.date_depot).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                    {config.label}
                  </span>
                </div>

                {rapport.statut === 'attente' && (
                  <div className="mt-4">
                    <button
                      onClick={() => setRapportSelectionne(estSelectionne ? null : rapport)}
                      className="text-sm text-green-700 hover:underline font-medium"
                    >
                      {estSelectionne ? 'Fermer' : 'Examiner le rapport →'}
                    </button>
                    {estSelectionne && (
                      <div className="mt-4 border-t pt-4 space-y-3">
                        <div>
                          <label className="block text-xs font-medium text-gray-600 mb-1">
                            Commentaire
                          </label>
                          <textarea
                            value={commentaire}
                            onChange={(e) => setCommentaire(e.target.value)}
                            placeholder="Ecrivez votre commentaire..."
                            rows={3}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                          />
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => handleAction(rapport.id, 'valide')}
                            className="bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-5 py-2 rounded-lg transition"
                          >
                            Valider
                          </button>
                          <button
                            onClick={() => handleAction(rapport.id, 'corriger')}
                            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2 rounded-lg transition"
                          >
                            Demander une correction
                          </button>
                          <button
                            onClick={() => handleAction(rapport.id, 'refuse')}
                            className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition"
                          >
                            Refuser
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
          {rapportsFiltres.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
              Aucun rapport trouvé.
            </div>
          )}
        </div>
      )}

    </LayoutUniversite>
  )
}