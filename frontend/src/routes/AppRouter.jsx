import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// Pages publiques
import Accueil from '../pages/public/Accueil'
import Connexion from '../pages/public/Connexion'

// Pages étudiant
import TableauDeBordEtudiant from '../pages/etudiant/TableauDeBordEtudiant'
import ListeOffres from '../pages/etudiant/ListeOffres'
import DetailOffre from '../pages/etudiant/DetailOffre'
import MesCandidatures from '../pages/etudiant/MesCandidatures'
import MonStageEnCours from '../pages/etudiant/MonStageEnCours'
import MesNotifications from '../pages/etudiant/MesNotifications'

// Pages université
import TableauDeBordUniversite from '../pages/universite/TableauDeBordUniversite'
import GestionEtudiants from '../pages/universite/GestionEtudiants'
import ProfilEtudiant from '../pages/universite/ProfilEtudiant'
import GestionEntreprises from '../pages/universite/GestionEntreprises'
import PublicationOffres from '../pages/universite/PublicationOffres'
import SuiviStages from '../pages/universite/SuiviStages'
import ValidationRapports from '../pages/universite/ValidationRapports'
import GestionConventions from '../pages/universite/GestionConventions'
import Statistiques from '../pages/universite/Statistiques'

// Pages entreprise
import TableauDeBordEntreprise from '../pages/entreprise/TableauDeBordEntreprise'
import MesOffres from '../pages/entreprise/MesOffres'
import CandidaturesRecues from '../pages/entreprise/CandidaturesRecues'
import DemandeStagiaires from '../pages/entreprise/DemandeStagiaires'
import MesStagiaires from '../pages/entreprise/MesStagiaires'
import EvaluationStagiaire from '../pages/entreprise/EvaluationStagiaire'

// Composant de protection des routes
function RouteProtegee({ children, role }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/connexion" />
  if (user.role !== role) return <Navigate to="/connexion" />
  return children
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Routes publiques */}
        <Route path="/" element={<Accueil />} />
        <Route path="/connexion" element={<Connexion />} />

        {/* Routes étudiant */}
        <Route path="/etudiant/tableau-de-bord" element={
          <RouteProtegee role="etudiant"><TableauDeBordEtudiant /></RouteProtegee>
        } />
        <Route path="/etudiant/offres" element={
          <RouteProtegee role="etudiant"><ListeOffres /></RouteProtegee>
        } />
        <Route path="/etudiant/offres/:id" element={
          <RouteProtegee role="etudiant"><DetailOffre /></RouteProtegee>
        } />
        <Route path="/etudiant/candidatures" element={
          <RouteProtegee role="etudiant"><MesCandidatures /></RouteProtegee>
        } />
        <Route path="/etudiant/mon-stage" element={
          <RouteProtegee role="etudiant"><MonStageEnCours /></RouteProtegee>
        } />
        <Route path="/etudiant/notifications" element={
          <RouteProtegee role="etudiant"><MesNotifications /></RouteProtegee>
        } />

        {/* Routes université */}
        <Route path="/universite/tableau-de-bord" element={
          <RouteProtegee role="universite"><TableauDeBordUniversite /></RouteProtegee>
        } />
        <Route path="/universite/etudiants" element={
          <RouteProtegee role="universite"><GestionEtudiants /></RouteProtegee>
        } />
        <Route path="/universite/etudiants/:id" element={
          <RouteProtegee role="universite"><ProfilEtudiant /></RouteProtegee>
        } />
        <Route path="/universite/entreprises" element={
          <RouteProtegee role="universite"><GestionEntreprises /></RouteProtegee>
        } />
        <Route path="/universite/offres" element={
          <RouteProtegee role="universite"><PublicationOffres /></RouteProtegee>
        } />
        <Route path="/universite/suivi-stages" element={
          <RouteProtegee role="universite"><SuiviStages /></RouteProtegee>
        } />
        <Route path="/universite/rapports" element={
          <RouteProtegee role="universite"><ValidationRapports /></RouteProtegee>
        } />
        <Route path="/universite/conventions" element={
          <RouteProtegee role="universite"><GestionConventions /></RouteProtegee>
        } />
        <Route path="/universite/statistiques" element={
          <RouteProtegee role="universite"><Statistiques /></RouteProtegee>
        } />

        {/* Routes entreprise */}
        <Route path="/entreprise/tableau-de-bord" element={
          <RouteProtegee role="entreprise"><TableauDeBordEntreprise /></RouteProtegee>
        } />
        <Route path="/entreprise/mes-offres" element={
          <RouteProtegee role="entreprise"><MesOffres /></RouteProtegee>
        } />
        <Route path="/entreprise/candidatures" element={
          <RouteProtegee role="entreprise"><CandidaturesRecues /></RouteProtegee>
        } />
        <Route path="/entreprise/demande-stagiaires" element={
          <RouteProtegee role="entreprise"><DemandeStagiaires /></RouteProtegee>
        } />
        <Route path="/entreprise/mes-stagiaires" element={
          <RouteProtegee role="entreprise"><MesStagiaires /></RouteProtegee>
        } />
        <Route path="/entreprise/evaluation/:id" element={
          <RouteProtegee role="entreprise"><EvaluationStagiaire /></RouteProtegee>
        } />

        {/* Route par défaut */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  )
}