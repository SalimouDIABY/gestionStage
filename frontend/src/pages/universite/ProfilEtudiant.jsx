import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import LayoutUniversite from '../../layouts/LayoutUniversite'
import { apiGetEtudiantById } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutCandidature = {
  acceptee: { label: 'Acceptée', classe: 'bg-green-100 text-green-700' },
  refusee: { label: 'Refusée', classe: 'bg-red-100 text-red-600' },
  attente: { label: 'En attente', classe: 'bg-yellow-100 text-yellow-700' },
}

const statutRapport = {
  valide: { label: 'Validé', classe: 'bg-green-100 text-green-700' },
  corriger: { label: 'À corriger', classe: 'bg-orange-100 text-orange-700' },
  attente: { label: 'En attente', classe: 'bg-yellow-100 text-yellow-700' },
  refuse: { label: 'Refusé', classe: 'bg-red-100 text-red-600' },
}

export default function ProfilEtudiant() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { token } = useAuth()
  const [etudiant, setEtudiant] = useState(null)
  const [chargement, setChargement] = useState(true)
  const [afficherRecommandation, setAfficherRecommandation] = useState(false)
  const [recommandation, setRecommandation] = useState({ entreprise: '', message: '' })
  const [recommandationEnvoyee, setRecommandationEnvoyee] = useState(false)

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await apiGetEtudiantById(id, token)
        setEtudiant(data)
      } catch (error) {
        console.error(error)
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [id, token])

  const handleRecommander = (e) => {
    e.preventDefault()
    if (!recommandation.entreprise || !recommandation.message) return
    setRecommandationEnvoyee(true)
    setAfficherRecommandation(false)
  }

  if (chargement) {
    return (
      <LayoutUniversite>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/3" />
          <div className="h-32 bg-gray-200 rounded" />
        </div>
      </LayoutUniversite>
    )
  }

  if (!etudiant) {
    return (
      <LayoutUniversite>
        <div className="text-center text-gray-500 mt-20">
          <p className="text-xl font-semibold">Etudiant introuvable.</p>
          <button
            onClick={() => navigate('/universite/etudiants')}
            className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg text-sm"
          >
            Retour à la liste
          </button>
        </div>
      </LayoutUniversite>
    )
  }

  const stageEnCours = etudiant.stages?.find((s) => s.statut === 'en_cours')

  return (
    <LayoutUniversite>

      <button
        onClick={() => navigate('/universite/etudiants')}
        className="text-sm text-green-700 hover:underline mb-6 inline-block"
      >
        ← Retour à la liste
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="space-y-6">

          <div className="bg-white rounded-xl shadow-sm p-6 text-center">
            <div className="w-16 h-16 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-3">
              <span className="text-white text-2xl font-bold">{etudiant.nom?.charAt(0)}</span>
            </div>
            <h1 className="text-lg font-bold text-gray-800">{etudiant.nom}</h1>
            <p className="text-sm text-gray-500">{etudiant.filiere} — {etudiant.niveau}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Informations</h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-400">Matricule</p>
                <p className="text-sm font-medium text-gray-700">{etudiant.matricule}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Email</p>
                <p className="text-sm font-medium text-gray-700">{etudiant.email}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Téléphone</p>
                <p className="text-sm font-medium text-gray-700">{etudiant.telephone || 'Non renseigné'}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-3">Recommandation</h2>
            {recommandationEnvoyee ? (
              <div className="bg-green-50 text-green-700 text-sm px-4 py-3 rounded-lg">
                Recommandation envoyée avec succès.
              </div>
            ) : (
              <>
                <button
                  onClick={() => setAfficherRecommandation(!afficherRecommandation)}
                  className="w-full bg-green-700 hover:bg-green-800 text-white text-sm font-semibold py-2 rounded-lg transition"
                >
                  Recommander à une entreprise
                </button>
                {afficherRecommandation && (
                  <form onSubmit={handleRecommander} className="mt-4 space-y-3">
                    <select
                      value={recommandation.entreprise}
                      onChange={(e) => setRecommandation({ ...recommandation, entreprise: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Choisir une entreprise</option>
                      <option value="SiliconGuinea">SiliconGuinea</option>
                      <option value="Revyon Tech">Revyon Tech</option>
                      <option value="Orange Guinée">Orange Guinée</option>
                      <option value="Ecobank Guinée">Ecobank Guinée</option>
                    </select>
                    <textarea
                      value={recommandation.message}
                      onChange={(e) => setRecommandation({ ...recommandation, message: e.target.value })}
                      placeholder="Message de recommandation..."
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                    <button
                      type="submit"
                      className="w-full bg-green-700 text-white text-sm py-2 rounded-lg hover:bg-green-800 transition"
                    >
                      Envoyer
                    </button>
                  </form>
                )}
              </>
            )}
          </div>

        </div>

        <div className="lg:col-span-2 space-y-6">

          {stageEnCours && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-base font-semibold text-gray-800 mb-4">Stage en cours</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-400 mb-1">Entreprise</p>
                  <p className="text-sm font-semibold text-gray-700">{stageEnCours.nom_entreprise}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-400 mb-1">Poste</p>
                  <p className="text-sm font-semibold text-gray-700">{stageEnCours.poste}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-400 mb-1">Date de début</p>
                  <p className="text-sm font-semibold text-gray-700">
                    {new Date(stageEnCours.date_debut).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-400 mb-1">Date de fin</p>
                  <p className="text-sm font-semibold text-gray-700">
                    {new Date(stageEnCours.date_fin).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Historique des candidatures</h2>
            {etudiant.candidatures?.length === 0 ? (
              <p className="text-sm text-gray-400">Aucune candidature.</p>
            ) : (
              <div className="space-y-3">
                {etudiant.candidatures?.map((c, index) => {
                  const config = statutCandidature[c.statut]
                  return (
                    <div key={index} className="flex items-center justify-between border-b pb-3 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-gray-700">{c.titre}</p>
                        <p className="text-xs text-gray-400">
                          {c.nom_entreprise} — {new Date(c.date_candidature).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                        {config.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Rapports de stage</h2>
            {etudiant.rapports?.length === 0 ? (
              <p className="text-sm text-gray-400">Aucun rapport déposé.</p>
            ) : (
              <div className="space-y-3">
                {etudiant.rapports?.map((r, index) => {
                  const config = statutRapport[r.statut]
                  return (
                    <div key={index} className="flex items-center justify-between border-b pb-3 last:border-0">
                      <div>
                        <p className="text-sm font-medium text-gray-700">{r.titre}</p>
                        <p className="text-xs text-gray-400">
                          Déposé le {new Date(r.date_depot).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                        {config.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

        </div>
      </div>

    </LayoutUniversite>
  )
}