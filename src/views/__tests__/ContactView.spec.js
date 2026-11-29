// Import des fonctions de test de Vitest
import { it, expect } from 'vitest'
// Import de la fonction de montage de Vue Test Utils
import { mount } from '@vue/test-utils'
// Import de la vue à tester
import ContactView from '../ContactView.vue'

// Test : un formulaire vide affiche les erreurs
it("affiche les erreurs d'un formulaire vide", async () => {
  // Monte la vue de contact
  const wrapper = mount(ContactView)
  // Soumet le formulaire sans rien saisir
  await wrapper.get('form').trigger('submit')
  // Vérifie qu'une erreur de validation est affichée
  expect(wrapper.text()).toContain('Adresse e-mail invalide.')
})
