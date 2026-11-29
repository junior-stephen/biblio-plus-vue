<script setup>
// Import des outils de réactivité et du cycle de vie
import { computed, onMounted } from 'vue'
// Import du composable qui charge les livres
import { useBooks } from '@/composables/useBooks'
// Import du store des favoris
import { useFavoritesStore } from '@/stores/favorites'
// Import de la liste de cartes
import BookList from '@/components/BookList.vue'
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'

// Récupère les livres et les états de chargement / erreur
const { books, loading, error, load } = useBooks()
// Accès au store des favoris
const favorites = useFavoritesStore()
// Charge les livres à l'affichage de la page
onMounted(load)
// Ne garde que les livres présents dans les favoris
const list = computed(() => books.value.filter((b) => favorites.has(b.id)))
// Phrase annonçant le nombre de favoris
const countLabel = computed(() => list.value.length + (list.value.length > 1 ? ' livres' : ' livre'))
</script>

<template>
  <!-- Conteneur centré de la page -->
  <div class="container section">
    <!-- Titre unique de la page -->
    <h1>Mes favoris</h1>
    <!-- État : chargement -->
    <p v-if="loading" role="status">Chargement de vos favoris…</p>
    <!-- État : erreur, avec bouton pour réessayer -->
    <div v-else-if="error" role="alert">
      <!-- Message d'erreur compréhensible -->
      <p>Vos favoris ne se sont pas chargés. Vérifiez votre connexion, puis réessayez.</p>
      <!-- Bouton de nouvel essai -->
      <BaseButton @click="load">Réessayer</BaseButton>
    </div>
    <!-- État : aucun favori, avec une piste d'action -->
    <div v-else-if="!list.length" class="favorites__empty">
      <!-- Explication -->
      <p>Vous n'avez pas encore de favori. Touchez le cœur d'un livre pour le retrouver ici.</p>
      <!-- Lien vers le catalogue -->
      <BaseButton to="/catalogue">Parcourir le catalogue</BaseButton>
    </div>
    <!-- État : liste des favoris -->
    <template v-else>
      <!-- Nombre de favoris, annoncé à chaque changement -->
      <p class="favorites__count" aria-live="polite">{{ countLabel }}</p>
      <!-- Liste des cartes -->
      <BookList :books="list" :favorites="favorites.ids" @toggle-favorite="favorites.toggle" />
    </template>
  </div>
</template>

<style scoped>
/* Zone « aucun favori » : texte et bouton espacés */
.favorites__empty p { max-width: 32rem; } /* Lignes courtes */
/* Nombre de favoris */
.favorites__count { margin-bottom: var(--space-4); color: var(--color-muted); } /* Texte atténué */
</style>
