<script setup>
// Import de la carte d'un livre
import BookCard from './BookCard.vue'
// Déclaration des propriétés reçues du parent
defineProps({
  books: { type: Array, required: true }, // Livres à afficher (obligatoire)
  favorites: { type: Array, default: () => [] }, // Identifiants des livres favoris
})
// Déclaration de l'événement transmis au parent
defineEmits(['toggle-favorite'])
</script>

<template>
  <!-- Liste sémantique des cartes -->
  <ul class="book-list">
    <!-- Une ligne par livre ; la clé permet à Vue de suivre chaque élément -->
    <li v-for="book in books" :key="book.id">
      <!-- Carte du livre : l'état favori est calculé, l'événement est relayé au parent -->
      <BookCard :book="book" :favorite="favorites.includes(book.id)" @toggle-favorite="$emit('toggle-favorite', $event)" />
    </li>
  </ul>
</template>

<style scoped>
/* Grille mobile-first : 2 colonnes de couvertures par défaut */
.book-list { display: grid; gap: var(--space-8) var(--space-4); grid-template-columns: repeat(2, 1fr); margin: 0; padding: 0; list-style: none; } /* Pas de puces */
/* Tablette portrait (≈ 768 px) : 3 colonnes */
@media (min-width: 48em) { /* Premier point de rupture */
  .book-list { gap: var(--space-8) var(--space-6); grid-template-columns: repeat(3, 1fr); } /* Trois colonnes égales */
} /* Fin de la media query */
/* Ordinateur (≈ 1024 px) : 4 colonnes */
@media (min-width: 64em) { /* Second point de rupture */
  .book-list { grid-template-columns: repeat(4, 1fr); } /* Quatre colonnes égales */
} /* Fin de la media query */
</style>
