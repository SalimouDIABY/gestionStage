import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LayoutEtudiant from '../../layouts/LayoutEtudiant'
import { apiGetOffres } from '../../api/api'

const domaines = ['Tous', 'Informatique', 'Marketing', 'Finance', 'Télécommunications']

export default function ListeOffres() {
  const [offres, setOffres] = useState([])
  const [chargement, setChargement] = useState(true)
  const [erreur, setErreur] = useState('')
  const [recherche, setRecherche] = useState('')
  const [domaineSelectionne, setDomaineSelectionne] = useState('Tous')
  const navigate = useNavigate()

  useEffect(() => {
    const chargerOffres = async () => {
      try {
        const data = await apiGetOffres()
        setOffres(data)
      } catch (error) {
        setErreur('Impossible de charger les offres.')
      } finally {
        setChargement(false)
      }
    }
    chargerOffres()
  }, [])

  const offresFiltrees = offres.filter((offre) => {
    const matchRecherche =
      offre.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      offre.nom_entreprise?.toLowerCase().includes(recherche.toLowerCase())
    const matchDomaine =
      domaineSelectionne === 'Tous' || offre.domaine === domaineSelectionne
    return matchRecherche && matchDomaine
  })

  return (
    <LayoutEtudiant>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Offres de stage</h1>
        <p className="text-gray-500 mt-1">
          {chargement ? 'Chargement...' : `${offres.length} offres disponibles.`}
        </p>
      </div>

      {/* Recherche et filtres */}
      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Rechercher par titre ou entreprise..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex gap-2 flex-wrap">
          {domaines.map((domaine) => (
            <button
              key={domaine}
              onClick={() => setDomaineSelectionne(domaine)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 ${
                domaineSelectionne === domaine
                  ? 'bg-blue-700 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {domaine}
            </button>
          ))}
        </div>
      </div>

      {/* Erreur */}
      {erreur && (
        <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 rounded-lg mb-4">
          {erreur}
        </div>
      )}

      {/* Chargement */}
      {chargement ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2 mb-4" />
              <div className="h-3 bg-gray-200 rounded w-full mb-2" />
              <div className="h-3 bg-gray-200 rounded w-5/6" />
            </div>
          ))}
        </div>
      ) : offresFiltrees.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
          Aucune offre ne correspond à votre recherche.
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {offresFiltrees.map((offre) => (
            <div key={offre.id} className="bg-white rounded-xl shadow-sm p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-base font-semibold text-gray-800">{offre.titre}</h2>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full ml-2 flex-shrink-0">
                    {offre.domaine}
                  </span>
                </div>
                <p className="text-sm text-blue-700 font-medium mb-1">{offre.nom_entreprise}</p>
                <p className="text-sm text-gray-500 mb-3">{offre.description}</p>
                <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
                  <span className="bg-gray-100 px-3 py-1 rounded-full">Durée : {offre.duree}</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full">Places : {offre.nombre_places}</span>
                  <span className="bg-red-50 text-red-500 px-3 py-1 rounded-full">
                    Limite : {new Date(offre.date_limite).toLocaleDateString('fr-FR')}
                  </span>
                </div>
              </div>
              <button
                onClick={() => navigate(`/etudiant/offres/${offre.id}`)}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium py-2 rounded-lg transition duration-200"
              >
                Voir le détail et postuler →
              </button>
            </div>
          ))}
        </div>
      )}

    </LayoutEtudiant>
  )
}