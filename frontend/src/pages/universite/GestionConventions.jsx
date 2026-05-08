import { useState, useEffect } from 'react'
import LayoutUniversite from '../../layouts/LayoutUniversite'
import { apiGetConventions, apiMettreAJourConvention } from '../../api/api'
import { useAuth } from '../../context/AuthContext'

const statutConfig = {
  signee: { label: 'Signée', classe: 'bg-green-100 text-green-700' },
  generee: { label: 'Générée', classe: 'bg-blue-100 text-blue-700' },
  annulee: { label: 'Annulée', classe: 'bg-red-100 text-red-600' },
}

export default function GestionConventions() {
  const { token } = useAuth()
  const [conventions, setConventions] = useState([])
  const [chargement, setChargement] = useState(true)
  const [filtreStatut, setFiltreStatut] = useState('tous')
  const [succes, setSucces] = useState('')

  useEffect(() => {
    charger()
  }, [token])

  const charger = async () => {
    try {
      const data = await apiGetConventions(token)
      setConventions(data)
    } catch (error) {
      console.error(error)
    } finally {
      setChargement(false)
    }
  }

  const conventionsFiltrees = conventions.filter((c) => {
    if (filtreStatut === 'tous') return true
    return c.statut === filtreStatut
  })

  const signees = conventions.filter((c) => c.statut === 'signee').length
  const generees = conventions.filter((c) => c.statut === 'generee').length

  const handleMarquerSignee = async (id) => {
    try {
      await apiMettreAJourConvention(id, 'signee', token)
      setSucces('Convention marquée comme signée.')
      await charger()
      setTimeout(() => setSucces(''), 3000)
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <LayoutUniversite>

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestion des conventions</h1>
          <p className="text-gray-500 mt-1">Suivez toutes les conventions de stage.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-green-600">{signees}</p>
          <p className="text-sm text-gray-500 mt-1">Conventions signées</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-blue-600">{generees}</p>
          <p className="text-sm text-gray-500 mt-1">Générées en attente</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-6 text-center">
          <p className="text-3xl font-bold text-gray-700">{conventions.length}</p>
          <p className="text-sm text-gray-500 mt-1">Total conventions</p>
        </div>
      </div>

      {succes && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-lg mb-4">
          {succes}
        </div>
      )}

      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { val: 'tous', label: 'Toutes' },
          { val: 'signee', label: 'Signées' },
          { val: 'generee', label: 'Générées' },
          { val: 'annulee', label: 'Annulées' },
        ].map((f) => (
          <button
            key={f.val}
            onClick={() => setFiltreStatut(f.val)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition duration-200 ${
              filtreStatut === f.val
                ? 'bg-green-700 text-white'
                : 'bg-white text-gray-600 hover:bg-gray-100 shadow-sm'
            }`}
          >
            {f.label}
          </button>
        ))}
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
                <th className="text-left px-6 py-4">Etudiant</th>
                <th className="text-left px-6 py-4">Entreprise</th>
                <th className="text-left px-6 py-4">Générée le</th>
                <th className="text-left px-6 py-4">Statut</th>
                <th className="text-left px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {conventionsFiltrees.map((convention) => {
                const config = statutConfig[convention.statut]
                return (
                  <tr key={convention.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 font-medium text-gray-800">{convention.nom_etudiant}</td>
                    <td className="px-6 py-4 text-gray-500">{convention.nom_entreprise}</td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(convention.date_generation).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full ${config.classe}`}>
                        {config.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {convention.statut === 'generee' && (
                          <button
                            onClick={() => handleMarquerSignee(convention.id)}
                            className="text-xs bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1 rounded-lg font-medium transition"
                          >
                            Marquer signée
                          </button>
                        )}
                        <button className="text-xs bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 rounded-lg font-medium transition">
                          Télécharger
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
          {conventionsFiltrees.length === 0 && (
            <div className="text-center text-gray-400 py-10">Aucune convention trouvée.</div>
          )}
        </div>
      )}

    </LayoutUniversite>
  )
}