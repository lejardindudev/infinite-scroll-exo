# Infinite Scroll -- Random Users (RandomUser.me API)

## 🎯 Objectif du projet

Ce projet est un exercice destiné à mes étudiants :

-   La logique d'**infinite scroll** en JavaScript Vanilla\
-   Le chargement progressif de données depuis une API (`randomuser.me`)
-   La gestion du **scroll**, du **loader**, et de la **pagination**
-   L'optimisation du DOM pour éviter les appels multiples
-   Le contrôle d'état via `isLoading`
-   La détection fine de la hauteur du document pour déclencher les
    requêtes

Il s'agit d'un exercice pédagogique orienté front-end moderne.

------------------------------------------------------------------------

## 📡 API utilisée

Le projet utilise l'API publique :

    https://randomuser.me/api/

Les paramètres inclus : 
- `page` : pagination 
- `results=10` : 10 utilisateurs par requête 
- `nat=fr` : utilisateurs français 
- `seed=abc`: résultat constant entre chaque chargement

------------------------------------------------------------------------

## 🧩 Fonctionnement global

### 1. Pagination contrôlée

Un compteur `currentPage` est incrémenté à chaque requête.\
Chaque appel récupère 10 nouveaux utilisateurs.

### 2. Détection du scroll

Lorsque l'utilisateur arrive à **100px de la fin de page**, une nouvelle
requête est envoyée.

### 3. Gestion du loader

Un élément `.loaderArea` est ajouté dans le DOM pendant le chargement: 
- affiché en début de requête 
- masqué avec une animation CSS 
- supprimé automatiquement après l'animation (`animationend`)

### 4. Variable anti-spam : `isLoading`

Évite les requêtes multiples si l'utilisateur scrolle trop vite.

### 5. Affichage dynamique

Chaque utilisateur est affiché dans une card contenant : 
- Nom 
- Âge 
- Ville 
- Téléphone 
- Email cliquable

------------------------------------------------------------------------

## 📂 Structure du code

### Fonctions principales :

-   `getUsers()` → récupère les données depuis l'API\
-   `showUsers()` → construit et injecte le HTML\
-   `getAndShowUsers()` → gère loader + appel API + affichage\
-   `handleScroll()` → surveille la hauteur de page et déclenche le
    chargement

------------------------------------------------------------------------

## 🚀 Lancer le projet

Aucun serveur backend n'est requis.

### Option 1 -- ouvrir simplement le fichier `.html`

Le script fonctionne en local car l'API autorise les CORS.

### Option 2 -- lancer un serveur static

Exemple avec VSCode :

    Live Server

ou via Node.js :

    npx http-server .

------------------------------------------------------------------------

## ✔️ Points techniques maîtrisés dans cet exercice

-   Gestion manuelle du **scrollY**
-   Calcul de la hauteur du document :
    -   `document.body.scrollHeight`
    -   `document.documentElement.scrollHeight`
-   Création et suppression dynamique d'éléments DOM
-   Async/await + gestion des erreurs
-   Déclenchement d'animation CSS
-   Anti-spam d'événements
-   Pagination non fournie par l'API (simulée via `page=`)

------------------------------------------------------------------------

## 📈 Améliorations possibles

-   Debounce/throttle du scroll (performance)
-   IntersectionObserver à la place du calcul manuel
-   Gestion d'erreur plus visuelle (bannière UI)
-   Affichage détaillé (photo, adresse complète)
-   Filtres par sexe, âge, région
-   Système de favoris avec LocalStorage

------------------------------------------------------------------------

## 🙌 Auteur

Exercice d'autoformation pour la maîtrise du JavaScript moderne et
manipulation avancée du DOM.
