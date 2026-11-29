<template>
  <!-- Conteneur centré de la page -->
  <div class="container section not-found">
    <!-- Titre unique de la page 404 -->
    <h1>Page introuvable</h1>
    <!-- Message d'explication -->
    <p class="lead">La page que vous cherchez n'existe pas ou a été déplacée.</p>
    <!-- Actions de secours : retour à l'accueil ou au catalogue -->
    <div class="not-found__actions">
      <!-- Bouton principal vers l'accueil -->
      <BaseButton to="/">Retour à l'accueil</BaseButton>
      <!-- Bouton discret vers le catalogue -->
      <BaseButton to="/catalogue" variant="ghost">Parcourir le catalogue</BaseButton>
    </div>
  </div>
</template>

<script setup>
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'
</script>

<style scoped>
/* Page 404 : texte centré, hauteur confortable */
.not-found { text-align: center; } /* Contenu centré */
/* Le paragraphe d'introduction est centré malgré sa largeur limitée */
.not-found .lead { margin-inline: auto; } /* Marges automatiques */
/* Boutons côte à côte, à la ligne si l'écran est étroit */
.not-found__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: var(--space-4); margin-top: var(--space-6); } /* Alignement */
</style>
