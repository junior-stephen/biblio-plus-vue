// Import des fonctions de test de Playwright
import { test, expect } from '@playwright/test'

// Tailles d'écran à tester
const viewports = [
  { name: 'mobile', width: 375, height: 667 }, // Téléphone
  { name: 'tablette', width: 768, height: 1024 }, // Tablette
  { name: 'desktop', width: 1440, height: 900 }, // Ordinateur
]

// Un test par taille d'écran
for (const vp of viewports) {
  // Déclare le test pour la taille courante
  test('accueil sans défilement horizontal – ' + vp.name, async ({ page }) => {
    // Règle la taille de la fenêtre du navigateur
    await page.setViewportSize({ width: vp.width, height: vp.height })
    // Ouvre la page d'accueil
    await page.goto('/')
    // Mesure si la page est plus large que la fenêtre
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    // Vérifie qu'il n'y a pas de défilement horizontal
    expect(overflow).toBe(false)
    // Enregistre une capture d'écran complète de la page
    await page.screenshot({ path: 'captures/accueil-' + vp.name + '.png', fullPage: true })
  })
}
