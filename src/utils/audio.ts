const lecteur = new Audio()

// Son que le navigateur a refusé de jouer (pas encore de toucher sur la page).
// Ex. : on recharge /lecture/sons → le jeu veut dire « o » tout de suite → refusé.
let sonEnAttente: string | null = null

export function jouerSon(url: string) {
  lecteur.muted = false
  lecteur.src = url
  lecteur
    .play()
    .then(() => {
      sonEnAttente = null
    })
    .catch((erreur: unknown) => {
      // NotAllowedError = « bloqué tant que l'utilisateur n'a pas touché l'écran ».
      // (Les autres erreurs, ex. un son coupé par le suivant, on les ignore.)
      if (erreur instanceof DOMException && erreur.name === 'NotAllowedError') {
        sonEnAttente = url
      }
    })
}

function debloquerAudio() {
  // Un jeu attendait de dire son son → on le joue maintenant (ça débloque aussi le lecteur).
  if (sonEnAttente) {
    jouerSon(sonEnAttente)
    return
  }
  // Sinon on joue un son en muet, juste pour débloquer le lecteur.
  lecteur.muted = true
  lecteur.src = '/sounds/a.m4a'
  lecteur.play().catch(() => {})
}

// Avec les URL, l'enfant peut arriver directement sur un jeu (rechargement,
// raccourci sur l'écran d'accueil…) sans passer par un bouton qui débloque le son.
// On débloque donc au tout premier toucher, où qu'il soit sur la page.
// "pointerup" (et pas "pointerdown") : c'est à la fin du toucher que Safari
// considère qu'il y a eu une vraie action de l'utilisateur.
export function debloquerAuPremierToucher() {
  document.addEventListener('pointerup', debloquerAudio, { once: true })
}
