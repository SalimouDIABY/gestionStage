import { useState, useEffect } from 'react'
import LayoutEntreprise from '../../layouts/LayoutEntreprise'
import { apiCandidaturesRecues, apiTraiterCandidature } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutConfig = {
  attente: { label: 'En attente', classe: 'bg-yellow-100 text-yellow-700' },
  acceptee: { label: 'Acceptée', classe: 'bg-green-100 text-green-700' },
  refusee: { label: 'Refusée', classe: 'bg-red-100 text-red-600' },
}

export default function CandidaturesRecues() {
  const { token } = useAuth()
  const [candidatures, setCandidatures] = useState([])
  const [chargement, setChargement] = useState(true)
  const [filtreStatut, setFiltreStatut] = useState('tous')
  const [succes, setSucces] = useState('')

  useEffect(() => {
    charger()
  }, [token])

  const charger = async () => {
    try {
      const data = await apiCandidaturesRecues(token)
      setCandidatures(data)
    } catch (error) {
      console.error(error)
    } finally {
      setChargement(false)
    }
  }

  const enAttente = candidatures.filter((c) => c.statut === 'attente').length
  const acceptees = candidatures.filter((c) => c.statut === 'acceptee').length
  const refusees = candidatures.filter((c) => c.statut === 'refusee').length

  const candidaturesFiltrees = candidatures.filter((c) => {
    if (filtreStatut === 'tous') return true
    return c.statut === filtreStatut
  })

  const handleAction = async (id, action) => {
    try {
      await apiTraiterCandidature(id, action, '', token)
      setSucces(
        action === 'acceptee' ? 'Candidature acceptée. Le candidat a été notifié.' :
        action === 'refusee' ? 'Candidature refusée. Le candidat a été notifié.' :
        'Candidature mise en attente.'
      )
      await charger()
      setTimeout(() => setSucces(''), 3000)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <LayoutEntreprise>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Candidatures reçues</h1>
        <p className="text-gray-500 mt-1">Traitez les candidatures envoyées par les étudiants.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-yellow-500">{enAttente}</p>
          <p className="text-sm text-gray-500 mt-1">En attente</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-green-600">{acceptees}</p>
          <p className="text-sm text-gray-500 mt-1">Acceptées</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-red-500">{refusees}</p>
          <p className="text-sm text-gray-500 mt-1">Refusées</p>
        </div>
      </div>

      {succes && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
          {succes}
        </div>
      )}

      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { val: 'tous', label: 'Tous' },
          { val: 'attente', label: 'En attente' },
          { val: 'acceptee', label: 'Acceptées' },
          { val: 'refusee', label: 'Refusées' },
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
          {[1,2,3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {candidaturesFiltrees.map((candidature) => {
            const config = statutConfig[candidature.statut]
            return (
              <div key={candidature.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h2 className="text-base font-semibold text-gray-800">{candidature.nom_etudiant}</h2>
                    <p className="text-sm text-orange-700 font-medium">{candidature.filiere}</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {candidature.email_etudiant} — Postulé le {new Date(candidature.date_candidature).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                    {config.label}
                  </span>
                </div>

                <div className="bg-gray-50 rounded-lg px-4 py-2 mb-4">
                  <p className="text-xs text-gray-500">
                    Offre : <span className="font-medium text-gray-700">{candidature.titre_offre}</span>
                  </p>
                </div>

                {candidature.statut === 'attente' && (
                  <div className="flex gap-3 border-t pt-4">
                    <button
                      onClick={() => handleAction(candidature.id, 'acceptee')}
                      className="bg-green-700 hover:bg-green-800 text-white text-xs font-semibold px-5 py-2 rounded-lg transition"
                    >
                      Accepter
                    </button>
                    <button
                      onClick={() => handleAction(candidature.id, 'refusee')}
                      className="bg-red-600 hover:bg-red-700 text-white text-xs font-semibold px-5 py-2 rounded-lg transition"
                    >
                      Refuser
                    </button>
                  </div>
                )}
              </div>
            )
          })}
          {candidaturesFiltrees.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
              Aucune candidature trouvée.
            </div>
          )}
        </div>
      )}

    </LayoutEntreprise>
  )
}