<script setup>
// Année courante affichée dans la mention de droits
const year = new Date().getFullYear()
</script>

<template>
  <!-- Balise sémantique de pied de page, sur fond sombre -->
  <footer class="app-footer is-dark">
    <!-- Conteneur centré -->
    <div class="container app-footer__inner">
      <!-- Bloc de présentation -->
      <div>
        <!-- Nom du site -->
        <p class="app-footer__brand">Biblio+</p>
        <!-- Horaires d'ouverture -->
        <p class="app-footer__text">Bibliothèque municipale, ouverte du mardi au samedi.</p>
      </div>
      <!-- Navigation secondaire -->
      <nav aria-label="Liens du pied de page">
        <!-- Liste de liens -->
        <ul class="app-footer__links">
          <!-- Lien vers l'accueil -->
          <li><RouterLink to="/">Accueil</RouterLink></li>
          <!-- Lien vers le catalogue -->
          <li><RouterLink to="/catalogue">Catalogue</RouterLink></li>
          <!-- Lien vers les favoris -->
          <li><RouterLink to="/favoris">Mes favoris</RouterLink></li>
          <!-- Lien vers le contact -->
          <li><RouterLink to="/contact">Contact</RouterLink></li>
        </ul>
      </nav>
    </div>
    <!-- Mention de droits -->
    <div class="container">
      <p class="app-footer__legal">© {{ year }} Bibliothèque municipale</p>
    </div>
  </footer>
</template>

<style scoped>
/* Bloc du pied de page */
.app-footer { padding-block: var(--space-12) var(--space-6); } /* Espacement vertical */
/* Disposition : présentation et liens, empilés sur mobile */
.app-footer__inner { display: grid; gap: var(--space-8); padding-bottom: var(--space-8); border-bottom: 1px solid var(--color-line-on-dark); } /* Séparateur fin */
/* Nom du site en police à empattement */
.app-footer__brand { margin-bottom: var(--space-2); font-family: var(--font-display); font-size: var(--fs-xl); font-weight: 700; } /* Nom en grand */
/* Texte de présentation */
.app-footer__text { max-width: 24rem; margin: 0; color: var(--color-on-dark-muted); } /* Texte atténué */
/* Liste de liens */
.app-footer__links { display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-6); margin: 0; padding: 0; list-style: none; } /* Liens en ligne */
/* Liens du pied de page */
.app-footer__links a { display: inline-flex; align-items: center; min-height: 44px; } /* Zone tactile de 44 px */
/* Mention de droits */
.app-footer__legal { margin: var(--space-6) 0 0; font-size: var(--fs-sm); color: var(--color-on-dark-muted); } /* Petit texte atténué */
/* Écran large : présentation à gauche, liens à droite */
@media (min-width: 48em) { /* Point de rupture tablette */
  .app-footer__inner { grid-template-columns: 1fr auto; align-items: start; } /* Deux colonnes */
} /* Fin de la media query */
</style>
