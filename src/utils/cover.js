// Remplace une couverture introuvable par l'image de secours
export function onCoverError(event) {
  // Récupère l'élément <img> concerné
  const img = event.target
  // Évite une boucle infinie si l'image de secours manque aussi
  if (!img.src.endsWith('placeholder.svg')) {
    // Affiche l'image de secours
    img.src = import.meta.env.BASE_URL + 'covers/placeholder.svg'
  }
}
