// Import des fonctions de test de Vitest
import { describe, it, expect } from 'vitest'
// Import de la fonction de montage et du faux RouterLink de Vue Test Utils
import { mount, RouterLinkStub } from '@vue/test-utils'
// Import du composant à tester
import BookCard from '../BookCard.vue'

// Livre de test
const book = { id: 1, title: 'Germinal', author: 'Zola', available: true, cover: '/covers/germinal.jpg' }
// Options de montage : remplace RouterLink par un faux composant (pas de routeur dans les tests)
const options = { props: { book }, global: { stubs: { RouterLink: RouterLinkStub } } }

// Groupe de tests du composant BookCard
describe('BookCard', () => {
  // Premier test : le rendu
  it('affiche le titre et le statut', () => {
    // Monte le composant avec le livre de test
    const wrapper = mount(BookCard, options)
    // Vérifie que le titre est affiché
    expect(wrapper.text()).toContain('Germinal')
    // Vérifie que le statut est affiché
    expect(wrapper.text()).toContain('Disponible')
  })
  // Second test : l'événement
  it('émet toggle-favorite au clic', async () => {
    // Monte le composant avec le livre de test
    const wrapper = mount(BookCard, options)
    // Clique sur le bouton favori
    await wrapper.get('button').trigger('click')
    // Vérifie que l'événement a été émis avec l'identifiant du livre
    expect(wrapper.emitted('toggle-favorite')[0]).toEqual([1])
  })
})
