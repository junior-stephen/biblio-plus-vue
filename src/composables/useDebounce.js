// Import des outils de réactivité : donnée, surveillance, nettoyage à la destruction
import { ref, watch, onScopeDispose } from 'vue'

// Composable : retourne une copie temporisée d'une valeur réactive
export function useDebounce(source, delay = 300) {
  // Valeur temporisée, initialisée avec la valeur de départ
  const debounced = ref(source.value)
  // Identifiant de la minuterie en cours
  let timer
  // Surveille la valeur source
  watch(source, (value) => {
    // Annule la minuterie précédente (l'utilisateur tape encore)
    clearTimeout(timer)
    // Programme la mise à jour après le délai d'attente
    timer = setTimeout(() => (debounced.value = value), delay)
  })
  // Nettoie la minuterie quand le composant est détruit
  onScopeDispose(() => clearTimeout(timer))
  // Retourne la valeur temporisée
  return debounced
}

// Exemple d'utilisation : const search = useDebounce(query, 300)
