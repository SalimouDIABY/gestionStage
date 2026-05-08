import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LayoutUniversite from '../../layouts/LayoutUniversite'
import { apiGetEtudiants, apiCreerEtudiant } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutConfig = {
  en_cours: { label: 'En stage', classe: 'bg-green-100 text-green-700' },
  termine: { label: 'Stage terminé', classe: 'bg-blue-100 text-blue-700' },
  pas_encore: { label: 'Pas encore', classe: 'bg-gray-100 text-gray-600' },
  abandonne: { label: 'Abandonné', classe: 'bg-red-100 text-red-600' },
}

export default function GestionEtudiants() {
  const { token } = useAuth()
  const navigate = useNavigate()
  const [etudiants, setEtudiants] = useState([])
  const [chargement, setChargement] = useState(true)
  const [recherche, setRecherche] = useState('')
  const [filiereSelectionnee, setFiliereSelectionnee] = useState('Tous')
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [form, setForm] = useState({ nom: '', email: '', matricule: '', filiere: '', niveau: '', telephone: '' })
  const [erreur, setErreur] = useState('')
  const [succes, setSucces] = useState('')
  const [envoi, setEnvoi] = useState(false)

  const filieres = ['Tous', 'MIAGE', 'Informatique', 'Finance', 'Marketing']

  useEffect(() => {
    charger()
  }, [token])

  const charger = async () => {
    try {
      const data = await apiGetEtudiants(token)
      setEtudiants(data)
    } catch (error) {
      console.error(error)
    } finally {
      setChargement(false)
    }
  }

  const etudiantsFiltres = etudiants.filter((e) => {
    const matchRecherche =
      e.nom.toLowerCase().includes(recherche.toLowerCase()) ||
      e.matricule.includes(recherche)
    const matchFiliere =
      filiereSelectionnee === 'Tous' || e.filiere === filiereSelectionnee
    return matchRecherche && matchFiliere
  })

  const handleAjouter = async (e) => {
    e.preventDefault()
    if (!form.nom || !form.email || !form.matricule || !form.filiere || !form.niveau) {
      setErreur('Veuillez remplir tous les champs obligatoires.')
      return
    }
    setEnvoi(true)
    try {
      await apiCreerEtudiant(form, token)
      setForm({ nom: '', email: '', matricule: '', filiere: '', niveau: '', telephone: '' })
      setErreur('')
      setSucces('Etudiant ajouté avec succès. Mot de passe par défaut : 1234')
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
          <h1 className="text-2xl font-bold text-gray-800">Gestion des étudiants</h1>
          <p className="text-gray-500 mt-1">{etudiants.length} étudiants inscrits sur la plateforme.</p>
        </div>
        <button
          onClick={() => setAfficherFormulaire(!afficherFormulaire)}
          className="bg-green-700 hover:bg-green-800 text-white text-sm font-semibold px-5 py-3 rounded-lg transition duration-200"
        >
          + Ajouter un étudiant
        </button>
      </div>

      {succes && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
          {succes}
        </div>
      )}

      {afficherFormulaire && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">Nouvel étudiant</h2>
          <form onSubmit={handleAjouter} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Nom complet *</label>
              <input
                type="text"
                value={form.nom}
                onChange={(e) => setForm({ ...form, nom: e.target.value })}
                placeholder="Ex: Kadiatou Diakité"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Email *</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="etudiant@unc.edu.gn"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Matricule *</label>
              <input
                type="text"
                value={form.matricule}
                onChange={(e) => setForm({ ...form, matricule: e.target.value })}
                placeholder="Ex: 2200310"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Filière *</label>
              <select
                value={form.filiere}
                onChange={(e) => setForm({ ...form, filiere: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Choisir une filière</option>
                <option value="MIAGE">MIAGE</option>
                <option value="Informatique">Informatique</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Niveau *</label>
              <select
                value={form.niveau}
                onChange={(e) => setForm({ ...form, niveau: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Choisir un niveau</option>
                <option value="Licence 1">Licence 1</option>
                <option value="Licence 2">Licence 2</option>
                <option value="Licence 3">Licence 3</option>
                <option value="Master 1">Master 1</option>
                <option value="Master 2">Master 2</option>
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
                {envoi ? 'Enregistrement...' : 'Enregistrer'}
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

      <div className="bg-white rounded-xl shadow-sm p-4 mb-6 flex flex-col md:flex-row gap-4">
        <input
          type="text"
          placeholder="Rechercher par nom ou matricule..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <div className="flex gap-2 flex-wrap">
          {filieres.map((f) => (
            <button
              key={f}
              onClick={() => setFiliereSelectionnee(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 ${
                filiereSelectionnee === f
                  ? 'bg-green-700 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {chargement ? (
        <div className="bg-white rounded-xl shadow-sm p-6 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-full mb-3" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
              <tr>
                <th className="text-left px-6 py-4">Nom</th>
                <th className="text-left px-6 py-4">Matricule</th>
                <th className="text-left px-6 py-4">Filière</th>
                <th className="text-left px-6 py-4">Niveau</th>
                <th className="text-left px-6 py-4">Statut</th>
                <th className="text-left px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {etudiantsFiltres.map((etudiant) => {
                const config = statutConfig[etudiant.statut_stage] || statutConfig.pas_encore
                return (
                  <tr key={etudiant.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-800">{etudiant.nom}</td>
                    <td className="px-6 py-4 text-gray-500">{etudiant.matricule}</td>
                    <td className="px-6 py-4 text-gray-500">{etudiant.filiere}</td>
                    <td className="px-6 py-4 text-gray-500">{etudiant.niveau}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                        {config.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => navigate(`/universite/etudiants/${etudiant.id}`)}
                        className="text-xs text-green-700 hover:underline font-medium"
                      >
                        Voir le profil →
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {etudiantsFiltres.length === 0 && (
            <div className="text-center text-gray-400 py-10">Aucun étudiant trouvé.</div>
          )}
        </div>
      )}

    </LayoutUniversite>
  )
}