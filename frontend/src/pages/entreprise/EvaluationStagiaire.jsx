import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import LayoutEntreprise from '../../layouts/LayoutEntreprise'
import { apiSoumettreEvaluation } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const criteres = [
  { id: 'note_ponctualite', label: 'Ponctualité et assiduité' },
  { id: 'note_competences', label: 'Compétences techniques' },
  { id: 'note_comportement', label: 'Comportement et attitude' },
  { id: 'note_autonomie', label: 'Autonomie et initiative' },
  { id: 'note_qualite', label: 'Qualité du travail fourni' },
  { id: 'note_communication', label: 'Communication et travail en équipe' },
]

const notes = [
  { valeur: 1, label: 'Insuffisant' },
  { valeur: 2, label: 'Passable' },
  { valeur: 3, label: 'Bien' },
  { valeur: 4, label: 'Très bien' },
  { valeur: 5, label: 'Excellent' },
]

export default function EvaluationStagiaire() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { token } = useAuth()

  const [evaluations, setEvaluations] = useState({
    note_ponctualite: 0,
    note_competences: 0,
    note_comportement: 0,
    note_autonomie: 0,
    note_qualite: 0,
    note_communication: 0,
  })
  const [commentaire, setCommentaire] = useState('')
  const [envoye, setEnvoye] = useState(false)
  const [envoi, setEnvoi] = useState(false)
  const [erreur, setErreur] = useState('')
  const [moyenne, setMoyenne] = useState(0)

  const handleNote = (critereId, valeur) => {
    const nouvelles = { ...evaluations, [critereId]: valeur }
    setEvaluations(nouvelles)
    const valeurs = Object.values(nouvelles).filter((v) => v > 0)
    if (valeurs.length > 0) {
      setMoyenne((valeurs.reduce((a, b) => a + b, 0) / valeurs.length).toFixed(1))
    }
  }

  const handleSoumettre = async (e) => {
    e.preventDefault()
    const toutesNotees = Object.values(evaluations).every((v) => v > 0)
    if (!toutesNotees) {
      setErreur('Veuillez noter tous les critères.')
      return
    }
    if (!commentaire) {
      setErreur('Veuillez ajouter un commentaire général.')
      return
    }

    setEnvoi(true)
    try {
      await apiSoumettreEvaluation({
        stage_id: id,
        ...evaluations,
        commentaire_general: commentaire,
      }, token)
      setEnvoye(true)
      setErreur('')
    } catch (error) {
      setErreur(error.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <LayoutEntreprise>

      <button
        onClick={() => navigate('/entreprise/mes-stagiaires')}
        className="text-sm text-orange-700 hover:underline mb-6 inline-block"
      >
        ← Retour aux stagiaires
      </button>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Evaluation du stagiaire</h1>
        <p className="text-gray-500 mt-1">
          Remplissez la fiche d'évaluation finale. Elle sera transmise à l'université et à l'étudiant.
        </p>
      </div>

      {envoye ? (
        <div className="bg-white rounded-xl shadow-sm p-10 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-green-600 text-3xl">✓</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Evaluation soumise avec succès !</h2>
          <p className="text-gray-500 mb-2">La fiche d'évaluation a été transmise à l'université.</p>
          <p className="text-gray-500 mb-6">
            Moyenne générale : <strong className="text-orange-700 text-lg">{moyenne} / 5</strong>
          </p>
          <button
            onClick={() => navigate('/entreprise/mes-stagiaires')}
            className="bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold px-6 py-3 rounded-lg transition"
          >
            Retour aux stagiaires →
          </button>
        </div>
      ) : (
        <form onSubmit={handleSoumettre}>

          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-base font-semibold text-gray-800">Grille d'évaluation</h2>
              <div className="bg-orange-50 px-4 py-2 rounded-lg">
                <span className="text-xs text-gray-500">Moyenne : </span>
                <span className="text-lg font-bold text-orange-700">{moyenne} / 5</span>
              </div>
            </div>

            <div className="space-y-6">
              {criteres.map((critere) => (
                <div key={critere.id}>
                  <p className="text-sm font-medium text-gray-700 mb-2">{critere.label}</p>
                  <div className="flex gap-2 flex-wrap">
                    {notes.map((note) => (
                      <button
                        key={note.valeur}
                        type="button"
                        onClick={() => handleNote(critere.id, note.valeur)}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 border ${
                          evaluations[critere.id] === note.valeur
                            ? 'bg-orange-700 text-white border-orange-700'
                            : 'bg-white text-gray-600 border-gray-300 hover:border-orange-400 hover:text-orange-700'
                        }`}
                      >
                        {note.valeur} — {note.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <h2 className="text-base font-semibold text-gray-800 mb-3">Commentaire général</h2>
            <textarea
              value={commentaire}
              onChange={(e) => setCommentaire(e.target.value)}
              placeholder="Rédigez votre appréciation générale sur le stagiaire..."
              rows={5}
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {erreur && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
              {erreur}
            </div>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={envoi}
              className="bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold px-8 py-3 rounded-lg transition duration-200 disabled:opacity-60"
            >
              {envoi ? 'Envoi en cours...' : "Soumettre l'évaluation"}
            </button>
            <button
              type="button"
              onClick={() => navigate('/entreprise/mes-stagiaires')}
              className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium px-8 py-3 rounded-lg transition duration-200"
            >
              Annuler
            </button>
          </div>

        </form>
      )}

    </LayoutEntreprise>
  )
}