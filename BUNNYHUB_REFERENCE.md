# BunnyHub - Documentation de Référence

## Vision du Projet

BunnyHub est une application mobile React Native (Expo) 100% offline-first, magnifiquement conçue pour les éleveurs de lapins — des amateurs aux petites exploitations. L'application aide les utilisateurs à suivre les pedigrees de lapins, les cycles de reproduction, les dossiers de santé et les portées — le tout sans connexion internet.

**Concept clé** : "MyFitnessPal rencontre Stardew Valley, mais pour les lapins."

**Objectif** : Les utilisateurs ouvrent l'application quotidiennement, non par obligation, mais par anticipation.

---

## Principes Fondamentaux

### 1. Offline-First
- **100% des données restent locales** sur l'appareil
- Aucune dépendance à une connexion internet pour le fonctionnement de base
- Synchronisation future avec Supabase (fonctionnalité à venir)

### 2. Gamification Addictive
L'application transforme les tâches de routine en expérience de jeu récompensante :
- **XP (Points d'Expérience)** : Les utilisateurs gagnent de l'XP pour chaque action
- **Niveaux** : Système de progression par niveaux
- **Badges** : Déblocage de badges (ex: "Maître Éleveur", "Éleveur de Légende")
- **Streaks quotidiens** : Maintien de séries quotidiennes
- **Défis hebdomadaires** : Défis hebdomadaires à compléter
- **Visualisations de progression** : Anneaux XP, compteurs de croissance de colonie, confettis sur les réalisations

### 3. Engagement Personnel
- Les lapins ont des **noms**, **photos**, **arbres généalogiques** et **historiques de santé**
- Interface profondément personnalisée et émotionnelle
- Notifications push locales pour maintenir l'engagement

### 4. Design et UX
- **Adaptation à toutes les tailles d'écran** (téléphones de toutes tailles)
- Interface magnifiquement conçue et moderne
- Expérience utilisateur fluide et intuitive

---

## Fonctionnalités Principales

### 1. Gestion des Lapins
- **Profils de lapins individuels**
  - Nom, photo, date de naissance
  - Sexe (mâle/femelle)
  - Race
  - Couleur/marques
  - Statut (actif, retraité, décédé)
  
- **Pedigrees et arbres généalogiques**
  - Suivi des lignées
  - Visualisation des relations familiales
  - Historique généalogique complet

### 2. Cycles de Reproduction
- **Suivi des cycles de reproduction**
  - Accouplements enregistrés
  - Dates de mise bas prévues
  - Notifications pour les mises bas imminentes (ex: "Doe Luna doit mettre bas dans 24h!")
  - Historique des reproductions

### 3. Portées (Litters)
- **Gestion des portées**
  - Enregistrement des naissances
  - Suivi des lapereaux
  - Statistiques de portée
  - Suivi de la croissance

### 4. Dossiers de Santé
- **Historique médical complet**
  - Vaccinations
  - Traitements médicaux
  - Visites vétérinaires
  - Problèmes de santé
  - Poids et mesures

### 5. Système de Gamification

#### XP et Niveaux
- Gagner de l'XP pour :
  - Enregistrer des lapins
  - Compléter des profils
  - Enregistrer des accouplements
  - Enregistrer des portées
  - Mettre à jour les dossiers de santé
  - Compléter des défis quotidiens/hebdomadaires

#### Badges
Exemples de badges à débloquer :
- "Premier Lapin" : Ajouter votre premier lapin
- "Maître Éleveur" : Élever 10 portées
- "Généalogiste" : Compléter 5 pedigrees
- "Vétérinaire Amateur" : Enregistrer 20 entrées de santé
- "Streak Master" : Maintenir un streak de 30 jours
- "Éleveur de Légende" : Atteindre le niveau 50

#### Streaks Quotidiens
- Maintien d'une série quotidienne d'utilisation
- Notifications : "Votre streak expire dans 1 heure!"
- Récompenses bonus pour les streaks longs

#### Défis Hebdomadaires
- Défis variés chaque semaine
- Exemples :
  - "Enregistrez 5 nouvelles entrées de santé"
  - "Ajoutez 3 nouveaux lapins"
  - "Complétez 2 pedigrees"

### 6. Notifications Push Locales
- **Notifications de reproduction** :
  - "Doe Luna doit mettre bas dans 24h!"
  - "Rappel : Accouplement prévu aujourd'hui"
  
- **Notifications de gamification** :
  - "Votre streak expire dans 1 heure!"
  - "Nouveau badge débloqué : Maître Éleveur!"
  - "Défi hebdomadaire disponible!"
  
- **Notifications de santé** :
  - "Rappel : Vaccination due pour Fluffy"
  - "Pesée mensuelle recommandée"

### 7. Visualisations de Progression
- **Anneaux XP** : Affichage visuel de la progression XP
- **Compteurs de croissance de colonie** : Visualisation de la taille de la colonie
- **Confettis** : Animations de célébration pour les réalisations
- **Graphiques de progression** : Tendances au fil du temps

---

## Architecture Technique

### Stack Technologique
- **Framework** : React Native avec Expo
- **Navigation** : Expo Router (file-based routing)
- **Langage** : TypeScript
- **Stockage Local** : À déterminer (SQLite, AsyncStorage, ou autre)
- **Notifications** : Expo Notifications (local push notifications)
- **État Global** : À déterminer (Context API, Zustand, Redux, etc.)
- **Animations** : React Native Reanimated (déjà installé)

### Structure du Projet
```
rabbit_app/
├── app/                    # Routes Expo Router
│   ├── (tabs)/            # Navigation par onglets
│   └── _layout.tsx        # Layout principal
├── components/            # Composants réutilisables
│   └── ui/               # Composants UI de base
├── constants/            # Constantes et thème
├── hooks/               # Hooks personnalisés
├── assets/              # Images, icônes, etc.
└── [à créer]
    ├── services/        # Services (stockage, notifications, etc.)
    ├── types/          # Types TypeScript
    ├── utils/          # Utilitaires
    └── screens/        # Écrans (si nécessaire)
```

### Principes d'Architecture
- **Séparation des préoccupations** : Logique métier séparée de l'UI
- **Composants réutilisables** : DRY (Don't Repeat Yourself)
- **Type Safety** : TypeScript strict
- **Maintenabilité** : Code propre et bien documenté
- **Extensibilité** : Architecture prête pour l'expansion future (multi-espèces, sync Supabase)

---

## Spécifications Techniques

### Stockage de Données
- **100% local** : Toutes les données stockées sur l'appareil
- **Structure de données** :
  - Lapins (Rabbits)
  - Accouplements (Breedings)
  - Portées (Litters)
  - Dossiers de santé (Health Records)
  - Pedigrees (Pedigrees)
  - Progression utilisateur (XP, niveaux, badges, streaks)
  - Défis (Challenges)

### Performance
- **Optimisation** : Chargement rapide, animations fluides
- **Gestion mémoire** : Optimisation pour les grandes quantités de données
- **Images** : Compression et cache des photos de lapins

### Responsive Design
- **Adaptation** : Support de toutes les tailles d'écran de téléphone
- **Orientation** : Portrait (actuellement configuré)
- **Safe Areas** : Respect des zones sûres (notch, barres système)

---

## État Actuel du Projet

### Installé et Configuré
- ✅ Expo ~54.0.24
- ✅ React Native 0.81.5
- ✅ Expo Router ~6.0.15
- ✅ TypeScript
- ✅ React Native Reanimated
- ✅ Structure de base avec navigation par onglets

### À Implémenter
- [ ] Système de stockage local (SQLite/AsyncStorage)
- [ ] Modèles de données (types TypeScript)
- [ ] Services de gestion des données
- [ ] Système de gamification (XP, niveaux, badges)
- [ ] Notifications push locales
- [ ] Écrans de l'application (déjà conçus par l'utilisateur)
- [ ] Composants UI personnalisés
- [ ] Animations et confettis
- [ ] Gestion des images/photos

---

## Expansion Future

### Synchronisation Supabase
- Synchronisation bidirectionnelle avec Supabase
- Backup cloud automatique
- Multi-appareils (même compte sur plusieurs appareils)
- Résolution de conflits

### Multi-Espèces
- Architecture extensible pour supporter d'autres animaux
- Configuration par espèce
- Templates de données par espèce

---

## Notes de Développement

### Bonnes Pratiques
- **Code propre** : Nommage clair, fonctions courtes, commentaires utiles
- **Tests** : Tests unitaires pour la logique métier (à implémenter)
- **Accessibilité** : Support des lecteurs d'écran, contrastes appropriés
- **Internationalisation** : Préparation pour le support multi-langues (actuellement en français)

### Design System
- **Cohérence** : Utilisation cohérente des couleurs, typographie, espacements
- **Thème** : Support du mode sombre/clair (déjà configuré)
- **Composants UI** : Bibliothèque de composants réutilisables

---

## Références et Inspiration

- **MyFitnessPal** : Habit-forming, suivi quotidien, streaks
- **Stardew Valley** : Gamification, progression, engagement émotionnel
- **Concept** : Transformer les tâches de routine en expérience de jeu

---

## Prochaines Étapes

L'utilisateur a déjà conçu les écrans et est prêt à commencer l'implémentation. Cette documentation servira de référence pour maintenir le contexte à travers toutes les interactions de développement.

---

*Dernière mise à jour : Date de création*
*Version : 1.0.0*

