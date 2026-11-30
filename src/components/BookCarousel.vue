<script setup>
// Import des outils de réactivité et du cycle de vie
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'
// Import de la fonction qui remplace une couverture manquante
import { onCoverError } from '@/utils/cover'

// Propriétés reçues : la liste des livres et le délai entre deux changements (en millisecondes)
const props = defineProps({
  items: { type: Array, required: true }, // Livres à faire défiler
  interval: { type: Number, default: 4000 }, // Délai du défilement automatique
})

// Les utilisateurs qui réclament moins d'animations ne reçoivent pas de défilement automatique
const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
// Position du livre affiché (0 = premier)
const index = ref(0)
// Texte annoncé aux lecteurs d'écran (rempli seulement après un clic, pour ne pas parler toutes les 4 secondes)
const announce = ref('')
// Identifiant de la minuterie du défilement automatique
let timer = null
// Livre actuellement affiché
const current = computed(() => props.items[index.value])
// Passe au livre suivant (retour au début après le dernier)
const next = () => (index.value = (index.value + 1) % props.items.length)
// Passe au livre précédent (retour à la fin avant le premier)
const prev = () => (index.value = (index.value - 1 + props.items.length) % props.items.length)

// Démarre (ou redémarre) le défilement automatique
function start() {
  // Arrête d'abord une éventuelle minuterie en cours
  stop()
  // Pas de défilement automatique s'il y a moins de deux livres ou si l'utilisateur veut moins d'animations
  if (reduceMotion || props.items.length < 2) return
  // Lance une minuterie qui passe au livre suivant à chaque intervalle
  timer = setInterval(next, props.interval)
}

// Arrête le défilement automatique
function stop() {
  // Annule la minuterie
  clearInterval(timer)
  // Oublie son identifiant
  timer = null
}

// Clic sur une flèche (ou touche ← →) : change de livre, annonce le résultat et relance le délai
function manual(direction) {
  // Appelle la fonction suivante ou précédente
  direction > 0 ? next() : prev()
  // Prépare l'annonce pour les lecteurs d'écran
  announce.value = 'Livre ' + (index.value + 1) + ' sur ' + props.items.length + ' : ' + current.value.title
  // Redémarre le délai pour ne pas changer de livre aussitôt après le clic
  start()
}

// Au montage du composant, lance le défilement automatique
onMounted(start)
// À la destruction du composant, coupe la minuterie pour éviter une fuite mémoire
onBeforeUnmount(stop)
</script>

<template>
  <!-- Carrousel affiché seulement s'il y a des livres ; flèches ← → du clavier gérées -->
  <section v-if="items.length" class="spotlight" aria-roledescription="carrousel" aria-label="Coups de cœur" @keydown.left="manual(-1)" @keydown.right="manual(1)">
    <!-- Transition de glissement ; out-in = l'ancienne fiche sort avant l'entrée de la nouvelle -->
    <Transition name="slide" mode="out-in">
      <!-- Fiche courante ; la clé force la transition à chaque changement de livre -->
      <article v-if="current" :key="current.id" class="spotlight__slide">
        <!-- Couverture en grand -->
        <img class="spotlight__cover" :src="current.cover" width="200" height="300" :alt="'Couverture de ' + current.title" @error="onCoverError" />
        <!-- Informations du livre -->
        <div class="spotlight__text">
          <!-- Catégorie et année -->
          <p class="spotlight__meta">{{ current.category }}, {{ current.year }}</p>
          <!-- Titre -->
          <h3 class="spotlight__title">{{ current.title }}</h3>
          <!-- Auteur -->
          <p class="spotlight__author">{{ current.author }}</p>
          <!-- Résumé -->
          <p class="spotlight__summary">{{ current.summary }}</p>
          <!-- Statut de disponibilité -->
          <p class="spotlight__status" :class="{ 'spotlight__status--off': !current.available }">{{ current.available ? 'Disponible' : 'Emprunté' }}</p>
          <!-- Lien vers la fiche détaillée -->
          <BaseButton variant="accent" :to="{ name: 'book', params: { id: current.id } }">Voir la fiche</BaseButton>
        </div>
      </article>
    </Transition>
    <!-- Commandes du carrousel, placées sous le livre -->
    <div class="spotlight__controls">
      <!-- Bouton précédent -->
      <button type="button" class="spotlight__btn" aria-label="Livre précédent" @click="manual(-1)">‹</button>
      <!-- Position, masquée aux lecteurs d'écran (annoncée plus bas après un clic) -->
      <span class="spotlight__count" aria-hidden="true">{{ index + 1 }} / {{ items.length }}</span>
      <!-- Bouton suivant -->
      <button type="button" class="spotlight__btn" aria-label="Livre suivant" @click="manual(1)">›</button>
    </div>
    <!-- Annonce vocale de la position, lue par les lecteurs d'écran -->
    <p class="sr-only" aria-live="polite">{{ announce }}</p>
  </section>
</template>

<style scoped>
/* Fiche : couverture au-dessus du texte sur mobile */
.spotlight__slide { display: grid; gap: var(--space-6); justify-items: start; } /* Une colonne */
/* Couverture en grand, avec ombre et reflet de la tranche */
.spotlight__cover { width: 10rem; aspect-ratio: 2 / 3; object-fit: cover; border-radius: var(--radius-cover); box-shadow: var(--shadow-cover); } /* Format d'un livre */
/* Catégorie et année */
.spotlight__meta { margin-bottom: var(--space-2); font-size: var(--fs-sm); color: var(--color-on-dark-muted); } /* Texte atténué */
/* Titre du livre */
.spotlight__title { margin-bottom: var(--space-1); font-size: var(--fs-xl); } /* Grand titre */
/* Auteur */
.spotlight__author { margin-bottom: var(--space-4); font-size: var(--fs-lg); color: var(--color-on-dark-muted); } /* Texte atténué */
/* Résumé : lignes courtes pour la lisibilité */
.spotlight__summary { max-width: 34rem; } /* Largeur limitée */
/* Statut de disponibilité avec pastille */
.spotlight__status { display: flex; align-items: center; gap: var(--space-2); font-weight: 600; color: var(--color-ok-on-dark); } /* Vert clair sur fond sombre */
.spotlight__status::before { content: ''; width: 0.6rem; height: 0.6rem; background: currentColor; border-radius: 50%; } /* Pastille ronde */
.spotlight__status--off { color: var(--color-danger-on-dark); } /* Rouge clair sur fond sombre */
/* Commandes : boutons et position */
.spotlight__controls { display: flex; align-items: center; gap: var(--space-4); margin-top: var(--space-8); } /* Alignées à gauche */
/* Boutons précédent et suivant */
.spotlight__btn { display: grid; place-items: center; width: 48px; height: 48px; padding: 0; font-size: 1.75rem; line-height: 1; color: var(--color-on-dark); background: transparent; border: 2px solid var(--color-on-dark-muted); border-radius: 50%; } /* Ronds contour clair */
.spotlight__btn:hover { color: var(--color-accent-contrast); background: var(--color-accent); border-color: var(--color-accent); } /* Survol safran */
/* Indication de position */
.spotlight__count { min-width: 3.5rem; text-align: center; color: var(--color-on-dark-muted); } /* Texte atténué */
/* Entrée et sortie : animation de l'opacité et de la position */
.slide-enter-active, .slide-leave-active { transition: opacity 0.3s ease, transform 0.3s ease; } /* Durée de 0,3 s */
/* Début de l'entrée : invisible et décalé vers la droite */
.slide-enter-from { opacity: 0; transform: translateX(30px); } /* Arrive de la droite */
/* Fin de la sortie : invisible et décalé vers la gauche */
.slide-leave-to { opacity: 0; transform: translateX(-30px); } /* Part vers la gauche */
/* Tablette et plus : couverture à gauche, texte à droite */
@media (min-width: 48em) { /* Point de rupture tablette */
  .spotlight__slide { grid-template-columns: 14rem 1fr; gap: var(--space-12); align-items: center; } /* Deux colonnes */
  .spotlight__cover { width: 14rem; } /* Couverture plus grande */
} /* Fin de la media query */
</style>
