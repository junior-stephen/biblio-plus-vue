// Import de la fonction qui définit un store Pinia
import { defineStore } from 'pinia'
// Import des outils de réactivité
import { ref, computed, watch } from 'vue'

// Clé utilisée pour enregistrer les favoris dans le stockage local
const KEY = 'biblio:favorites'

// Définition du store « favorites »
export const useFavoritesStore = defineStore('favorites', () => {
  // Liste des identifiants favoris, relue depuis le stockage local au démarrage
  const ids = ref(JSON.parse(localStorage.getItem(KEY) ?? '[]'))
  // Getter : nombre de favoris
  const count = computed(() => ids.value.length)
  // Teste si un livre est dans les favoris
  const has = (id) => ids.value.includes(id)
  // Ajoute le livre s'il est absent, le retire s'il est présent
  function toggle(id) {
    // Choisit entre retirer (filter) et ajouter (copie + nouvel id)
    ids.value = has(id) ? ids.value.filter((i) => i !== id) : [...ids.value, id]
  }
  // À chaque modification, sauvegarde la liste dans le stockage local
  watch(ids, (value) => localStorage.setItem(KEY, JSON.stringify(value)), { deep: true })
  // Expose l'état, le getter et les actions
  return { ids, count, has, toggle }
})
