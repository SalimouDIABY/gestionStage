const BASE_URL = 'http://localhost:5000/api'

const appel = async (endpoint, methode = 'GET', body = null, token = null) => {
  const headers = { 'Content-Type': 'application/json' }
  if (token) headers['Authorization'] = `Bearer ${token}`

  const options = { method: methode, headers }
  if (body) options.body = JSON.stringify(body)

  const response = await fetch(`${BASE_URL}${endpoint}`, options)
  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || 'Erreur serveur.')
  }

  return data
}

// ============================================
// AUTH
// ============================================
export const apiLogin = (email, mot_de_passe) =>
  appel('/auth/login', 'POST', { email, mot_de_passe })

export const apiMonProfil = (token) =>
  appel('/auth/profil', 'GET', null, token)

// ============================================
// OFFRES
// ============================================
export const apiGetOffres = () =>
  appel('/offres')

export const apiGetOffreById = (id) =>
  appel(`/offres/${id}`)

export const apiCreerOffre = (data, token) =>
  appel('/offres', 'POST', data, token)

export const apiFermerOffre = (id, token) =>
  appel(`/offres/${id}/fermer`, 'PUT', null, token)

export const apiSupprimerOffre = (id, token) =>
  appel(`/offres/${id}`, 'DELETE', null, token)

export const apiGetOffresEntreprise = (token) =>
  appel('/offres/entreprise/mes-offres', 'GET', null, token)

// ============================================
// CANDIDATURES
// ============================================
export const apiPostulerOffre = (offre_id, cv, lettre, token) => {
  const formData = new FormData()
  formData.append('offre_id', offre_id)
  if (cv) formData.append('cv', cv)
  if (lettre) formData.append('lettre', lettre)

  const headers = { 'Authorization': `Bearer ${token}` }
  
  return fetch(`${BASE_URL}/candidatures`, {
    method: 'POST',
    headers,
    body: formData
  })
    .then(response => {
      return response.json().then(data => {
        if (!response.ok) throw new Error(data.message || 'Erreur serveur.')
        return data
      })
    })
}

export const apiMesCandidatures = (token) =>
  appel('/candidatures/mes-candidatures', 'GET', null, token)

export const apiCandidaturesRecues = (token) =>
  appel('/candidatures/recues', 'GET', null, token)

export const apiTraiterCandidature = (id, statut, commentaire, token) =>
  appel(`/candidatures/${id}/traiter`, 'PUT', { statut, commentaire }, token)

// ============================================
// STAGES
// ============================================
export const apiGetMonStage = (token) =>
  appel('/stages/mon-stage', 'GET', null, token)

export const apiGetTousLesStages = (token) =>
  appel('/stages', 'GET', null, token)

export const apiGetMesStagiaires = (token) =>
  appel('/stages/mes-stagiaires', 'GET', null, token)

// ============================================
// RAPPORTS
// ============================================
export const apiDeposerRapport = (stage_id, titre, rapport, token) => {
  const formData = new FormData()
  formData.append('stage_id', stage_id)
  formData.append('titre', titre)
  if (rapport) formData.append('rapport', rapport)

  const headers = { 'Authorization': `Bearer ${token}` }

  return fetch(`${BASE_URL}/rapports`, {
    method: 'POST',
    headers,
    body: formData
  })
    .then(response => {
      return response.json().then(data => {
        if (!response.ok) throw new Error(data.message || 'Erreur serveur.')
        return data
      })
    })
}

export const apiGetRapportsStage = (stage_id, token) =>
  appel(`/rapports/stage/${stage_id}`, 'GET', null, token)

export const apiGetTousLesRapports = (token) =>
  appel('/rapports', 'GET', null, token)

export const apiTraiterRapport = (id, statut, commentaire, token) =>
  appel(`/rapports/${id}/traiter`, 'PUT', { statut, commentaire_universite: commentaire }, token)

// ============================================
// DEMANDES
// ============================================
export const apiCreerDemande = (data, token) =>
  appel('/demandes', 'POST', data, token)

export const apiGetMesDemandes = (token) =>
  appel('/demandes/mes-demandes', 'GET', null, token)

export const apiGetDemandesRecues = (token) =>
  appel('/demandes/recues', 'GET', null, token)

export const apiTraiterDemande = (id, statut, commentaire, token) =>
  appel(`/demandes/${id}/traiter`, 'PUT', { statut, commentaire }, token)

// ============================================
// EVALUATIONS
// ============================================
export const apiSoumettreEvaluation = (data, token) =>
  appel('/evaluations', 'POST', data, token)

export const apiGetEvaluation = (stage_id, token) =>
  appel(`/evaluations/stage/${stage_id}`, 'GET', null, token)

// ============================================
// NOTIFICATIONS
// ============================================
export const apiGetNotifications = (token) =>
  appel('/notifications', 'GET', null, token)

export const apiMarquerLu = (id, token) =>
  appel(`/notifications/${id}/lire`, 'PUT', null, token)

export const apiMarquerToutLu = (token) =>
  appel('/notifications/tout-lire', 'PUT', null, token)

// ============================================
// STATISTIQUES
// ============================================
export const apiGetStatistiques = (token) =>
  appel('/statistiques', 'GET', null, token)

export const apiGetStatistiquesPubliques = () =>
  appel('/statistiques/publiques', 'GET', null, null)

// ============================================
// OFFRES PUBLIQUES
// ============================================
export const apiGetOffresRecentes = () =>
  appel('/offres/recentes', 'GET', null, null)

// ============================================
// ETUDIANTS
// ============================================
export const apiGetEtudiants = (token) =>
  appel('/etudiants', 'GET', null, token)

export const apiGetEtudiantById = (id, token) =>
  appel(`/etudiants/${id}`, 'GET', null, token)

export const apiCreerEtudiant = (data, token) =>
  appel('/etudiants', 'POST', data, token)

// ============================================
// ENTREPRISES
// ============================================
export const apiGetEntreprises = (token) =>
  appel('/entreprises', 'GET', null, token)

export const apiCreerEntreprise = (data, token) =>
  appel('/entreprises', 'POST', data, token)

// ============================================
// CONVENTIONS
// ============================================
export const apiGetConventions = (token) =>
  appel('/conventions', 'GET', null, token)

export const apiGenererConvention = (stage_id, token) =>
  appel('/conventions', 'POST', { stage_id }, token)

export const apiMettreAJourConvention = (id, statut, token) =>
  appel(`/conventions/${id}`, 'PUT', { statut }, token)