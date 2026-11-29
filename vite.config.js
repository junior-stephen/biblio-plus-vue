// Import de la fonction qui convertit une URL de fichier en chemin système
import { fileURLToPath, URL } from 'node:url'
// Import de la fonction qui déclare la configuration de Vite
import { defineConfig } from 'vite'
// Import du plugin qui permet à Vite de comprendre les fichiers .vue
import vue from '@vitejs/plugin-vue'

// Export de la configuration par défaut de Vite
export default defineConfig({
  // Liste des plugins utilisés par Vite
  plugins: [
    // Active la prise en charge des composants monofichiers (.vue)
    vue(),
  ],
  // Section de configuration de la résolution des imports
  resolve: {
    // Alias de chemins pour raccourcir les imports
    alias: {
      // "@" désigne désormais le dossier src/
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
