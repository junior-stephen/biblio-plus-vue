<script setup>
// Import des outils de réactivité et du cycle de vie
import { ref, computed, watch, onMounted } from 'vue'
// Import de l'accès à l'URL courante (pour lire ?q= et ?category=)
import { useRoute } from 'vue-router'
// Import du composable qui charge les livres
import { useBooks } from '@/composables/useBooks'
// Import du composable de temporisation de saisie
import { useDebounce } from '@/composables/useDebounce'
// Import de la liste de cartes
import BookList from '@/components/BookList.vue'
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'
// Import du store des favoris
import { useFavoritesStore } from '@/stores/favorites'

// Accès à l'URL courante
const route = useRoute()
// Récupère les livres et les états de chargement / erreur
const { books, loading, error, load } = useBooks()
// Accès au store des favoris
const favorites = useFavoritesStore()
// Charge les livres à l'affichage de la page
onMounted(load)

// Texte saisi, repris de l'URL si l'utilisateur vient de l'accueil
const rawQuery = ref(String(route.query.q ?? ''))
// Version temporisée : mise à jour 300 ms après la dernière frappe
const query = useDebounce(rawQuery, 300)
// Catégorie choisie ('' = toutes), reprise de l'URL si présente
const category = ref(String(route.query.category ?? ''))
// Critère de tri choisi
const sort = ref('title')
// Affiche uniquement les livres disponibles
const onlyAvailable = ref(false)
// Page courante (commence à 1)
const page = ref(1)
// Nombre de livres par page
const PER_PAGE = 8

// Liste des catégories, calculée à partir des données (sans doublons)
const categories = computed(() => [...new Set(books.value.map((b) => b.category))])
// Livres filtrés puis triés
const filtered = computed(() =>
  books.value
    // Filtre par catégorie (si une catégorie est choisie)
    .filter((b) => !category.value || b.category === category.value)
    // Filtre par disponibilité (si la case est cochée)
    .filter((b) => !onlyAvailable.value || b.available)
    // Filtre par texte dans le titre ou l'auteur
    .filter((b) => (b.title + ' ' + b.author).toLowerCase().includes(query.value.trim().toLowerCase()))
    // Tri selon le critère choisi
    .sort((a, b) => (a[sort.value] > b[sort.value] ? 1 : -1)),
)
// Nombre total de pages
const pageCount = computed(() => Math.ceil(filtered.value.length / PER_PAGE))
// Livres de la page courante
const visible = computed(() => filtered.value.slice((page.value - 1) * PER_PAGE, page.value * PER_PAGE))
// Phrase annonçant le nombre de résultats (lue par les lecteurs d'écran)
const resultLabel = computed(() => filtered.value.length + (filtered.value.length > 1 ? ' livres' : ' livre'))
// Retourne à la page 1 dès qu'un filtre change
watch([query, category, sort, onlyAvailable], () => (page.value = 1))

// Remet tous les filtres à zéro
function reset() {
  // Efface la recherche
  rawQuery.value = ''
  // Affiche toutes les catégories
  category.value = ''
  // Désactive le filtre de disponibilité
  onlyAvailable.value = false
}
</script>

<template>
  <!-- Conteneur centré de la page -->
  <div class="container section">
    <!-- Titre unique de la page -->
    <h1>Catalogue</h1>
    <!-- Zone des filtres -->
    <div class="filters">
      <!-- Libellé masqué du champ de recherche -->
      <label for="cat-q" class="sr-only">Rechercher un livre</label>
      <!-- Champ de recherche relié à la saisie brute -->
      <input id="cat-q" v-model="rawQuery" type="search" placeholder="Titre ou auteur" autocomplete="off" />
      <!-- Groupe de pastilles de catégories -->
      <div class="filters__chips" role="group" aria-label="Catégorie">
        <!-- Pastille « toutes les catégories » -->
        <button type="button" class="chip" :aria-pressed="category === ''" @click="category = ''">Tout</button>
        <!-- Une pastille par catégorie -->
        <button v-for="c in categories" :key="c" type="button" class="chip" :aria-pressed="category === c" @click="category = c">{{ c }}</button>
      </div>
      <!-- Options : disponibilité et tri -->
      <div class="filters__options">
        <!-- Case « disponibles uniquement » -->
        <label class="filters__check"><input v-model="onlyAvailable" type="checkbox" /> Disponibles uniquement</label>
        <!-- Choix du tri -->
        <div class="filters__sort">
          <!-- Libellé visible du tri -->
          <label for="cat-sort">Trier par</label>
          <!-- Liste de tri -->
          <select id="cat-sort" v-model="sort">
            <!-- Tri par titre -->
            <option value="title">Titre</option>
            <!-- Tri par année -->
            <option value="year">Année</option>
          </select>
        </div>
      </div>
    </div>

    <!-- État : chargement -->
    <p v-if="loading" role="status">Chargement du catalogue…</p>
    <!-- État : erreur, avec bouton pour réessayer -->
    <div v-else-if="error" role="alert">
      <!-- Message d'erreur compréhensible -->
      <p>Le catalogue ne s’est pas chargé. Vérifiez votre connexion, puis réessayez.</p>
      <!-- Bouton de nouvel essai -->
      <BaseButton @click="load">Réessayer</BaseButton>
    </div>
    <!-- État : aucun résultat -->
    <div v-else-if="!filtered.length" role="status">
      <!-- Explication et piste d'action -->
      <p>Aucun livre ne correspond. Essayez un autre mot ou retirez un filtre.</p>
      <!-- Bouton de réinitialisation -->
      <BaseButton variant="ghost" @click="reset">Réinitialiser les filtres</BaseButton>
    </div>
    <!-- État : données à afficher -->
    <template v-else>
      <!-- Nombre de résultats, annoncé à chaque changement -->
      <p class="result-count" aria-live="polite">{{ resultLabel }}</p>
      <!-- Liste de la page courante -->
      <BookList :books="visible" :favorites="favorites.ids" @toggle-favorite="favorites.toggle" />
      <!-- Pagination, affichée seulement s'il y a plusieurs pages -->
      <nav v-if="pageCount > 1" class="pagination" aria-label="Pagination">
        <!-- Bouton page précédente, désactivé sur la première page -->
        <BaseButton variant="ghost" :disabled="page === 1" @click="page--">Précédent</BaseButton>
        <!-- Indication de la page courante -->
        <span>Page {{ page }} sur {{ pageCount }}</span>
        <!-- Bouton page suivante, désactivé sur la dernière page -->
        <BaseButton variant="ghost" :disabled="page === pageCount" @click="page++">Suivant</BaseButton>
      </nav>
    </template>
  </div>
</template>

<style scoped>
/* Bloc des filtres : empilé, espacé */
.filters { display: grid; gap: var(--space-4); margin-bottom: var(--space-8); } /* Une colonne */
/* Pastilles de catégories */
.filters__chips { display: flex; flex-wrap: wrap; gap: var(--space-2); } /* Pastilles à la suite */
/* Options : disponibilité et tri */
.filters__options { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-4); } /* Alignement */
/* Case à cocher et son libellé */
.filters__check { display: inline-flex; align-items: center; gap: var(--space-2); min-height: 44px; font-weight: 600; } /* Zone tactile */
/* Tri : libellé et liste côte à côte */
.filters__sort { display: flex; align-items: center; gap: var(--space-2); } /* Alignement */
.filters__sort label { font-weight: 600; } /* Libellé en gras */
.filters__sort select { width: auto; } /* Liste à sa largeur naturelle */
/* Nombre de résultats */
.result-count { margin-bottom: var(--space-4); color: var(--color-muted); } /* Texte atténué */
/* Pagination centrée */
.pagination { display: flex; align-items: center; justify-content: center; gap: var(--space-4); margin-top: var(--space-12); } /* Boutons autour du texte */
</style>
