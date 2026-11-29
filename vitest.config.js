// Import de la fonction qui convertit une URL de fichier en chemin système
import { fileURLToPath } from 'node:url'
// Import des outils Vitest pour fusionner des configurations et lister les exclusions par défaut
import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
// Import de la configuration Vite (alias, plugin Vue) pour la réutiliser dans les tests
import viteConfig from './vite.config.js'

// Export de la configuration : celle de Vite + les réglages spécifiques aux tests
export default mergeConfig(
  // Première configuration : celle de Vite
  viteConfig,
  // Seconde configuration : celle de Vitest
  defineConfig({
    // Section dédiée aux tests
    test: {
      // Simule un navigateur (DOM, localStorage…) pour tester les composants
      environment: 'jsdom',
      // Exclut les tests Playwright (dossier e2e/) du lancement de Vitest
      exclude: [...configDefaults.exclude, 'e2e/**'],
      // Racine du projet pour la recherche des fichiers de test
      root: fileURLToPath(new URL('./', import.meta.url)),
    },
  }),
)
