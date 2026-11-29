<script setup>
// Import de l'en-tête (logo, navigation, favoris)
import AppHeader from '@/components/AppHeader.vue'
// Import du pied de page (horaires, liens)
import AppFooter from '@/components/AppFooter.vue'
</script>

<template>
  <!-- Lien d'évitement : permet aux utilisateurs du clavier de sauter la navigation -->
  <a class="skip-link" href="#contenu">Aller au contenu</a>
  <!-- En-tête affiché sur toutes les pages -->
  <AppHeader />
  <!-- Zone principale : le routeur y affiche la page courante (tabindex pour recevoir le focus du lien d'évitement) -->
  <main id="contenu" tabindex="-1"><RouterView /></main>
  <!-- Pied de page affiché sur toutes les pages -->
  <AppFooter />
</template>
