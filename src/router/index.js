// Import des fonctions de création du routeur et de l'historique HTML5
import { createRouter, createWebHistory } from 'vue-router'
// Import direct de la page d'accueil (chargée dès le départ)
import HomeView from '@/views/HomeView.vue'

// Création du routeur
const router = createRouter({
  // Utilise l'historique du navigateur (URL propres, sans #)
  history: createWebHistory(import.meta.env.BASE_URL),
  // Liste des routes du site
  routes: [
    // Route de l'accueil
    { path: '/', name: 'home', component: HomeView, meta: { title: '' } },
    // Route du catalogue, chargée à la demande (lazy loading)
    { path: '/catalogue', name: 'catalogue', meta: { title: 'Catalogue' },
      component: () => import('@/views/CatalogueView.vue') }, // Import dynamique
    // Route du détail d'un livre : ":id" est un paramètre transmis en prop
    { path: '/livres/:id', name: 'book', props: true, meta: { title: 'Fiche du livre' },
      component: () => import('@/views/BookView.vue') }, // Import dynamique
    // Route de la page Favoris, chargée à la demande
    { path: '/favoris', name: 'favorites', meta: { title: 'Mes favoris' },
      component: () => import('@/views/FavoritesView.vue') }, // Import dynamique
    // Route de la page Contact, chargée à la demande
    { path: '/contact', name: 'contact', meta: { title: 'Contact' },
      component: () => import('@/views/ContactView.vue') }, // Import dynamique
    // Route « attrape-tout » : toute URL inconnue affiche la page 404
    { path: '/:pathMatch(.*)*', name: 'not-found', meta: { title: 'Page introuvable' },
      component: () => import('@/views/NotFoundView.vue') }, // Import dynamique
  ],
  // Remonte en haut de la page à chaque changement de route
  scrollBehavior: () => ({ top: 0 }),
})

// Après chaque navigation, met à jour le titre de l'onglet
router.afterEach((to) => {
  // Titre de la page, suivi du nom du site
  document.title = (to.meta.title ? to.meta.title + ' · ' : '') + 'Biblio+'
})

// Export du routeur configuré
export default router
