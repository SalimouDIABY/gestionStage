# Documentation du Projet — Plateforme de Gestion des Stages Académiques

**Université Nongo Conakry — Mémoire de Fin de Cycle**
**Option : MIAGE**
**Réalisé par : Diakité Kadiatou & Barry Oumou Koultime**

---

## 1. Présentation du projet

### 1.1 Thème

Conception et réalisation d'une plateforme web de gestion des stages académiques.

### 1.2 Problématique

La gestion traditionnelle des stages académiques souffre de plusieurs insuffisances :

- Difficulté de suivi des étudiants durant la période de stage
- Manque de coordination entre l'université et les structures d'accueil
- Absence de traçabilité des activités réalisées par les stagiaires
- Lenteur dans la validation des conventions et rapports de stage
- Manque de statistiques fiables sur les stages effectués

### 1.3 Objectif général

Concevoir et réaliser une plateforme informatisée de suivi des stages académiques afin d'améliorer l'encadrement, le contrôle et l'évaluation des stages universitaires.

---

## 2. Stack technique

| Composant | Technologie |
|-----------|-------------|
| Front-end | React 18 + Vite |
| Style | Tailwind CSS 3.4 |
| Routing | React Router DOM |
| Back-end (à venir) | Node.js |
| Base de données (à venir) | MySQL |

---

## 3. Les acteurs du système

La plateforme repose sur trois acteurs principaux :

| Acteur | Rôle |
|--------|------|
| **Etudiant** | Cherche un stage, postule, effectue le stage et soumet ses rapports |
| **Université** | Supervise, encadre les étudiants et gère les entreprises partenaires |
| **Entreprise** | Publie des offres, sélectionne les candidats et évalue les stagiaires |

---

## 4. Fonctionnalités par acteur

### 4.1 Etudiant

| Code | Fonctionnalité |
|------|----------------|
| F1 | Consulter les offres de stage |
| F2 | Postuler à une offre (CV + lettre de motivation) |
| F3 | Suivre le statut de sa candidature (En attente / Acceptée / Refusée) |
| F4 | Déposer un rapport de stage |
| F5 | Consulter et télécharger sa convention de stage |
| F6 | Recevoir des notifications en temps réel |

### 4.2 Université

| Code | Fonctionnalité |
|------|----------------|
| F7 | Créer les comptes des entreprises partenaires |
| F8 | Publier des offres de stage pour les étudiants |
| F9 | Recommander un étudiant à une entreprise |
| F10 | Suivre le parcours de stage de chaque étudiant |
| F11 | Consulter et valider les rapports de stage |
| F12 | Gérer les conventions de stage |
| F13 | Consulter les statistiques globales |

### 4.3 Entreprise

| Code | Fonctionnalité |
|------|----------------|
| F14 | Publier ses propres offres de stage |
| F15 | Demander des stagiaires à l'université |
| F16 | Traiter les candidatures reçues (Accepter / Attente / Refuser) |
| F17 | Consulter les rapports des stagiaires |
| F18 | Evaluer le stagiaire en fin de stage |

---

## 5. Architecture de la plateforme

### 5.1 Structure des dossiers

```
frontend/
├── src/
│   ├── pages/
│   │   ├── public/
│   │   │   ├── Accueil.jsx
│   │   │   └── Connexion.jsx
│   │   ├── etudiant/
│   │   │   ├── TableauDeBordEtudiant.jsx
│   │   │   ├── ListeOffres.jsx
│   │   │   ├── DetailOffre.jsx
│   │   │   ├── MesCandidatures.jsx
│   │   │   ├── MonStageEnCours.jsx
│   │   │   └── MesNotifications.jsx
│   │   ├── universite/
│   │   │   ├── TableauDeBordUniversite.jsx
│   │   │   ├── GestionEtudiants.jsx
│   │   │   ├── ProfilEtudiant.jsx
│   │   │   ├── GestionEntreprises.jsx
│   │   │   ├── PublicationOffres.jsx
│   │   │   ├── SuiviStages.jsx
│   │   │   ├── ValidationRapports.jsx
│   │   │   ├── GestionConventions.jsx
│   │   │   └── Statistiques.jsx
│   │   └── entreprise/
│   │       ├── TableauDeBordEntreprise.jsx
│   │       ├── MesOffres.jsx
│   │       ├── CandidaturesRecues.jsx
│   │       ├── DemandeStagiaires.jsx
│   │       ├── MesStagiaires.jsx
│   │       └── EvaluationStagiaire.jsx
│   ├── layouts/
│   │   ├── LayoutPublic.jsx
│   │   ├── LayoutEtudiant.jsx
│   │   ├── LayoutUniversite.jsx
│   │   └── LayoutEntreprise.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── routes/
│   │   └── AppRouter.jsx
│   ├── components/
│   │   ├── common/
│   │   ├── etudiant/
│   │   ├── universite/
│   │   └── entreprise/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

### 5.2 Navigation générale

```
Page d'accueil (publique)
        |
   Page de connexion
        |
   _____|______________________
  |            |               |
Espace      Espace          Espace
Etudiant   Université      Entreprise
```

---

## 6. Les 23 pages de la plateforme

### Zone publique

| # | Page | Fichier | Description |
|---|------|---------|-------------|
| 1 | Page d'accueil | `Accueil.jsx` | Présentation de la plateforme, statistiques, aperçu des offres |
| 2 | Page de connexion | `Connexion.jsx` | Authentification et redirection selon le rôle |

### Espace Etudiant (couleur : bleu)

| # | Page | Fichier | Fonctionnalités |
|---|------|---------|-----------------|
| 3 | Tableau de bord | `TableauDeBordEtudiant.jsx` | Statistiques personnelles, notifications, raccourcis |
| 4 | Liste des offres | `ListeOffres.jsx` | Consultation et filtrage des offres disponibles |
| 5 | Détail d'une offre | `DetailOffre.jsx` | Lecture complète de l'offre et formulaire de candidature |
| 6 | Mes candidatures | `MesCandidatures.jsx` | Suivi du statut de toutes les candidatures |
| 7 | Mon stage en cours | `MonStageEnCours.jsx` | Gestion du stage actif, dépôt de rapports, convention |
| 8 | Mes notifications | `MesNotifications.jsx` | Centre de notifications avec filtres |

### Espace Université (couleur : vert)

| # | Page | Fichier | Fonctionnalités |
|---|------|---------|-----------------|
| 9 | Tableau de bord | `TableauDeBordUniversite.jsx` | Vue globale, statistiques, activités récentes |
| 10 | Gestion des étudiants | `GestionEtudiants.jsx` | Liste, ajout, recherche et filtrage des étudiants |
| 11 | Profil d'un étudiant | `ProfilEtudiant.jsx` | Dossier complet, recommandation vers une entreprise |
| 12 | Gestion des entreprises | `GestionEntreprises.jsx` | Liste et création des entreprises partenaires |
| 13 | Publication d'offres | `PublicationOffres.jsx` | Création, gestion et fermeture des offres |
| 14 | Suivi des stages | `SuiviStages.jsx` | Tableau de suivi de tous les stages en cours |
| 15 | Validation des rapports | `ValidationRapports.jsx` | Examen et validation des rapports étudiants |
| 16 | Gestion des conventions | `GestionConventions.jsx` | Génération et suivi des conventions de stage |
| 17 | Statistiques | `Statistiques.jsx` | Graphiques et tableaux de bord analytiques |

### Espace Entreprise (couleur : orange)

| # | Page | Fichier | Fonctionnalités |
|---|------|---------|-----------------|
| 18 | Tableau de bord | `TableauDeBordEntreprise.jsx` | Vue générale, activités récentes, raccourcis |
| 19 | Mes offres | `MesOffres.jsx` | Publication et gestion des offres de stage |
| 20 | Candidatures reçues | `CandidaturesRecues.jsx` | Traitement des candidatures par offre |
| 21 | Demande de stagiaires | `DemandeStagiaires.jsx` | Envoi de demandes officielles à l'université |
| 22 | Mes stagiaires | `MesStagiaires.jsx` | Suivi des stagiaires en cours et de leurs rapports |
| 23 | Evaluation d'un stagiaire | `EvaluationStagiaire.jsx` | Fiche d'évaluation finale avec grille de notation |

---

## 7. Fichiers clés

### 7.1 AuthContext.jsx

Gère l'authentification de toute la plateforme. Il fournit :
- `user` : les informations de l'utilisateur connecté (nom, email, rôle)
- `login(userData)` : connecte un utilisateur
- `logout()` : déconnecte l'utilisateur

### 7.2 AppRouter.jsx

Définit toutes les routes de la plateforme et les protège selon le rôle. Le composant `RouteProtegee` vérifie que l'utilisateur est connecté et que son rôle correspond avant d'afficher la page.

### 7.3 Layouts

Chaque espace a son propre layout avec un menu latéral de couleur différente :
- `LayoutEtudiant.jsx` — menu bleu foncé (`bg-blue-900`)
- `LayoutUniversite.jsx` — menu vert foncé (`bg-green-900`)
- `LayoutEntreprise.jsx` — menu orange foncé (`bg-orange-900`)

---

## 8. Comptes de test

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Etudiant | etudiant@test.com | 1234 |
| Université | universite@test.com | 1234 |
| Entreprise | entreprise@test.com | 1234 |

---

## 9. Routes de la plateforme

### Routes publiques
| Route | Page |
|-------|------|
| `/` | Page d'accueil |
| `/connexion` | Page de connexion |

### Routes étudiant
| Route | Page |
|-------|------|
| `/etudiant/tableau-de-bord` | Tableau de bord |
| `/etudiant/offres` | Liste des offres |
| `/etudiant/offres/:id` | Détail d'une offre |
| `/etudiant/candidatures` | Mes candidatures |
| `/etudiant/mon-stage` | Mon stage en cours |
| `/etudiant/notifications` | Mes notifications |

### Routes université
| Route | Page |
|-------|------|
| `/universite/tableau-de-bord` | Tableau de bord |
| `/universite/etudiants` | Gestion des étudiants |
| `/universite/etudiants/:id` | Profil d'un étudiant |
| `/universite/entreprises` | Gestion des entreprises |
| `/universite/offres` | Publication d'offres |
| `/universite/suivi-stages` | Suivi des stages |
| `/universite/rapports` | Validation des rapports |
| `/universite/conventions` | Gestion des conventions |
| `/universite/statistiques` | Statistiques |

### Routes entreprise
| Route | Page |
|-------|------|
| `/entreprise/tableau-de-bord` | Tableau de bord |
| `/entreprise/mes-offres` | Mes offres |
| `/entreprise/candidatures` | Candidatures reçues |
| `/entreprise/demande-stagiaires` | Demande de stagiaires |
| `/entreprise/mes-stagiaires` | Mes stagiaires |
| `/entreprise/evaluation/:id` | Evaluation d'un stagiaire |

---

## 10. Prochaines étapes

| Etape | Description |
|-------|-------------|
| Base de données | Conception et création du schéma MySQL |
| API Back-end | Développement des endpoints avec Node.js |
| Authentification | Mise en place de JWT pour sécuriser les routes |
| Connexion | Remplacement des données statiques par les données réelles |
| Tests | Tests de toutes les fonctionnalités end-to-end |

---

*Documentation générée le 1 Mai 2026*
*Projet : Plateforme de gestion des stages académiques — Université Nongo Conakry*
