<script setup>
// Import des outils de réactivité et du cycle de vie
import { ref, computed, onMounted } from 'vue'
// Import de l'accès au routeur (pour lancer une recherche)
import { useRouter } from 'vue-router'
// Import de la barre de recherche
import SearchBar from '@/components/SearchBar.vue'
// Import de la liste de cartes
import BookList from '@/components/BookList.vue'
// Import du carrousel
import BookCarousel from '@/components/BookCarousel.vue'
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'
// Import du composable qui charge les livres
import { useBooks } from '@/composables/useBooks'
// Import du store des favoris
import { useFavoritesStore } from '@/stores/favorites'

// Accès au routeur
const router = useRouter()
// Récupère les livres, l'état de chargement et la fonction de chargement
const { books, loading, error, load } = useBooks()
// Accès au store des favoris
const favorites = useFavoritesStore()
// Texte saisi dans la recherche
const query = ref('')
// Catégories existantes, sans doublons
const categories = computed(() => [...new Set(books.value.map((b) => b.category))])
// Les huit premiers livres présentés dans le carrousel
const highlights = computed(() => books.value.slice(0, 8))
// Quatre livres disponibles à l'emprunt
const available = computed(() => books.value.filter((b) => b.available).slice(0, 4))
// Trois couvertures pour l'éventail décoratif du bandeau
const fan = computed(() => books.value.slice(0, 3))
// Étapes de réservation (une vraie séquence, donc numérotée)
const steps = [
  { title: 'Choisissez un livre', text: 'Repérez-le dans le catalogue et vérifiez qu’il est disponible.' },
  { title: 'Réservez en ligne', text: 'Indiquez votre nom, votre e-mail et la date de retrait.' },
  { title: 'Retirez-le à la bibliothèque', text: 'Présentez-vous à la date choisie : votre livre vous attend.' },
]

// Lance la recherche : ouvre le catalogue avec le texte saisi
function goSearch() {
  // Nettoie le texte saisi
  const q = query.value.trim()
  // Ouvre le catalogue, avec ou sans recherche
  router.push({ name: 'catalogue', query: q ? { q } : {} })
}
// Charge les livres dès que la page est affichée
onMounted(load)
</script>

<template>
  <!-- Bandeau d'accueil : texte et recherche à gauche, éventail de couvertures à droite -->
  <section class="hero">
    <!-- Conteneur centré -->
    <div class="container hero__inner">
      <!-- Colonne de texte -->
      <div class="hero__text">
        <!-- Unique titre h1 de la page -->
        <h1>Trouvez votre prochaine lecture</h1>
        <!-- Phrase d'introduction -->
        <p class="lead">Cherchez par titre ou auteur, vérifiez la disponibilité, réservez en ligne.</p>
        <!-- Recherche : la touche Entrée ouvre le catalogue -->
        <SearchBar v-model="query" @search="goSearch" />
        <!-- Accès rapide par catégorie, affiché quand les livres sont chargés -->
        <nav v-if="categories.length" class="hero__chips" aria-label="Parcourir par catégorie">
          <!-- Une pastille par catégorie, qui ouvre le catalogue filtré -->
          <RouterLink v-for="c in categories" :key="c" class="chip" :to="{ name: 'catalogue', query: { category: c } }">{{ c }}</RouterLink>
        </nav>
      </div>
      <!-- Éventail de couvertures, purement décoratif -->
      <div v-if="fan.length" class="hero__fan" aria-hidden="true">
        <!-- Trois couvertures légèrement inclinées -->
        <img v-for="(b, i) in fan" :key="b.id" :class="['hero__cover', 'hero__cover--' + (i + 1)]" :src="b.cover" alt="" width="200" height="300" />
      </div>
    </div>
  </section>

  <!-- État : chargement -->
  <div v-if="loading" class="container section"><p role="status">Chargement du catalogue…</p></div>
  <!-- État : erreur, avec bouton pour réessayer -->
  <div v-else-if="error" class="container section" role="alert">
    <!-- Message d'erreur compréhensible -->
    <p>Le catalogue ne s’est pas chargé. Vérifiez votre connexion, puis réessayez.</p>
    <!-- Bouton de nouvel essai -->
    <BaseButton @click="load">Réessayer</BaseButton>
  </div>
  <!-- État : données disponibles -->
  <template v-else>
    <!-- Bande sombre : les coups de cœur -->
    <section class="section is-dark" aria-labelledby="coeur">
      <!-- Conteneur centré -->
      <div class="container">
        <!-- Titre de la section -->
        <h2 id="coeur">Coups de cœur</h2>
        <!-- Carrousel des cinq premiers livres -->
        <BookCarousel :items="highlights" />
      </div>
    </section>

    <!-- Livres disponibles maintenant -->
    <section class="section" aria-labelledby="dispo">
      <!-- Conteneur centré -->
      <div class="container">
        <!-- En-tête de section : titre et lien vers le catalogue -->
        <div class="section-head">
          <!-- Titre de la section -->
          <h2 id="dispo">Disponibles maintenant</h2>
          <!-- Lien vers tout le catalogue -->
          <RouterLink to="/catalogue">Voir tout le catalogue</RouterLink>
        </div>
        <!-- Liste de livres avec favoris -->
        <BookList :books="available" :favorites="favorites.ids" @toggle-favorite="favorites.toggle" />
      </div>
    </section>

    <!-- Explication de la réservation -->
    <section class="section steps" aria-labelledby="etapes">
      <!-- Conteneur centré -->
      <div class="container">
        <!-- Titre de la section -->
        <h2 id="etapes">Réserver en trois étapes</h2>
        <!-- Liste ordonnée : l'ordre compte -->
        <ol class="steps__list">
          <!-- Une entrée par étape -->
          <li v-for="s in steps" :key="s.title" class="steps__item">
            <!-- Titre de l'étape -->
            <h3>{{ s.title }}</h3>
            <!-- Description de l'étape -->
            <p>{{ s.text }}</p>
          </li>
        </ol>
      </div>
    </section>
  </template>
</template>

<style scoped>
/* Bandeau d'accueil */
.hero { padding-block: var(--space-12) var(--space-8); } /* Espacement vertical */
/* Disposition du bandeau : une colonne sur mobile */
.hero__inner { display: grid; gap: var(--space-8); } /* Colonne unique */
/* Titre de l'accueil : lignes courtes */
.hero__text h1 { max-width: 14ch; } /* Largeur en caractères */
/* Pastilles de catégories */
.hero__chips { display: flex; flex-wrap: wrap; gap: var(--space-2); margin-top: var(--space-6); } /* Pastilles à la suite */
/* Éventail de couvertures : masqué sur mobile */
.hero__fan { display: none; } /* Caché sur petit écran */
/* En-tête de section : titre à gauche, lien à droite */
.section-head { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: var(--space-2) var(--space-6); margin-bottom: var(--space-6); } /* Alignement */
.section-head h2 { margin: 0; } /* Pas de marge sous le titre */
/* Bande des étapes : fond blanc */
.steps { background: var(--color-surface); } /* Fond clair en relief */
/* Liste des étapes avec compteur automatique */
.steps__list { display: grid; gap: var(--space-6); margin: 0; padding: 0; list-style: none; counter-reset: etape; } /* Compteur remis à zéro */
/* Étape : chiffre en police à empattement */
.steps__item { counter-increment: etape; } /* Incrémente le compteur */
.steps__item::before { content: counter(etape); display: block; margin-bottom: var(--space-2); font-family: var(--font-display); font-size: var(--fs-2xl); line-height: 1; color: var(--color-primary); } /* Grand chiffre */
.steps__item p { max-width: 22rem; margin: 0; color: var(--color-muted); } /* Texte atténué */
/* Tablette et plus : trois étapes côte à côte */
@media (min-width: 48em) { /* Point de rupture tablette */
  .steps__list { grid-template-columns: repeat(3, 1fr); gap: var(--space-8); } /* Trois colonnes */
} /* Fin de la media query */
/* Ordinateur : texte et éventail côte à côte */
@media (min-width: 64em) { /* Point de rupture ordinateur */
  .hero { padding-block: var(--space-16) var(--space-12); } /* Plus d'espace */
  .hero__inner { grid-template-columns: 1.2fr 1fr; align-items: center; gap: var(--space-12); } /* Deux colonnes */
  .hero__fan { position: relative; display: block; height: 22rem; } /* Zone de l'éventail */
  .hero__cover { position: absolute; width: 11rem; aspect-ratio: 2 / 3; object-fit: cover; border-radius: var(--radius-cover); box-shadow: var(--shadow-cover); } /* Couverture posée */
  .hero__cover--1 { left: 0; top: 3rem; transform: rotate(-8deg); } /* Première, inclinée à gauche */
  .hero__cover--2 { left: 7rem; top: 0; z-index: 1; transform: rotate(2deg); } /* Deuxième, au centre et devant */
  .hero__cover--3 { left: 14rem; top: 3.5rem; transform: rotate(9deg); } /* Troisième, inclinée à droite */
} /* Fin de la media query */
</style>
