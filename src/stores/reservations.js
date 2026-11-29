// Import de la fonction qui définit un store Pinia
import { defineStore } from 'pinia'
// Import de la fonction qui crée une donnée réactive
import { ref } from 'vue'

// Clé utilisée pour enregistrer les réservations dans le stockage local
const KEY = 'biblio:reservations'

// Définition du store « reservations »
export const useReservationsStore = defineStore('reservations', () => {
  // Liste des réservations, relue depuis le stockage local au démarrage
  const items = ref(JSON.parse(localStorage.getItem(KEY) ?? '[]'))
  // Action : ajoute une réservation
  function add(reservation) {
    // Ajoute la réservation avec la date et l'heure de création
    items.value.push({ ...reservation, date: new Date().toISOString() })
    // Sauvegarde immédiatement la liste dans le stockage local
    localStorage.setItem(KEY, JSON.stringify(items.value))
  }
  // Expose l'état et l'action
  return { items, add }
})
