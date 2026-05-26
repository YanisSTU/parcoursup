# Parcoursup Explorer

Application web de consultation et d'analyse des données ouvertes Parcoursup, développée dans le cadre d'un projet académique. L'objectif : rendre les données du Ministère de l'Education nationale réellement exploitables par n'importe quel lycéen cherchant à s'orienter.

---

## Ce que fait le projet

Les données Parcoursup existent en open data, mais elles sont peu accessibles. Ce projet construit une interface complète par-dessus l'API officielle pour les rendre lisibles, comparables et cartographiables en temps réel.

**Recherche de formations** — Filtrage par filière, région et niveau de sélectivité. Pagination et résultats instantanés via l'API open data du Ministère.

**Fiche détaillée** — Pour chaque formation : taux d'accès, capacité d'accueil, profil des admis (mentions, spécialités), établissement, et visualisation graphique des statistiques.

**Comparateur** — Sélection de plusieurs formations et mise en parallèle de leurs indicateurs clés pour faciliter la prise de décision.

**Estimation de chances** — Outil de simulation basé sur le profil de l'utilisateur (mention, spécialités) croisé avec les données réelles des admis.

**Carte interactive** — Localisation géographique de toutes les formations trouvées sur une carte Leaflet, avec popup de synthèse et accès direct à la fiche.

---

## Stack technique

| Couche | Technologie |
|---|---|
| Framework UI | Riot.js v10 |
| Bundler | Vite 6 |
| Carte | Leaflet 1.9 |
| Graphiques | Charts.css |
| Données | API Open Data Education Nationale |
| Routing | @riotjs/route |

Architecture entièrement côté client, aucun backend propriétaire. Toutes les données proviennent de l'API publique `data.education.gouv.fr`.

---

## Lancer le projet en local

### Prérequis

Node.js doit être installé sur la machine. La version recommandée est Node 18 ou supérieure.

Téléchargement : [https://nodejs.org](https://nodejs.org)

Pour vérifier que Node est bien installé :

```bash
node -v
npm -v
```

### Installation

Cloner le dépôt puis installer les dépendances :

```bash
git clone https://github.com/<votre-username>/parcoursup.git
cd parcoursup
npm install
```

### Démarrage

```bash
npm run dev
```

L'application est accessible sur [http://localhost:5173](http://localhost:5173).

---

## Structure du projet

```
src/
  components/
    app.riot          # Composant racine et routing
    recherche.riot    # Page de recherche avec filtres et carte
    fiche.riot        # Fiche détaillée d'une formation
    comparateur.riot  # Comparateur multi-formations
    estimation.riot   # Outil d'estimation de chances
    carte.riot        # Carte Leaflet interactive
    ligne-resultat.riot
    graphique-bar.riot
  api/
    parcoursup.js     # Appels à l'API open data
  store/
    store.js          # Gestion de l'état global (sélections)
  styles/
    main.css          # Design system global
```

---

## Contexte académique

Ce projet a été réalisé dans un cadre pédagogique. Il vise à illustrer la construction d'une application web moderne sans backend, en exploitant des APIs publiques existantes. L'accent a été mis sur l'expérience utilisateur, la lisibilité du code et la pertinence des données présentées.

Les données affichées sont celles publiées officiellement par le Ministère de l'Education nationale et sont mises à jour à chaque campagne Parcoursup.
