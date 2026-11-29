// Import de la fonction qui crée une donnée réactive
import { ref } from 'vue'

// Composable : encapsule le chargement des livres et ses trois états
export function useBooks() {
  // Liste des livres (vide au départ)
  const books = ref([])
  // Indique si un chargement est en cours
  const loading = ref(false)
  // Message d'erreur éventuel (null = pas d'erreur)
  const error = ref(null)

  // Fonction asynchrone qui charge le fichier books.json
  async function load() {
    // Active l'indicateur de chargement
    loading.value = true
    // Efface l'erreur précédente
    error.value = null
    // Bloc try : tente de charger les données
    try {
      // Requête vers le fichier JSON public
      const res = await fetch(import.meta.env.BASE_URL + 'data/books.json')
      // Si la réponse n'est pas valide, on déclenche une erreur
      if (!res.ok) throw new Error('Erreur HTTP ' + res.status)
      // Convertit la réponse en tableau JavaScript
      books.value = await res.json()
    } catch (e) {
      // En cas d'échec, on mémorise le message d'erreur
      error.value = e.message
    } finally {
      // Dans tous les cas, le chargement est terminé
      loading.value = false
    }
  }

  // Expose l'état et la fonction de chargement
  return { books, loading, error, load }
}
