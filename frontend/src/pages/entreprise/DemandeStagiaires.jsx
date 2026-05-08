import { useState } from 'react'
import LayoutEntreprise from '../../layouts/LayoutEntreprise'

const demandesData = [
  { id: 1, domaine: 'Informatique', niveau: 'Licence 3', periode: 'Juin - Août 2026', nombre: 2, competences: 'React, Node.js, MySQL', description: 'Nous recherchons des développeurs web fullstack.', statut: 'repondue', dateEnvoi: '20 Avril 2026' },
  { id: 2, domaine: 'Marketing', niveau: 'Licence 2', periode: 'Juillet - Août 2026', nombre: 1, competences: 'Réseaux sociaux, Canva, Rédaction', description: 'Stagiaire en marketing digital pour gérer nos réseaux sociaux.', statut: 'attente', dateEnvoi: '28 Avril 2026' },
]

const statutConfig = {
  attente: { label: 'En attente de réponse', classe: 'bg-yellow-100 text-yellow-700' },
  repondue: { label: 'Répondue', classe: 'bg-green-100 text-green-700' },
}

export default function DemandeStagiaires() {
  const [demandes, setDemandes] = useState(demandesData)
  const [afficherFormulaire, setAfficherFormulaire] = useState(false)
  const [succes, setSucces] = useState('')
  const [erreur, setErreur] = useState('')
  const [form, setForm] = useState({
    domaine: '',
    niveau: '',
    periode: '',
    nombre: '',
    competences: '',
    description: '',
  })

  const handleEnvoyer = (e) => {
    e.preventDefault()
    if (!form.domaine || !form.niveau || !form.periode || !form.nombre || !form.description) {
      setErreur('Veuillez remplir tous les champs obligatoires.')
      return
    }
    const today = new Date().toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'long', year: 'numeric'
    })
    const nouvelleDemande = {
      id: demandes.length + 1,
      ...form,
      statut: 'attente',
      dateEnvoi: today,
    }
    setDemandes([...demandes, nouvelleDemande])
    setForm({ domaine: '', niveau: '', periode: '', nombre: '', competences: '', description: '' })
    setErreur('')
    setSucces("Demande envoyée à l'université avec succès. Vous recevrez une réponse prochainement.")
    setAfficherFormulaire(false)
    setTimeout(() => setSucces(''), 4000)
  }

  return (
    <LayoutEntreprise>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Demande de stagiaires</h1>
          <p className="text-gray-500 mt-1">
            Envoyez une demande officielle à l'université pour obtenir des stagiaires.
          </p>
        </div>
        <button
          onClick={() => setAfficherFormulaire(!afficherFormulaire)}
          className="bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold px-5 py-3 rounded-lg transition duration-200"
        >
          + Nouvelle demande
        </button>
      </div>

      {succes && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
          {succes}
        </div>
      )}

      {/* Formulaire */}
      {afficherFormulaire && (
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <h2 className="text-base font-semibold text-gray-800 mb-4">
            Nouvelle demande de stagiaires
          </h2>
          <form onSubmit={handleEnvoyer} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Domaine recherché <span className="text-red-500">*</span>
              </label>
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
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Niveau d'études <span className="text-red-500">*</span>
              </label>
              <select
                value={form.niveau}
                onChange={(e) => setForm({ ...form, niveau: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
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
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Période souhaitée <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.periode}
                onChange={(e) => setForm({ ...form, periode: e.target.value })}
                placeholder="Ex: Juin - Août 2026"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Nombre de stagiaires <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="1"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                placeholder="Ex: 2"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Compétences attendues
              </label>
              <input
                type="text"
                value={form.competences}
                onChange={(e) => setForm({ ...form, competences: e.target.value })}
                placeholder="Ex: React, MySQL, Communication..."
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">
                Description du poste <span className="text-red-500">*</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Décrivez les missions et responsabilités du stagiaire..."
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
                className="bg-orange-700 hover:bg-orange-800 text-white text-sm font-semibold px-5 py-2 rounded-lg transition"
              >
                Envoyer la demande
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

      {/* Liste des demandes */}
      <div className="space-y-4">
        {demandes.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-10 text-center text-gray-400">
            Aucune demande envoyée pour le moment.
          </div>
        ) : (
          demandes.map((demande) => {
            const config = statutConfig[demande.statut]
            return (
              <div key={demande.id} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h2 className="text-base font-semibold text-gray-800">
                      {demande.nombre} stagiaire(s) en {demande.domaine}
                    </h2>
                    <p className="text-xs text-gray-400 mt-1">
                      Envoyée le {demande.dateEnvoi}
                    </p>
                  </div>
                  <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                    {config.label}
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Niveau</p>
                    <p className="text-sm font-medium text-gray-700">{demande.niveau}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Période</p>
                    <p className="text-sm font-medium text-gray-700">{demande.periode}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Nombre</p>
                    <p className="text-sm font-medium text-gray-700">{demande.nombre} personne(s)</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-xs text-gray-400 mb-1">Domaine</p>
                    <p className="text-sm font-medium text-gray-700">{demande.domaine}</p>
                  </div>
                </div>

                {demande.competences && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {demande.competences.split(',').map((comp, i) => (
                      <span key={i} className="bg-orange-50 text-orange-700 text-xs px-3 py-1 rounded-full">
                        {comp.trim()}
                      </span>
                    ))}
                  </div>
                )}

                <p className="text-sm text-gray-500">{demande.description}</p>
              </div>
            )
          })
        )}
      </div>

    </LayoutEntreprise>
  )
}