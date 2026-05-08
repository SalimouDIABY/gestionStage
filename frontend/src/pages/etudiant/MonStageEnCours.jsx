import { useState, useEffect } from 'react'
import LayoutEtudiant from '../../layouts/LayoutEtudiant'
import { apiGetMonStage, apiGetRapportsStage } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutRapport = {
  valide: { label: 'Validé', classe: 'bg-green-100 text-green-700' },
  corriger: { label: 'À corriger', classe: 'bg-orange-100 text-orange-700' },
  attente: { label: 'En attente', classe: 'bg-yellow-100 text-yellow-700' },
  refuse: { label: 'Refusé', classe: 'bg-red-100 text-red-600' },
}

export default function MonStageEnCours() {
  const { token } = useAuth()
  const [stage, setStage] = useState(null)
  const [rapports, setRapports] = useState([])
  const [chargement, setChargement] = useState(true)
  const [fichier, setFichier] = useState(null)
  const [titreRapport, setTitreRapport] = useState('')
  const [envoye, setEnvoye] = useState(false)
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    const charger = async () => {
      try {
        const stageData = await apiGetMonStage(token)
        setStage(stageData)
        const rapportsData = await apiGetRapportsStage(stageData.id, token)
        setRapports(rapportsData)
      } catch (error) {
        setErreur('Aucun stage en cours trouvé.')
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [token])

  const handleDepot = async (e) => {
    e.preventDefault()
    if (!fichier || !titreRapport) {
      setErreur('Veuillez renseigner le titre et joindre un fichier.')
      return
    }

    setEnvoi(true)
    try {
      const formData = new FormData()
      formData.append('stage_id', stage.id)
      formData.append('titre', titreRapport)
      formData.append('rapport', fichier)

      const response = await fetch('http://localhost:5000/api/rapports', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      setEnvoye(true)
      setErreur('')
      const rapportsData = await apiGetRapportsStage(stage.id, token)
      setRapports(rapportsData)
    } catch (error) {
      setErreur(error.message)
    } finally {
      setEnvoi(false)
    }
  }

  if (chargement) {
    return (
      <LayoutEtudiant>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/2" />
          <div className="h-32 bg-gray-200 rounded" />
          <div className="h-32 bg-gray-200 rounded" />
        </div>
      </LayoutEtudiant>
    )
  }

  if (!stage) {
    return (
      <LayoutEtudiant>
        <div className="text-center mt-20">
          <h1 className="text-xl font-bold text-gray-800 mb-2">Aucun stage en cours</h1>
          <p className="text-gray-500">Vous n'avez pas de stage actif pour le moment.</p>
        </div>
      </LayoutEtudiant>
    )
  }

  return (
    <LayoutEtudiant>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mon stage en cours</h1>
        <p className="text-gray-500 mt-1">Suivez votre stage et déposez vos rapports.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 space-y-6">

          {/* Infos stage */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-800">Informations du stage</h2>
              <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                En cours
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Entreprise</p>
                <p className="text-sm font-semibold text-gray-700">{stage.nom_entreprise}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Poste</p>
                <p className="text-sm font-semibold text-gray-700">{stage.poste}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Encadreur</p>
                <p className="text-sm font-semibold text-gray-700">{stage.encadreur_nom || 'Non précisé'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Email encadreur</p>
                <p className="text-sm font-semibold text-gray-700">{stage.encadreur_email || 'Non précisé'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Date de début</p>
                <p className="text-sm font-semibold text-gray-700">
                  {new Date(stage.date_debut).toLocaleDateString('fr-FR')}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Date de fin</p>
                <p className="text-sm font-semibold text-gray-700">
                  {new Date(stage.date_fin).toLocaleDateString('fr-FR')}
                </p>
              </div>
            </div>
          </div>

          {/* Rapports */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Mes rapports déposés</h2>
            {rapports.length === 0 ? (
              <p className="text-sm text-gray-400">Aucun rapport déposé pour le moment.</p>
            ) : (
              <div className="space-y-3">
                {rapports.map((rapport) => {
                  const config = statutRapport[rapport.statut]
                  return (
                    <div key={rapport.id} className="border border-gray-100 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-semibold text-gray-700">{rapport.titre}</p>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${config.classe}`}>
                          {config.label}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400 mb-2">
                        Déposé le {new Date(rapport.date_depot).toLocaleDateString('fr-FR')}
                      </p>
                      {rapport.commentaire_universite && (
                        <div className="bg-blue-50 text-blue-700 text-xs px-3 py-2 rounded-lg">
                          Commentaire : {rapport.commentaire_universite}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>

        </div>

        {/* Colonne droite */}
        <div className="space-y-6">

          {/* Déposer rapport */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Déposer un rapport</h2>
            {envoye ? (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-xl">✓</span>
                </div>
                <p className="text-sm font-semibold text-gray-800">Rapport déposé !</p>
                <p className="text-xs text-gray-500 mt-1">L'université a été notifiée.</p>
                <button
                  onClick={() => { setEnvoye(false); setFichier(null); setTitreRapport('') }}
                  className="mt-3 text-xs text-blue-700 hover:underline"
                >
                  Déposer un autre rapport
                </button>
              </div>
            ) : (
              <form onSubmit={handleDepot} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Titre du rapport</label>
                  <input
                    type="text"
                    value={titreRapport}
                    onChange={(e) => setTitreRapport(e.target.value)}
                    placeholder="Ex: Rapport semaine 5"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Fichier (PDF)</label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setFichier(e.target.files[0])}
                    className="w-full text-xs text-gray-500 border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                {erreur && (
                  <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{erreur}</p>
                )}
                <button
                  type="submit"
                  disabled={envoi}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-60"
                >
                  {envoi ? 'Dépôt en cours...' : 'Déposer le rapport'}
                </button>
              </form>
            )}
          </div>

          {/* Convention */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-3">Mes documents</h2>
            <div className="bg-gray-50 rounded-lg px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700">Convention de stage</p>
                <p className="text-xs text-gray-400">Signée</p>
              </div>
              <button className="text-xs bg-blue-700 text-white px-3 py-1 rounded-lg hover:bg-blue-800 transition">
                Télécharger
              </button>
            </div>
          </div>

        </div>
      </div>

    </LayoutEtudiant>
  )
}