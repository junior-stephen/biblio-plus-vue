<script setup>
// Import de la fonction qui crée une donnée réactive
import { ref } from 'vue'
// État du sous-menu : ouvert (true) ou fermé (false)
const open = ref(false)
</script>

<template>
  <!-- Élément de liste : le survol ouvre/ferme, Échap ferme -->
  <li class="nav__item" @mouseenter="open = true" @mouseleave="open = false" @keydown.esc="open = false">
    <!-- Bouton déclencheur, annoncé aux lecteurs d'écran comme menu déroulant -->
    <button type="button" aria-haspopup="true" :aria-expanded="open" @click="open = !open">Services</button>
    <!-- Transition de fondu à l'apparition / disparition du sous-menu -->
    <Transition name="fade">
      <!-- Sous-menu affiché seulement si open vaut true -->
      <ul v-if="open" class="nav__submenu">
        <!-- Lien vers le catalogue pour réserver -->
        <li><RouterLink to="/catalogue">Réserver un livre</RouterLink></li>
        <!-- Lien vers les favoris -->
        <li><RouterLink to="/favoris">Retrouver mes favoris</RouterLink></li>
        <!-- Lien vers le contact -->
        <li><RouterLink to="/contact">Poser une question</RouterLink></li>
      </ul>
    </Transition>
  </li>
</template>

<style scoped>
/* L'élément sert de repère de position pour le sous-menu */
.nav__item { position: relative; } /* Repère pour position: absolute */
/* Bouton « Services » : même apparence que les liens */
.nav__item > button { padding: 0; font: inherit; font-weight: 600; color: var(--color-ink); background: none; border: none; } /* Bouton discret */
/* Sous-menu : dans le flux sur mobile */
.nav__submenu { margin: 0; padding: 0 0 0 var(--space-4); list-style: none; } /* Légèrement décalé */
/* Liens du sous-menu */
.nav__submenu a { display: flex; align-items: center; min-height: 44px; color: var(--color-ink); text-decoration: none; } /* Lien lisible */
.nav__submenu a:hover { text-decoration: underline; } /* Soulignement au survol */
/* Écran large : le sous-menu flotte sous le bouton */
@media (min-width: 64em) { /* Point de rupture ordinateur */
  .nav__submenu { position: absolute; top: 100%; left: 0; z-index: 10; min-width: 14rem; margin-top: var(--space-2); padding: var(--space-2) var(--space-4); background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-control); box-shadow: var(--shadow-pop); } /* Panneau flottant */
} /* Fin de la media query */
</style>
