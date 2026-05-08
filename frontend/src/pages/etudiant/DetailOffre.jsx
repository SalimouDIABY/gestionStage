import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import LayoutEtudiant from '../../layouts/LayoutEtudiant'
import { apiGetOffreById } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

export default function DetailOffre() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { token } = useAuth()

  const [offre, setOffre] = useState(null)
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [cv, setCv] = useState(null)
  const [lettre, setLettre] = useState(null)
  const [envoye, setEnvoye] = useState(false)
  const [envoi, setEnvoi] = useState(false)
  const [erreurForm, setErreurForm] = useState('')

  useEffect(() => {
    const charger = async () => {
      try {
        const data = await apiGetOffreById(id)
        setOffre(data)
      } catch (error) {
        setErreur('Offre introuvable.')
      } finally {
        setChargement(false)
      }
    }
    charger()
  }, [id])

  const handlePostuler = async (e) => {
    e.preventDefault()
    if (!cv || !lettre) {
      setErreurForm('Veuillez joindre votre CV et votre lettre de motivation.')
      return
    }

    setEnvoi(true)
    try {
      const formData = new FormData()
      formData.append('offre_id', id)
      formData.append('cv', cv)
      formData.append('lettre', lettre)

      const response = await fetch('http://localhost:5000/api/candidatures', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      })
      const data = await response.json()

      if (!response.ok) throw new Error(data.message)
      setEnvoye(true)
      setErreurForm('')
    } catch (error) {
      setErreurForm(error.message)
    } finally {
      setEnvoi(false)
    }
  }

  if (chargement) {
    return (
      <LayoutEtudiant>
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/2" />
          <div className="h-4 bg-gray-200 rounded w-1/3" />
          <div className="h-32 bg-gray-200 rounded" />
        </div>
      </LayoutEtudiant>
    )
  }

  if (erreur || !offre) {
    return (
      <LayoutEtudiant>
        <div className="text-center text-gray-500 mt-20">
          <p className="text-xl font-semibold">Offre introuvable.</p>
          <button
            onClick={() => navigate('/etudiant/offres')}
            className="mt-4 bg-blue-700 text-white px-5 py-2 rounded-lg text-sm"
          >
            Retour aux offres
          </button>
        </div>
      </LayoutEtudiant>
    )
  }

  const competences = offre.competences_requises
    ? offre.competences_requises.split(',').map((c) => c.trim())
    : []

  return (
    <LayoutEtudiant>

      <button
        onClick={() => navigate('/etudiant/offres')}
        className="text-sm text-blue-700 hover:underline mb-6 inline-block"
      >
        ← Retour aux offres
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Détails */}
        <div className="lg:col-span-2 space-y-6">

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h1 className="text-xl font-bold text-gray-800">{offre.titre}</h1>
                <p className="text-blue-700 font-medium mt-1">{offre.nom_entreprise}</p>
              </div>
              <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                {offre.domaine}
              </span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">{offre.description}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4">Informations du stage</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Durée</p>
                <p className="text-sm font-semibold text-gray-700">{offre.duree}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Période</p>
                <p className="text-sm font-semibold text-gray-700">{offre.periode || 'Non précisée'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Lieu</p>
                <p className="text-sm font-semibold text-gray-700">{offre.lieu || 'Non précisé'}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-xs text-gray-400 mb-1">Places disponibles</p>
                <p className="text-sm font-semibold text-gray-700">{offre.nombre_places} place(s)</p>
              </div>
            </div>
          </div>

          {competences.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-base font-semibold text-gray-800 mb-4">Compétences requises</h2>
              <div className="flex flex-wrap gap-2">
                {competences.map((comp, index) => (
                  <span key={index} className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Formulaire candidature */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">

            <div className="bg-red-50 text-red-600 text-xs text-center rounded-lg px-3 py-2 mb-4">
              Date limite : {new Date(offre.date_limite).toLocaleDateString('fr-FR')}
            </div>

            {envoye ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-2xl">✓</span>
                </div>
                <h3 className="text-base font-semibold text-gray-800 mb-1">Candidature envoyée !</h3>
                <p className="text-sm text-gray-500 mb-4">
                  Votre candidature a été transmise à {offre.nom_entreprise}.
                </p>
                <button
                  onClick={() => navigate('/etudiant/candidatures')}
                  className="w-full bg-blue-700 text-white text-sm py-2 rounded-lg hover:bg-blue-800 transition"
                >
                  Voir mes candidatures →
                </button>
              </div>
            ) : (
              <form onSubmit={handlePostuler} className="space-y-4">
                <h2 className="text-base font-semibold text-gray-800 mb-2">Postuler à cette offre</h2>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Votre CV (PDF)</label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setCv(e.target.files[0])}
                    className="w-full text-xs text-gray-500 border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Lettre de motivation (PDF)</label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={(e) => setLettre(e.target.files[0])}
                    className="w-full text-xs text-gray-500 border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>

                {erreurForm && (
                  <p className="text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">{erreurForm}</p>
                )}

                <button
                  type="submit"
                  disabled={envoi}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold py-3 rounded-lg transition duration-200 disabled:opacity-60"
                >
                  {envoi ? 'Envoi en cours...' : 'Envoyer ma candidature'}
                </button>
              </form>
            )}

          </div>
        </div>

      </div>

    </LayoutEtudiant>
  )
}