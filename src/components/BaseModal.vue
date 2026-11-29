<script setup>
// Import des outils de réactivité
import { ref, watch, nextTick } from 'vue'
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'

// Propriétés reçues : fenêtre ouverte ou non, et titre
const props = defineProps({ open: Boolean, title: String })
// Événement émis pour demander la fermeture
const emit = defineEmits(['close'])
// Référence vers la boîte de dialogue (pour lui donner le focus)
const dialog = ref(null)

// Surveille l'ouverture de la fenêtre
watch(() => props.open, async (isOpen) => {
  // Si la fenêtre vient de s'ouvrir
  if (isOpen) {
    // Attend que le DOM soit mis à jour
    await nextTick()
    // Donne le focus à la boîte de dialogue
    dialog.value?.focus()
  }
})
</script>

<template>
  <!-- Téléporte la modale à la fin du <body>, hors de la hiérarchie du composant -->
  <Teleport to="body">
    <!-- Animation de fondu à l'ouverture et à la fermeture -->
    <Transition name="fade">
      <!-- Fond sombre : un clic dessus ferme, Échap ferme aussi -->
      <div v-if="open" class="modal" @click.self="emit('close')" @keydown.esc="emit('close')">
        <!-- Boîte de dialogue accessible : rôle, modalité, titre associé, focus programmable -->
        <div ref="dialog" class="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">
          <!-- Titre de la fenêtre -->
          <h2 id="modal-title">{{ title }}</h2>
          <!-- Contenu fourni par le parent -->
          <slot />
          <!-- Bouton de fermeture -->
          <BaseButton variant="ghost" @click="emit('close')">Fermer</BaseButton>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style>
/* Fond plein écran semi-transparent (non scoped car la modale est téléportée) */
.modal { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; padding: var(--space-4); background: rgba(26, 31, 69, 0.65); } /* Centre la boîte */
/* Boîte blanche centrée, défilante si l'écran est petit */
.modal__dialog { width: 100%; max-width: 30rem; max-height: 90vh; padding: var(--space-6); overflow-y: auto; background: var(--color-surface); border-radius: var(--radius-panel); box-shadow: var(--shadow-pop); } /* Largeur limitée */
/* Boutons d'action côte à côte dans la boîte */
.modal__dialog form { margin-bottom: var(--space-4); } /* Espace sous le formulaire */
</style>
