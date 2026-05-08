import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { apiGetStatistiquesPubliques, apiGetOffresRecentes } from '../../api/api.js'

const fonctionnalites = [
  {
    titre: 'Pour les étudiants',
    couleur: 'bg-blue-50 border-blue-200',
    titreCouleur: 'text-blue-700',
    items: [
      'Consulter les offres de stage',
      'Postuler en ligne avec CV et lettre',
      'Suivre le statut de ses candidatures',
      'Déposer ses rapports de stage',
      'Télécharger sa convention de stage',
    ],
  },
  {
    titre: "Pour l'université",
    couleur: 'bg-green-50 border-green-200',
    titreCouleur: 'text-green-700',
    items: [
      'Gérer les étudiants et entreprises',
      'Publier des offres de stage',
      'Recommander des étudiants',
      'Valider les rapports de stage',
      'Consulter les statistiques',
    ],
  },
  {
    titre: "Pour les entreprises",
    couleur: 'bg-orange-50 border-orange-200',
    titreCouleur: 'text-orange-700',
    items: [
      'Publier des offres de stage',
      'Traiter les candidatures reçues',
      'Demander des stagiaires à l\'université',
      'Suivre les stagiaires en cours',
      'Evaluer les stagiaires en fin de stage',
    ],
  },
]

export default function Accueil() {
  const navigate = useNavigate()
  const [stats, setStats] = useState([])
  const [offresRecentes, setOffresRecentes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const chargerDonnees = async () => {
      try {
        const statsData = await apiGetStatistiquesPubliques()
        setStats([
          { valeur: `${statsData.total_etudiants}+`, label: 'Etudiants inscrits' },
          { valeur: `${statsData.total_entreprises}`, label: 'Entreprises partenaires' },
          { valeur: `${statsData.stages_en_cours}`, label: 'Stages en cours' },
          { valeur: `${statsData.rapports_valides}`, label: 'Rapports validés' },
        ])

        const offresData = await apiGetOffresRecentes()
        setOffresRecentes(offresData)
      } catch (error) {
        console.error('Erreur chargement données:', error)
        // Fallback values si erreur
        setStats([
          { valeur: '--', label: 'Etudiants inscrits' },
          { valeur: '--', label: 'Entreprises partenaires' },
          { valeur: '--', label: 'Stages en cours' },
          { valeur: '--', label: 'Rapports validés' },
        ])
      } finally {
        setLoading(false)
      }
    }

    chargerDonnees()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Barre de navigation */}
      <nav className="bg-white shadow-sm px-8 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-blue-900">GestionStages</h1>
          <p className="text-xs text-gray-400">Université Nongo Conakry</p>
        </div>
        <button
          onClick={() => navigate('/connexion')}
          className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-5 py-2 rounded-lg transition duration-200"
        >
          Se connecter
        </button>
      </nav>

      {/* Hero */}
      <div className="bg-gradient-to-br from-blue-900 to-blue-700 text-white py-20 px-8 text-center">
        <h2 className="text-4xl font-bold mb-4">
          Plateforme de gestion des stages académiques
        </h2>
        <p className="text-blue-200 text-lg max-w-2xl mx-auto mb-8">
          Une solution complète pour connecter les étudiants, l'université et les entreprises
          autour du suivi des stages académiques.
        </p>
        <button
          onClick={() => navigate('/connexion')}
          className="bg-white text-blue-800 font-semibold px-8 py-3 rounded-lg hover:bg-blue-50 transition duration-200 text-sm"
        >
          Accéder à la plateforme →
        </button>
      </div>

      {/* Statistiques */}
      <div className="bg-white py-12 px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <p className="text-3xl font-bold text-blue-700">{stat.valeur}</p>
              <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Fonctionnalités par acteur */}
      <div className="py-16 px-8 max-w-6xl mx-auto">
        <h3 className="text-2xl font-bold text-gray-800 text-center mb-10">
          Une plateforme pensée pour chaque acteur
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fonctionnalites.map((f, index) => (
            <div key={index} className={`border rounded-xl p-6 ${f.couleur}`}>
              <h4 className={`text-base font-bold mb-4 ${f.titreCouleur}`}>{f.titre}</h4>
              <ul className="space-y-2">
                {f.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5 flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Dernières offres */}
      <div className="bg-white py-16 px-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-10">
            Dernières offres de stage disponibles
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {offresRecentes.length > 0 ? (
              offresRecentes.map((offre, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition duration-200">
                  <h4 className="text-base font-semibold text-gray-800 mb-1">{offre.titre}</h4>
                  <p className="text-sm text-blue-700 font-medium mb-3">{offre.entreprise || 'Entreprise'}</p>
                  <div className="flex gap-2 text-xs">
                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{offre.domaine}</span>
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full">{offre.duree}</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-3 text-center py-8 text-gray-500">
                Aucune offre disponible pour le moment
              </div>
            )}
          </div>
          <div className="text-center">
            <button
              onClick={() => navigate('/connexion')}
              className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-semibold px-6 py-3 rounded-lg transition duration-200"
            >
              Connectez-vous pour voir toutes les offres →
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-8 px-8 text-center">
        <p className="text-sm font-semibold">GestionStages — Université Nongo Conakry</p>
        <p className="text-blue-300 text-xs mt-1">Plateforme de suivi des stages académiques</p>
      </footer>

    </div>
  )
}