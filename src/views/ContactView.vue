<script setup>
// Import des outils de réactivité
import { reactive, computed, ref } from 'vue'
// Import du bouton réutilisable
import BaseButton from '@/components/BaseButton.vue'

// Valeurs saisies dans le formulaire
const form = reactive({ name: '', email: '', message: '' })
// Champs déjà visités (les erreurs ne s'affichent qu'après)
const touched = reactive({ name: false, email: false, message: false })
// Indique si le message a été « envoyé »
const sent = ref(false)

// Erreurs de validation, recalculées automatiquement
const errors = computed(() => ({
  // Le nom doit contenir au moins deux caractères
  name: form.name.trim().length < 2 ? 'Votre nom est requis.' : '',
  // L'e-mail doit avoir un format valide
  email: /^\S+@\S+\.\S+$/.test(form.email) ? '' : 'Adresse e-mail invalide.',
  // Le message doit contenir au moins dix caractères
  message: form.message.trim().length < 10 ? '10 caractères minimum.' : '',
}))
// Le formulaire est valide si aucune erreur n'existe
const isValid = computed(() => Object.values(errors.value).every((e) => !e))

// Envoi du formulaire
function submit() {
  // Marque tous les champs comme visités pour afficher toutes les erreurs
  Object.keys(touched).forEach((k) => (touched[k] = true))
  // Arrête si le formulaire est invalide
  if (!isValid.value) return
  // Simulation d'envoi : aucun back-end dans ce projet
  sent.value = true
}
</script>

<template>
  <!-- Conteneur centré de la page -->
  <div class="container section">
    <!-- Titre unique de la page -->
    <h1>Contact</h1>
    <!-- Phrase d'introduction -->
    <p class="lead">Une question sur un livre ou sur votre réservation ? Écrivez-nous.</p>
    <!-- Message de confirmation, annoncé aux lecteurs d'écran -->
    <p v-if="sent" class="notice notice--ok contact__sent" role="status">Merci, votre message a bien été envoyé.</p>
    <!-- Formulaire sans validation native du navigateur ; l'envoi appelle submit -->
    <form v-else class="contact__form" novalidate @submit.prevent="submit">
      <!-- Bloc du champ nom -->
      <div class="field">
        <!-- Libellé associé au champ -->
        <label for="name">Nom</label>
        <!-- Champ nom : visité à la perte du focus ; erreur annoncée via aria -->
        <input id="name" v-model="form.name" autocomplete="name" :aria-invalid="touched.name && !!errors.name" aria-describedby="name-err" @blur="touched.name = true" />
        <!-- Message d'erreur du nom -->
        <p v-if="touched.name && errors.name" id="name-err" class="field__error">{{ errors.name }}</p>
      </div>
      <!-- Bloc du champ e-mail -->
      <div class="field">
        <!-- Libellé associé au champ -->
        <label for="email">E-mail</label>
        <!-- Champ e-mail -->
        <input id="email" v-model="form.email" type="email" autocomplete="email" :aria-invalid="touched.email && !!errors.email" aria-describedby="email-err" @blur="touched.email = true" />
        <!-- Message d'erreur de l'e-mail -->
        <p v-if="touched.email && errors.email" id="email-err" class="field__error">{{ errors.email }}</p>
      </div>
      <!-- Bloc du champ message -->
      <div class="field">
        <!-- Libellé associé au champ -->
        <label for="message">Message</label>
        <!-- Zone de texte du message -->
        <textarea id="message" v-model="form.message" rows="5" :aria-invalid="touched.message && !!errors.message" aria-describedby="message-err" @blur="touched.message = true"></textarea>
        <!-- Message d'erreur du message -->
        <p v-if="touched.message && errors.message" id="message-err" class="field__error">{{ errors.message }}</p>
      </div>
      <!-- Bouton d'envoi -->
      <BaseButton type="submit">Envoyer</BaseButton>
    </form>
  </div>
</template>

<style scoped>
/* Formulaire et confirmation : largeur de lecture confortable */
.contact__form, .contact__sent { max-width: 36rem; } /* Lignes et champs pas trop larges */
</style>
