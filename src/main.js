// Import de la fonction qui crée l'application Vue
import { createApp } from 'vue'
// Import de la fonction qui crée le gestionnaire d'état Pinia
import { createPinia } from 'pinia'
// Import du composant racine de l'application
import App from './App.vue'
// Import du routeur (liste des pages et de leurs URL)
import router from './router'
// Import des variables CSS (design tokens)
import './assets/tokens.css'
// Import de la remise à zéro et des styles globaux
import './assets/base.css'

// Création de l'application à partir du composant racine
const app = createApp(App)
// Branchement de Pinia pour partager l'état entre composants
app.use(createPinia())
// Branchement du routeur pour la navigation
app.use(router)
// Affichage de l'application dans la balise <div id="app">
app.mount('#app')
