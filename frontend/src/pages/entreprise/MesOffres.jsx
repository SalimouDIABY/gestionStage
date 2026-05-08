import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LayoutEntreprise from '../../layouts/LayoutEntreprise'
import { apiGetOffresEntreprise, apiCreerOffre, apiFermerOffre, apiSupprimerOffre } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutConfig = {
  active: { label: 'Active', classe: 'bg-green-100 text-green-700' },
  expiree: { label: 'Expirée', classe: 'bg-gray-100 text-gray-500' },
  fermee: { label: 'Fermée', classe: 'bg-red-100 text-red-600' },
}

export default function MesOffres() {
  const { token } = useAuth()
  const navigate = useNavigate()
  const [offres, setOffres] = useState([])
  const [chargement, setChargement] = useState(true)
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [succes, setSucces] = useState('')
  const [erreur, setErreur] = useState('')
  const [envoi, setEnvoi] = useState(false)
  const [form, setForm] = useState({
    titre: '', domaine: '', duree: '', dateLimite: '', places: '', description: '',
  })

  useEffect(() => {
    charger()
  }, [token])

  const charger = async () => {
    try {
      const data = await apiGetOffresEntreprise(token)
      setOffres(data)
    } catch (error) {
      console.error(error)
    } finally {
      setChargement(false)
    }
  }

  const handlePublier = async (e) => {
    e.preventDefault()
    if (!form.titre || !form.domaine || !form.duree || !form.dateLimite || !form.places || !form.description) {
      setErreur('Veuillez remplir tous les champs.')
      return
    }
    setEnvoi(true)
    try {
      await apiCreerOffre({
        titre: form.titre,
        domaine: form.domaine,
        duree: form.duree,
        date_limite: form.dateLimite,
        nombre_places: form.places,
        description: form.description,
      }, token)
      setForm({ titre: '', domaine: '', duree: '', dateLimite: '', places: '', description: '' })
      setErreur('')
      setSucces('Offre publiée avec succès. Elle est maintenant visible par les étudiants.')
      setAfficherFormulaire(false)
      await charger()
      setTimeout(() => setSucces(''), 4000)
    } catch (error) {
      setErreur(error.message)
    } finally {
      setEnvoi(false)
    }
  }

  const handleFermer = async (id) => {
    try {
      await apiFermerOffre(id, token)
      await charger()
    } catch (error) {
      console.error(error)
    }
  }

  const handleSupprimer = async (id) => {
    try {
      await apiSupprimerOffre(id, token)
      await charger()
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <LayoutEntreprise>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Mes offres de stage</h1>
          <p className="text-gray-500 mt-1">
            {offres.filter((o) => o.statut === 'active').length} offres actives publiées.
          </p>
        </div>
        <button
          onClick={() => setAfficherFormulaire(!afficherFormulaire)}
          className="bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold px-5 py-3 rounded-lg transition duration-200"
        >
          + Publier une offre
        </button>
      </div>

      {succes && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
          {succes}
        </div>
      )}

      {afficherFormulaire && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Nouvelle offre de stage</h2>
          <form onSubmit={handlePublier} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Titre du poste</label>
              <input
                type="text"
                value={form.titre}
                onChange={(e) => setForm({ ...form, titre: e.target.value })}
                placeholder="Ex: Développeur Web"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Domaine</label>
              <select
                value={form.domaine}
                onChange={(e) => setForm({ ...form, domaine: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Choisir un domaine</option>
                <option value="Informatique">Informatique</option>
                <option value="Marketing">Marketing</option>
                <option value="Finance">Finance</option>
                <option value="Télécommunications">Télécommunications</option>
                <option value="Ressources Humaines">Ressources Humaines</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Durée</label>
              <select
                value={form.duree}
                onChange={(e) => setForm({ ...form, duree: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">Choisir une durée</option>
                <option value="1 mois">1 mois</option>
                <option value="2 mois">2 mois</option>
                <option value="3 mois">3 mois</option>
                <option value="4 mois">4 mois</option>
                <option value="6 mois">6 mois</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Date limite</label>
              <input
                type="date"
                value={form.dateLimite}
                onChange={(e) => setForm({ ...form, dateLimite: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Nombre de places</label>
              <input
                type="number"
                min="1"
                value={form.places}
                onChange={(e) => setForm({ ...form, places: e.target.value })}
                placeholder="Ex: 2"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Décrivez le poste et les missions..."
                rows={3}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            {erreur && (
              <div className="md:col-span-2 text-xs text-red-500 bg-red-50 px-3 py-2 rounded-lg">
                {erreur}
              </div>
            )}
            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                disabled={envoi}
                className="bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold px-5 py-2 rounded-lg transition disabled:opacity-60"
              >
                {envoi ? 'Publication en cours...' : "Publier l'offre"}
              </button>
              <button
                type="button"
                onClick={() => setAfficherFormulaire(false)}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium px-5 py-2 rounded-lg transition"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}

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
          {offres.map((offre) => {
            const config = statutConfig[offre.statut]
            return (
              <div key={offre.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h2 className="text-base font-semibold text-gray-800">{offre.titre}</h2>
                    <p className="text-sm text-gray-500 mt-1">{offre.description}</p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ml-4 flex-shrink-0 ${config.classe}`}>
                    {config.label}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-gray-500 mb-4">
                  <span className="bg-gray-100 px-3 py-1 rounded-full">{offre.domaine}</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full">Durée : {offre.duree}</span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full">Places : {offre.nombre_places}</span>
                  <span className="bg-red-50 text-red-500 px-3 py-1 rounded-full">
                    Limite : {new Date(offre.date_limite).toLocaleDateString('fr-FR')}
                  </span>
                  <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
                    {offre.nombre_candidatures || 0} candidature(s)
                  </span>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => navigate('/entreprise/candidatures')}
                    className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-4 py-2 rounded-lg font-medium transition"
                  >
                    Voir les candidatures →
                  </button>
                  {offre.statut === 'active' && (
                    <>
                      <button
                        onClick={() => handleFermer(offre.id)}
                        className="text-xs bg-yellow-100 text-yellow-700 hover:bg-yellow-200 px-4 py-2 rounded-lg font-medium transition"
                      >
                        Fermer l'offre
                      </button>
                      <button
                        onClick={() => handleSupprimer(offre.id)}
                        className="text-xs bg-red-100 text-red-600 hover:bg-red-200 px-4 py-2 rounded-lg font-medium transition"
                      >
                        Supprimer
                      </button>
                    </>
                  )}
                </div>
              </div>
            )
          })}
          {offres.length === 0 && (
            <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
              Aucune offre publiée pour le moment.
            </div>
          )}
        </div>
      )}

    </LayoutEntreprise>
  )
}