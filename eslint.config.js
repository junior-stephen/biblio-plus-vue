// Import des règles JavaScript recommandées
import js from '@eslint/js'
// Import des règles propres à Vue
import pluginVue from 'eslint-plugin-vue'
// Import de la liste des variables globales (navigateur, Node)
import globals from 'globals'

// Export de la configuration ESLint (format « flat config »)
export default [
  // Dossiers et fichiers ignorés par l'analyse
  { ignores: ['dist/**', 'node_modules/**', 'playwright-report/**', 'test-results/**'] },
  // Règles JavaScript recommandées
  js.configs.recommended,
  // Règles Vue de base (erreurs essentielles)
  ...pluginVue.configs['flat/essential'],
  {
    // Réglages du langage
    languageOptions: {
      // Variables globales autorisées sans déclaration
      globals: { ...globals.browser, ...globals.node },
    },
  },
]
