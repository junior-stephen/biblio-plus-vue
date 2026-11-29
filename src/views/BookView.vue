<script setup>
// Import des outils de réactivité et du cycle de vie
import { ref, reactive, computed, onMounted } from 'vue'
// Import de l'accès au routeur (pour rediriger)
import { useRouter } from 'vue-router'
// Import du composable qui charge les livres
import { useBooks } from '@/composables/useBooks'
// Import du store des réservations
import { useReservationsStore } from '@/stores/reservations'
// Import du store des favoris
import { useFavoritesStore } from '@/stores/favorites'
// Import de la fonction qui remplace une couverture manquante
import { onCoverError } from '@/utils/cover'
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'
// Import de la fenêtre modale
import BaseModal from '@/components/BaseModal.vue'

// Propriété reçue de l'URL : l'identifiant du livre (texte)
const props = defineProps({ id: String })
// Accès au routeur
const router = useRouter()
// Accès au store des réservations
const reservations = useReservationsStore()
// Accès au store des favoris
const favorites = useFavoritesStore()
// Récupère les livres et les états de chargement / erreur
const { books, loading, error, load } = useBooks()
// Modale ouverte ou fermée
const open = ref(false)
// Message de confirmation affiché après une réservation
const confirmed = ref(false)
// Données du formulaire de réservation
const form = reactive({ name: '', email: '', pickup: '' })
// Champs déjà visités (pour n'afficher les erreurs qu'ensuite)
const touched = reactive({ name: false, email: false, pickup: false })
// Date du jour au format AAAA-MM-JJ : on ne peut pas retirer un livre dans le passé
const today = new Date().toISOString().slice(0, 10)

// Retrouve le livre dont l'identifiant correspond à l'URL
const book = computed(() => books.value.find((b) => b.id === Number(props.id)))
// Erreurs de validation calculées à partir du formulaire
const errors = computed(() => ({
  // Le nom doit contenir au moins deux caractères
  name: form.name.trim().length < 2 ? 'Votre nom est requis.' : '',
  // L'adresse e-mail doit avoir un format valide
  email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Adresse e-mail invalide.',
  // La date de retrait est obligatoire et ne peut pas être passée
  pickup: !form.pickup ? 'Choisissez une date de retrait.' : form.pickup < today ? 'Choisissez une date à venir.' : '',
}))
// Le formulaire est valide si aucune erreur n'est présente
const isValid = computed(() => Object.values(errors.value).every((e) => !e))

// Charge les livres puis vérifie que le livre existe
async function init() {
  // Attend la fin du chargement des livres
  await load()
  // Si le chargement a réussi mais que le livre n'existe pas, redirige vers la page 404
  if (!error.value && !book.value) router.replace({ name: 'not-found' })
}
// Au chargement de la page
onMounted(init)

// Envoi du formulaire de réservation
function submit() {
  // Marque tous les champs comme visités pour afficher les erreurs
  Object.keys(touched).forEach((k) => (touched[k] = true))
  // Arrête si le formulaire est invalide
  if (!isValid.value) return
  // Enregistre la réservation dans le store
  reservations.add({ bookId: book.value.id, name: form.name, email: form.email, pickup: form.pickup })
  // Affiche le message de confirmation
  confirmed.value = true
  // Ferme la modale
  open.value = false
}
</script>

<template>
  <!-- Conteneur centré de la page -->
  <div class="container section">
    <!-- État : chargement -->
    <p v-if="loading" role="status">Chargement du livre…</p>
    <!-- État : erreur, avec bouton pour réessayer -->
    <div v-else-if="error" role="alert">
      <!-- Message d'erreur compréhensible -->
      <p>Ce livre ne s’est pas chargé. Vérifiez votre connexion, puis réessayez.</p>
      <!-- Bouton de nouvel essai -->
      <BaseButton @click="init">Réessayer</BaseButton>
    </div>
    <!-- État : livre trouvé -->
    <article v-else-if="book" class="book">
      <!-- Lien de retour vers le catalogue, placé avant le contenu -->
      <p class="book__back"><RouterLink to="/catalogue">← Retour au catalogue</RouterLink></p>
      <!-- Disposition : couverture à gauche, informations à droite sur grand écran -->
      <div class="book__layout">
        <!-- Couverture posée comme un livre : ombre et reflet de la tranche -->
        <div class="book__cover">
          <!-- Image : dimensions fixées, texte alternatif pertinent, image de secours -->
          <img class="book__img" :src="book.cover" width="200" height="300" :alt="'Couverture de ' + book.title" @error="onCoverError" />
        </div>
        <!-- Informations du livre -->
        <div class="book__info">
          <!-- Catégorie du livre -->
          <p class="book__category">{{ book.category }}</p>
          <!-- Titre du livre -->
          <h1>{{ book.title }}</h1>
          <!-- Auteur et année -->
          <p class="book__meta">{{ book.author }} · {{ book.year }}</p>
          <!-- Résumé -->
          <p class="book__summary">{{ book.summary }}</p>
          <!-- Disponibilité : la classe --off s'ajoute si le livre est emprunté -->
          <p class="book__status" :class="{ 'book__status--off': !book.available }">{{ book.available ? 'Disponible' : 'Emprunté' }}</p>
          <!-- Message de confirmation, annoncé aux lecteurs d'écran -->
          <p v-if="confirmed" class="notice notice--ok" role="status">Merci, votre réservation est enregistrée.</p>
          <!-- Actions : réserver et ajouter aux favoris -->
          <div class="book__actions">
            <!-- Bouton de réservation, désactivé si le livre n'est pas disponible -->
            <BaseButton :disabled="!book.available" @click="open = true">Réserver</BaseButton>
            <!-- Bouton favori : aria-pressed indique l'état, le libellé reste fixe -->
            <BaseButton variant="ghost" :aria-pressed="favorites.has(book.id)" @click="favorites.toggle(book.id)">
              {{ favorites.has(book.id) ? 'Retirer des favoris' : 'Ajouter aux favoris' }}
            </BaseButton>
          </div>
        </div>
      </div>
      <!-- Modale contenant le formulaire de réservation -->
      <BaseModal :open="open" title="Réserver ce livre" @close="open = false">
        <!-- Formulaire sans validation native ; l'envoi appelle submit -->
        <form novalidate @submit.prevent="submit">
          <!-- Champ nom -->
          <div class="field">
            <!-- Libellé associé au champ -->
            <label for="r-name">Nom</label>
            <!-- Champ nom : erreur annoncée via aria-invalid et aria-describedby -->
            <input id="r-name" v-model="form.name" autocomplete="name" :aria-invalid="touched.name && !!errors.name" aria-describedby="r-name-err" @blur="touched.name = true" />
            <!-- Message d'erreur du nom -->
            <p v-if="touched.name && errors.name" id="r-name-err" class="field__error">{{ errors.name }}</p>
          </div>
          <!-- Champ e-mail -->
          <div class="field">
            <!-- Libellé associé au champ -->
            <label for="r-email">E-mail</label>
            <!-- Champ e-mail -->
            <input id="r-email" v-model="form.email" type="email" autocomplete="email" :aria-invalid="touched.email && !!errors.email" aria-describedby="r-email-err" @blur="touched.email = true" />
            <!-- Message d'erreur de l'e-mail -->
            <p v-if="touched.email && errors.email" id="r-email-err" class="field__error">{{ errors.email }}</p>
          </div>
          <!-- Champ date de retrait -->
          <div class="field">
            <!-- Libellé associé au champ -->
            <label for="r-pickup">Date de retrait</label>
            <!-- Champ date : les dates passées sont refusées -->
            <input id="r-pickup" v-model="form.pickup" type="date" :min="today" :aria-invalid="touched.pickup && !!errors.pickup" aria-describedby="r-pickup-err" @blur="touched.pickup = true" />
            <!-- Message d'erreur de la date -->
            <p v-if="touched.pickup && errors.pickup" id="r-pickup-err" class="field__error">{{ errors.pickup }}</p>
          </div>
          <!-- Bouton de validation du formulaire -->
          <BaseButton type="submit">Confirmer</BaseButton>
        </form>
      </BaseModal>
    </article>
  </div>
</template>

<style scoped>
/* Lien de retour au-dessus du contenu */
.book__back { margin-bottom: var(--space-6); } /* Espace sous le lien */
/* Disposition mobile : une seule colonne */
.book__layout { display: grid; gap: var(--space-8); } /* Couverture puis texte */
/* Couverture : ombre portée et reflet de la tranche */
.book__cover { position: relative; width: 12rem; border-radius: var(--radius-cover); box-shadow: var(--shadow-cover); } /* Livre posé */
/* Reflet de la tranche par-dessus l'image */
.book__cover::after { content: ''; position: absolute; inset: 0; pointer-events: none; background: var(--spine); border-radius: var(--radius-cover); } /* Dégradé sur le bord gauche */
/* Image de couverture au format 2:3 */
.book__img { width: 100%; aspect-ratio: 2 / 3; object-fit: cover; border-radius: var(--radius-cover); } /* Proportions d'un livre */
/* Catégorie en petit texte atténué */
.book__category { margin-bottom: var(--space-2); font-size: var(--fs-sm); font-weight: 600; color: var(--color-muted); text-transform: uppercase; letter-spacing: 0.06em; } /* Étiquette discrète */
/* Titre du livre : plus petit qu'un titre de page d'accueil */
.book__info h1 { font-size: var(--fs-xl); } /* Taille de niveau 2 */
/* Auteur et année */
.book__meta { color: var(--color-muted); } /* Texte atténué */
/* Résumé : lignes courtes pour la lecture */
.book__summary { max-width: 38rem; font-size: var(--fs-lg); } /* Texte plus grand */
/* Statut : pastille de couleur suivie du texte */
.book__status { display: flex; align-items: center; gap: var(--space-2); font-weight: 600; color: var(--color-ok); } /* Vert par défaut */
.book__status::before { content: ''; width: 0.6rem; height: 0.6rem; background: currentColor; border-radius: 50%; } /* Pastille ronde */
/* Statut « emprunté » en rouge */
.book__status--off { color: var(--color-danger); } /* Rouge issu des tokens */
/* Boutons côte à côte, à la ligne si l'écran est étroit */
.book__actions { display: flex; flex-wrap: wrap; gap: var(--space-4); } /* Alignement */
/* Tablette et plus : couverture et texte côte à côte */
@media (min-width: 48em) { /* Point de rupture tablette */
  .book__layout { grid-template-columns: 14rem 1fr; gap: var(--space-12); align-items: start; } /* Deux colonnes */
  .book__cover { width: 100%; } /* La couverture remplit sa colonne */
} /* Fin de la media query */
</style>
