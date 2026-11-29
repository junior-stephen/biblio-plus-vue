<script setup>
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'
// Crée un v-model personnalisé : la valeur est partagée avec le parent
const model = defineModel({ type: String, default: '' })
// Événement émis quand l'utilisateur lance la recherche
const emit = defineEmits(['search'])
</script>

<template>
  <!-- Formulaire de recherche (rôle "search") ; l'envoi prévient le parent -->
  <form class="search" role="search" @submit.prevent="emit('search', model)">
    <!-- Libellé masqué visuellement mais lu par les lecteurs d'écran -->
    <label for="q" class="sr-only">Rechercher un livre</label>
    <!-- Champ de recherche lié au v-model -->
    <input id="q" v-model="model" class="search__input" type="search" placeholder="Titre ou auteur" autocomplete="off" />
    <!-- Bouton de lancement -->
    <BaseButton type="submit">Rechercher</BaseButton>
  </form>
</template>

<style scoped>
/* Champ et bouton : empilés sur mobile */
.search { display: grid; gap: var(--space-2); } /* Une colonne */
/* Champ de recherche plus grand que les champs ordinaires */
.search__input { min-height: 56px; font-size: var(--fs-lg); } /* Hauteur et taille généreuses */
/* Champ et bouton côte à côte dès la tablette */
@media (min-width: 40em) { /* Point de rupture tablette */
  .search { grid-template-columns: 1fr auto; } /* Le champ prend la place restante */
  .search :deep(.btn) { min-height: 56px; } /* Bouton aussi haut que le champ */
} /* Fin de la media query */
</style>
