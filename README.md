# Biblio+

Site de la bibliothèque municipale — Vue 3, Vite, Vue Router, Pinia.

**URL du site déployé :** _à compléter (https://xxxx.netlify.app)_

## Démarrer

```bash
npm install        # installe les dépendances
npm run dev        # serveur de développement (http://localhost:5173)
npm run build      # build de production dans dist/
npm run preview    # aperçu du build (http://localhost:4173)
npm run test:unit -- --run   # tests unitaires Vitest
npx playwright install       # (une seule fois) télécharge les navigateurs
npx playwright test --project=chromium   # tests responsive
```

## Fonctionnalités

- Accueil avec carrousel et recherche
- Catalogue : recherche temporisée, filtre, tri, pagination
- Détail d'un livre et réservation (modale)
- Favoris persistants (Pinia + localStorage)
- Formulaire de contact validé et accessible
- Responsive mobile-first, menu burger, page 404

## Déploiement Netlify

Build command : `npm run build` — Publish directory : `dist`.
Le fichier `public/_redirects` renvoie toutes les URL vers `index.html` (nécessaire à Vue Router).

## Scores Lighthouse

| Catégorie | Avant | Après |
|---|---|---|
| Performance | | |
| Accessibilité | | |
| Bonnes pratiques | | |
| SEO | | |

## Difficultés rencontrées

_à compléter_
