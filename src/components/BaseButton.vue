<script setup>
// Déclaration des propriétés reçues du parent
defineProps({
  variant: { type: String, default: 'primary' }, // Style du bouton : primary, ghost ou accent
  to: { type: [String, Object], default: null }, // Lien interne si renseigné
})
</script>

<template>
  <!-- Rend un <RouterLink> si "to" existe, sinon un <button> ; la classe dépend de la variante -->
  <component :is="to ? 'RouterLink' : 'button'" :to="to" :class="['btn', 'btn--' + variant]">
    <!-- Emplacement (slot) : le texte du bouton fourni par le parent -->
    <slot />
  </component>
</template>

<style scoped>
/* Style commun à tous les boutons */
.btn { display: inline-flex; align-items: center; justify-content: center; min-height: 48px; min-width: 48px; padding: 0 var(--space-6); font: inherit; font-weight: 600; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer; border: 2px solid transparent; border-radius: var(--radius-control); } /* Zone tactile de 48 px */
/* Variante principale : fond indigo, texte blanc */
.btn--primary { color: var(--color-primary-contrast); background: var(--color-primary); border-color: var(--color-primary); } /* Couleurs issues des tokens */
.btn--primary:hover { color: var(--color-primary-contrast); background: var(--color-primary-hover); border-color: var(--color-primary-hover); } /* Survol */
/* Variante discrète : fond transparent, contour indigo */
.btn--ghost { color: var(--color-primary); background: transparent; border-color: var(--color-primary); } /* Contour seul */
.btn--ghost:hover { color: var(--color-primary-hover); background: var(--color-surface-alt); } /* Survol */
/* Variante accent : safran, pour les fonds sombres */
.btn--accent { color: var(--color-accent-contrast); background: var(--color-accent); border-color: var(--color-accent); } /* Safran sur encre */
.btn--accent:hover { color: var(--color-accent-contrast); background: var(--color-accent-hover); border-color: var(--color-accent-hover); } /* Survol */
/* Bouton désactivé */
.btn:disabled { cursor: not-allowed; opacity: 0.55; } /* Apparence atténuée */
</style>
