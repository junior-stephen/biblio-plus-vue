<script setup>
// Import de la fonction qui remplace une couverture manquante
import { onCoverError } from '@/utils/cover'

// Déclaration des propriétés reçues du parent
defineProps({
  book: { type: Object, required: true }, // Le livre à afficher (obligatoire)
  favorite: { type: Boolean, default: false }, // Indique si le livre est en favori
})
// Déclaration de l'événement émis vers le parent
const emit = defineEmits(['toggle-favorite'])
</script>

<template>
  <!-- Une carte = un article autonome ; toute la carte est cliquable grâce au lien du titre -->
  <article class="book-card">
    <!-- Couverture posée comme un livre : ombre et reflet de la tranche -->
    <div class="book-card__cover">
      <!-- Image : dimensions fixées, chargement différé, texte alternatif pertinent -->
      <img class="book-card__img" :src="book.cover" width="200" height="300" :alt="'Couverture de ' + book.title" loading="lazy" @error="onCoverError" />
    </div>
    <!-- Contenu textuel de la carte -->
    <div class="book-card__body">
      <!-- Titre du livre : lien vers la page de détail -->
      <h3 class="book-card__title">
        <RouterLink :to="{ name: 'book', params: { id: book.id } }">{{ book.title }}</RouterLink>
      </h3>
      <!-- Auteur -->
      <p class="book-card__author">{{ book.author }}</p>
      <!-- Statut : la classe --off s'ajoute si le livre est emprunté -->
      <p class="book-card__status" :class="{ 'book-card__status--off': !book.available }">
        {{ book.available ? 'Disponible' : 'Emprunté' }}
      </p>
    </div>
    <!-- Bouton favori : aria-pressed indique l'état aux lecteurs d'écran, le libellé reste fixe -->
    <button class="book-card__fav" type="button" :aria-pressed="favorite" :aria-label="'Favori : ' + book.title" @click="emit('toggle-favorite', book.id)">
      <!-- Icône de cœur, décorative (remplie quand le livre est en favori) -->
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <!-- Tracé du cœur -->
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    </button>
    <!-- Emplacement nommé pour des actions supplémentaires -->
    <slot name="actions" />
  </article>
</template>

<style scoped>
/* Carte sans cadre : le livre se suffit à lui-même */
.book-card { position: relative; height: 100%; } /* Repère pour le bouton favori et le lien étendu */
/* Couverture : ombre portée et reflet de la tranche */
.book-card__cover { position: relative; margin-bottom: var(--space-3); border-radius: var(--radius-cover); box-shadow: var(--shadow-cover); } /* Livre posé */
/* Reflet de la tranche par-dessus l'image */
.book-card__cover::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: var(--spine); border-radius: var(--radius-cover); } /* Dégradé sur le bord gauche */
/* Image de couverture au format 2:3 */
.book-card__img { width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: var(--radius-cover); } /* Proportions d'un livre */
/* Titre de la carte */
.book-card__title { margin: 0 0 var(--space-1); font-size: var(--fs-md); line-height: 1.3; } /* Titre compact */
/* Lien du titre : son ::after couvre toute la carte */
.book-card__title a { color: var(--color-ink); text-decoration: none; } /* Texte encre sans soulignement */
.book-card__title a::after { content: ''; position: absolute; inset: 0; } /* Zone cliquable étendue */
.book-card__title a:hover { text-decoration: underline; } /* Soulignement au survol */
/* Auteur en texte secondaire */
.book-card__author { margin: 0 0 var(--space-2); font-size: var(--fs-sm); color: var(--color-muted); } /* Couleur atténuée */
/* Statut : pastille de couleur suivie du texte */
.book-card__status { display: flex; align-items: center; gap: var(--space-2); margin: 0; font-size: var(--fs-sm); font-weight: 600; color: var(--color-ok); } /* Vert par défaut */
.book-card__status::before { content: ''; width: 0.6rem; height: 0.6rem; background: currentColor; border-radius: 50%; } /* Pastille ronde */
/* Statut « emprunté » en rouge */
.book-card__status--off { color: var(--color-danger); } /* Rouge issu des tokens */
/* Bouton favori posé en haut à droite de la couverture */
.book-card__fav { position: absolute; top: var(--space-2); right: var(--space-2); z-index: 2; display: grid; place-items: center; padding: 0; color: var(--color-ink); background: var(--color-surface); border: none; border-radius: 50%; box-shadow: var(--shadow-cover); } /* Rond blanc de 44 px */
/* Cœur vide par défaut */
.book-card__fav svg { fill: none; stroke: currentColor; stroke-width: 2; } /* Contour seul */
/* Cœur plein quand le livre est en favori */
.book-card__fav[aria-pressed='true'] { color: var(--color-danger); } /* Couleur rouge */
.book-card__fav[aria-pressed='true'] svg { fill: currentColor; } /* Remplissage */
/* Actions supplémentaires au-dessus du lien étendu */
.book-card :deep(.btn) { position: relative; z-index: 2; } /* Reste cliquable */
</style>
