import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LayoutEntreprise from '../../layouts/LayoutEntreprise'
import { apiGetMesStagiaires, apiGetRapportsStage } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutConfig = {
  en_cours: { label: 'En cours', classe: 'bg-green-100 text-green-700' },
  termine: { label: 'Terminé', classe: 'bg-blue-100 text-blue-700' },
  abandonne: { label: 'Abandonné', classe: 'bg-red-100 text-red-600' },
}

const statutRapport = {
  valide: { label: 'Validé', classe: 'bg-green-100 text-green-700' },
  attente: { label: 'En attente', classe: 'bg-yellow-100 text-yellow-700' },
  corriger: { label: 'À corriger', classe: 'bg-orange-100 text-orange-700' },
  refuse: { label: 'Refusé', classe: 'bg-red-100 text-red-600' },
}

export default function MesStagiaires() {
  const { token } = useAuth()
  const navigate = useNavigate()
  const [stagiaires, setStagiaires] = useState([])
  const [chargement, setChargement] = useState(true)
  const [filtreStatut, setFiltreStatut] = useState('tous')
  const [stagiaireSelectionne, setStagiaireSelectionne] = useState(null)
  const [rapports, setRapports] = useState([])
  const [chargementRapports, setChargementRapports] = useState(false)

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await apiGetMesStagiaires(token)
        setStagiaires(data)
      } catch (error) {
        console.error(error)
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [token])

  const handleVoirRapports = async (stagiaire) => {
    if (stagiaireSelectionne?.id === stagiaire.id) {
      setStagiaireSelectionne(null)
      setRapports([])
      return
    }
    setStagiaireSelectionne(stagiaire)
    setChargementRapports(true)
    try {
      const data = await apiGetRapportsStage(stagiaire.id, token)
      setRapports(data)
    } catch (error) {
      console.error(error)
    } finally {
      setChargementRapports(false)
    }
  }

  const stagiairesFilltres = stagiaires.filter((s) => {
    if (filtreStatut === 'tous') return true
    return s.statut === filtreStatut
  })

  const enCours = stagiaires.filter((s) => s.statut === 'en_cours').length
  const termines = stagiaires.filter((s) => s.statut === 'termine').length

  return (
    <LayoutEntreprise>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Mes stagiaires</h1>
        <p className="text-gray-500 mt-1">Suivez vos stagiaires et consultez leurs rapports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-green-600">{enCours}</p>
          <p className="text-sm text-gray-500 mt-1">Stagiaires en cours</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-blue-600">{termines}</p>
          <p className="text-sm text-gray-500 mt-1">Stages terminés</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {[
          { val: 'tous', label: 'Tous' },
          { val: 'en_cours', label: 'En cours' },
          { val: 'termine', label: 'Terminés' },
        ].map((f) => (
          <button
            key={f.val}
            onClick={() => setFiltreStatut(f.val)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 ${
              filtreStatut === f.val
                ? 'bg-orange-700 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {chargement ? (
        <div className="space-y-4">
          {[1,2].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {stagiairesFilltres.map((stagiaire) => {
            const config = statutConfig[stagiaire.statut]
            const estSelectionne = stagiaireSelectionne?.id === stagiaire.id

            return (
              <div key={stagiaire.id} className="bg-white rounded-xl shadow-sm p-6">

                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-orange-700 rounded-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {stagiaire.nom_etudiant?.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h2 className="text-base font-semibold text-gray-800">{stagiaire.nom_etudiant}</h2>
                      <p className="text-sm text-orange-700 font-medium">{stagiaire.poste}</p>
                      <p className="text-xs text-gray-400">{stagiaire.email_etudiant}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                    {config.label}
                  </span>
                </div>

                <div className="flex gap-4 mb-4">
                  <div className="bg-gray-50 rounded-lg px-4 py-2 text-xs">
                    <span className="text-gray-400">Début : </span>
                    <span className="font-medium text-gray-700">
                      {new Date(stagiaire.date_debut).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-lg px-4 py-2 text-xs">
                    <span className="text-gray-400">Fin : </span>
                    <span className="font-medium text-gray-700">
                      {new Date(stagiaire.date_fin).toLocaleDateString('fr-FR')}
                    </span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleVoirRapports(stagiaire)}
                    className="text-sm bg-orange-50 text-orange-700 hover:bg-orange-100 px-4 py-2 rounded-lg font-medium transition"
                  >
                    {estSelectionne ? 'Masquer les rapports' : 'Voir les rapports'}
                  </button>
                  {stagiaire.statut === 'en_cours' && (
                    <button
                      onClick={() => navigate(`/entreprise/evaluation/${stagiaire.id}`)}
                      className="text-sm bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg font-medium transition"
                    >
                      Evaluer le stagiaire →
                    </button>
                  )}
                </div>

                {estSelectionne && (
                  <div className="mt-4 border-t pt-4">
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Rapports déposés</h3>
                    {chargementRapports ? (
                      <div className="animate-pulse h-10 bg-gray-100 rounded-lg" />
                    ) : rapports.length === 0 ? (
                      <p className="text-sm text-gray-400">Aucun rapport déposé.</p>
                    ) : (
                      <div className="space-y-2">
                        {rapports.map((rapport, index) => {
                          const configR = statutRapport[rapport.statut]
                          return (
                            <div key={index} className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3">
                              <div>
                                <p className="text-sm font-medium text-gray-700">{rapport.titre}</p>
                                <p className="text-xs text-gray-400">
                                  Déposé le {new Date(rapport.date_depot).toLocaleDateString('fr-FR')}
                                </p>
                              </div>
                              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${configR.classe}`}>
                                {configR.label}
                              </span>
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )}

              </div>
            )
          })}
          {stagiairesFilltres.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
              Aucun stagiaire trouvé.
            </div>
          )}
        </div>
      )}

    </LayoutEntreprise>
  )
}