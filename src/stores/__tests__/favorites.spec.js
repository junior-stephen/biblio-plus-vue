// Import des fonctions Pinia pour créer un store de test
import { setActivePinia, createPinia } from 'pinia'
// Import des fonctions de test de Vitest
import { beforeEach, describe, it, expect } from 'vitest'
// Import du store à tester
import { useFavoritesStore } from '../favorites'

// Groupe de tests du store des favoris
describe('favorites', () => {
  // Avant chaque test : repart d'un état propre
  beforeEach(() => {
    // Vide le stockage local
    localStorage.clear()
    // Crée un nouveau Pinia actif
    setActivePinia(createPinia())
  })
  // Test : ajout puis retrait
  it('ajoute puis retire un favori', () => {
    // Récupère le store
    const store = useFavoritesStore()
    // Bascule le livre 1 : il devient favori
    store.toggle(1)
    // Vérifie qu'il est favori
    expect(store.has(1)).toBe(true)
    // Bascule de nouveau : il est retiré
    store.toggle(1)
    // Vérifie qu'il n'est plus favori
    expect(store.has(1)).toBe(false)
  })
})
