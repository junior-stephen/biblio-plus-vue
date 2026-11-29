// Import de la fonction de configuration et de la liste des appareils simulés
import { defineConfig, devices } from '@playwright/test'

// Export de la configuration Playwright
export default defineConfig({
  // Dossier où se trouvent les tests de bout en bout
  testDir: './e2e',
  // Lance les fichiers de test en parallèle pour gagner du temps
  fullyParallel: true,
  // Génère un rapport HTML consultable avec « npx playwright show-report »
  reporter: 'html',
  // Réglages communs à tous les tests
  use: {
    // Adresse de base : permet d'écrire page.goto('/') dans les tests
    baseURL: 'http://localhost:4173',
    // Enregistre une trace uniquement lors de la première relance d'un test échoué
    trace: 'on-first-retry',
  },
  // Liste des navigateurs utilisés
  projects: [
    {
      // Nom du projet, utilisé avec --project=chromium
      name: 'chromium',
      // Reprend les réglages d'un Chrome de bureau
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // Serveur démarré automatiquement avant les tests
  webServer: {
    // Construit le site puis lance l'aperçu de la version de production sur le port 4173
    command: 'npm run build && npm run preview -- --port 4173',
    // Adresse à attendre avant de lancer les tests
    url: 'http://localhost:4173',
    // Réutilise un serveur déjà lancé s'il existe
    reuseExistingServer: true,
  },
})
