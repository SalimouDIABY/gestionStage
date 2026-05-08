import { useState, useEffect } from 'react'
import LayoutUniversite from '../../layouts/LayoutUniversite'
import { apiGetEntreprises, apiCreerEntreprise } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

export default function GestionEntreprises() {
  const { token } = useAuth()
  const [entreprises, setEntreprises] = useState([])
  const [chargement, setChargement] = useState(true)
  const [recherche, setRecherche] = useState('')
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [entrepriseSelectionnee, setEntrepriseSelectionnee] = useState(null)
  const [form, setForm] = useState({ nom: '', email: '', secteur: '', adresse: '', telephone: '' })
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState('')
  const [envoi, setEnvoi] = useState(false)

  useEffect(() => {
    charger()
  }, [token])

  const charger = async () => {
    try {
      const data = await apiGetEntreprises(token)
      setEntreprises(data)
    } catch (error) {
      console.error(error)
    } finally {
      setChargement(false)
    }
  }

  const entreprisesFiltrees = entreprises.filter((e) =>
    e.nom.toLowerCase().includes(recherche.toLowerCase()) ||
    e.secteur.toLowerCase().includes(recherche.toLowerCase())
  )

  const handleAjouter = async (e) => {
    e.preventDefault()
    if (!form.nom || !form.email || !form.secteur) {
      setErreur('Veuillez remplir tous les champs obligatoires.')
      return
    }
    setEnvoi(true)
    try {
      await apiCreerEntreprise(form, token)
      setForm({ nom: '', email: '', secteur: '', adresse: '', telephone: '' })
      setErreur('')
      setSucces('Entreprise ajoutée avec succès. Ses identifiants ont été créés. Mot de passe par défaut : 1234')
      setAfficherFormulaire(false)
      await charger()
      setTimeout(() => setSucces(''), 4000)
    } catch (error) {
      setErreur(error.message)
    } finally {
      setEnvoi(false)
    }
  }

  return (
    <LayoutUniversite>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Entreprises partenaires</h1>
          <p className="text-gray-500 mt-1">{entreprises.length} entreprises partenaires sur la plateforme.</p>
        </div>
        <button
          onClick={() => { setAfficherFormulaire(!afficherFormulaire); setEntrepriseSelectionnee(null) }}
          className="bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-5 py-3 rounded-lg transition duration-200"
        >
          + Ajouter une entreprise
        </button>
      </div>

      {succes && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
          {succes}
        </div>
      )}

      {afficherFormulaire && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Nouvelle entreprise partenaire</h2>
          <form onSubmit={handleAjouter} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Nom de l'entreprise *</label>
              <input
                type="text"
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
                placeholder="Ex: SiliconGuinea"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="contact@entreprise.com"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Secteur d'activité *</label>
              <select
                value={form.secteur}
                onChange={(e) => setForm({ ...form, secteur: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Choisir un secteur</option>
                <option value="Informatique">Informatique</option>
                <option value="Technologie">Technologie</option>
                <option value="Télécommunications">Télécommunications</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
                <option value="Santé">Santé</option>
                <option value="Éducation">Éducation</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Téléphone</label>
              <input
                type="text"
                value={form.telephone}
                onChange={(e) => setForm({ ...form, telephone: e.target.value })}
                placeholder="+224 6XX XX XX XX"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Adresse</label>
              <input
                type="text"
                value={form.adresse}
                onChange={(e) => setForm({ ...form, adresse: e.target.value })}
                placeholder="Ex: Conakry, Guinée"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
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
                className="bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-5 py-2 rounded-lg transition disabled:opacity-60"
              >
                {envoi ? 'Création en cours...' : 'Créer le compte'}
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

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
        <input
          type="text"
          placeholder="Rechercher par nom ou secteur..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {chargement ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {[1,2,3].map((i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-3" />
              <div className="h-3 bg-gray-200 rounded w-1/2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {entreprisesFiltrees.map((entreprise) => (
            <div
              key={entreprise.id}
              className="bg-white rounded-xl shadow-sm p-6 cursor-pointer hover:shadow-md transition duration-200"
              onClick={() => setEntrepriseSelectionnee(
                entrepriseSelectionnee?.id === entreprise.id ? null : entreprise
              )}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h2 className="text-base font-semibold text-gray-800">{entreprise.nom}</h2>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full mt-1 inline-block">
                    {entreprise.secteur}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-700">{entreprise.stagiaires_en_cours}</p>
                  <p className="text-xs text-gray-400">stagiaires</p>
                </div>
              </div>
              <div className="space-y-1 text-xs text-gray-500">
                <p>Email : {entreprise.email}</p>
                {entreprise.telephone && <p>Tél : {entreprise.telephone}</p>}
                {entreprise.adresse && <p>Adresse : {entreprise.adresse}</p>}
              </div>
            </div>
          ))}
          {entreprisesFiltrees.length === 0 && (
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
              Aucune entreprise trouvée.
            </div>
          )}
        </div>
      )}

    </LayoutUniversite>
  )
}