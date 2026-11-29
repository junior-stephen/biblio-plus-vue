<script setup>
// Import des outils de réactivité (donnée et surveillance)
import { ref, watch } from 'vue'
// Import de l'accès à la route courante
import { useRoute } from 'vue-router'
// Import du store des favoris (pour le compteur)
import { useFavoritesStore } from '@/stores/favorites'
// Import du menu déroulant « Services »
import NavDropdown from '@/components/NavDropdown.vue'

// État du menu burger : ouvert (true) ou fermé (false)
const menuOpen = ref(false)
// Accès au store des favoris
const favorites = useFavoritesStore()
// Accès à la route courante
const route = useRoute()
// Referme le menu burger à chaque changement de page
watch(() => route.path, () => (menuOpen.value = false))
</script>

<template>
  <!-- Balise sémantique d'en-tête -->
  <header class="app-header">
    <!-- Conteneur centré : logo, burger et navigation -->
    <div class="container app-header__inner">
      <!-- Logo : nom du site, le plus est marqué d'un carré safran -->
      <RouterLink to="/" class="app-header__logo">Biblio<span class="app-header__plus">+</span></RouterLink>
      <!-- Bouton burger (visible uniquement sur petit écran), relié au menu par aria-controls -->
      <button class="nav__toggle" type="button" aria-controls="main-nav" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">{{ menuOpen ? 'Fermer' : 'Menu' }}</button>
      <!-- Navigation principale : la classe is-open l'affiche sur mobile -->
      <nav id="main-nav" class="nav" :class="{ 'is-open': menuOpen }" aria-label="Navigation principale">
        <!-- Liste des liens de navigation -->
        <ul class="app-header__nav">
          <!-- Lien vers l'accueil -->
          <li><RouterLink to="/">Accueil</RouterLink></li>
          <!-- Lien vers le catalogue -->
          <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
          <!-- Lien vers les favoris, avec le compteur -->
          <li>
            <RouterLink to="/favoris">
              Favoris
              <!-- Pastille indiquant le nombre de favoris -->
              <span class="badge" aria-label="nombre de favoris">{{ favorites.count }}</span>
            </RouterLink>
          </li>
          <!-- Lien vers la page de contact -->
          <li><RouterLink to="/contact">Contact</RouterLink></li>
          <!-- Menu déroulant « Services » -->
          <NavDropdown />
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
/* Barre d'en-tête : fond blanc, filet fin en bas */
.app-header { background: var(--color-surface); border-bottom: 1px solid var(--color-border); } /* Aspect papier */
/* Contenu de l'en-tête : mobile d'abord, les éléments passent à la ligne si besoin */
.app-header__inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; padding-block: var(--space-3); } /* Flex avec espacement */
/* Logo en police à empattement */
.app-header__logo { display: inline-flex; align-items: center; font-family: var(--font-display); font-size: var(--fs-lg); font-weight: 700; color: var(--color-ink); text-decoration: none; } /* Nom du site */
/* Le plus du logo dans un carré safran */
.app-header__plus { display: inline-grid; place-items: center; width: 1.4rem; height: 1.4rem; margin-left: var(--space-1); color: var(--color-accent-contrast); background: var(--color-accent); border-radius: 0.3rem; } /* Carré safran */
/* Bouton burger */
.nav__toggle { padding: 0 var(--space-4); color: var(--color-ink); background: transparent; border: 1.5px solid var(--color-border-strong); border-radius: var(--radius-control); } /* Zone tactile de 44 px */
/* Navigation masquée par défaut sur mobile */
.nav { display: none; width: 100%; } /* Cachée et pleine largeur */
/* Navigation affichée quand le burger est ouvert */
.nav.is-open { display: block; } /* Rendue visible */
/* Liste des liens : en colonne sur mobile */
.app-header__nav { display: flex; flex-direction: column; gap: var(--space-1); margin: 0; padding: var(--space-3) 0 0; list-style: none; } /* Pas de puces */
/* Liens de navigation */
.app-header__nav :deep(a), .app-header__nav :deep(button) { display: flex; align-items: center; gap: var(--space-2); min-height: 44px; font-weight: 600; color: var(--color-ink); text-decoration: none; } /* Texte encre sans soulignement */
/* Lien de la page courante : soulignement safran */
.app-header__nav a.router-link-exact-active { text-decoration: underline; text-decoration-color: var(--color-accent); text-decoration-thickness: 4px; text-underline-offset: 0.4em; } /* Marque la page courante */
/* Pastille du compteur de favoris */
.badge { display: inline-block; min-width: 1.5rem; padding: 0 var(--space-2); font-size: var(--fs-sm); text-align: center; color: var(--color-on-dark); background: var(--color-ink); border-radius: var(--radius-pill); } /* Pastille encre */
/* Écran large (≈ 1024 px et plus) */
@media (min-width: 64em) { /* Point de rupture ordinateur */
  .nav { display: block; width: auto; } /* Menu toujours visible */
  .nav__toggle { display: none; } /* Le burger disparaît */
  .app-header__nav { flex-direction: row; align-items: center; gap: var(--space-6); padding: 0; } /* Liste en ligne */
} /* Fin de la media query */
</style>
