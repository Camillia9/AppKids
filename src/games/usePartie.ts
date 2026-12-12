import { useState } from 'react'
import { autocollants } from '../data/autocollants'
import { compterAutocollants, useProgression } from '../utils/progression'
import { ajouterBonneReponse, dernierAutocollant } from './logique'

// Attente avant la question suivante (ms).
// Plus long au passage de niveau : on montre l'autocollant et Lumi parle (jusqu'à ≈ 2,7 s).
const PAUSE = 1200
const PAUSE_NIVEAU = 3200
const PAUSE_ERREUR = 500 // le temps que la carte tremble

// Hook maison : tout ce qui est COMMUN aux jeux « je touche la bonne réponse »
// (étoiles, progression, pauses, autocollant). Chaque jeu ne garde que ce qui lui est propre :
// sa question, et comment fabriquer la suivante.
// delaiLumi : si le jeu joue un son à la bonne réponse (L'intrus dit le nom de l'image),
// Lumi attend avant de parler, et la pause s'allonge d'autant pour que rien ne soit coupé.
export function usePartie(jeuId: string, { delaiLumi = 0 } = {}) {
  const [progression, setProgression] = useProgression(jeuId)
  const [gagne, setGagne] = useState(false)
  const [erreurId, setErreurId] = useState<string | null>(null)
  const [etoiles, setEtoiles] = useState(0)

  // Bonne réponse. `questionSuivante` est une fonction donnée par le jeu : on l'appelle après la pause,
  // avec le NOUVEAU niveau (au cas où il vient de changer), pour qu'il prépare sa question suivante.
  const bonneReponse = (questionSuivante: (niveau: number, passeNiveau: boolean) => void) => {
    setGagne(true)
    setEtoiles((e) => e + 1)
    const suivante = ajouterBonneReponse(progression)
    setProgression(suivante)
    const passe = suivante.niveau > progression.niveau
    setTimeout(() => {
      questionSuivante(suivante.niveau, passe)
      setGagne(false)
    }, (passe ? PAUSE_NIVEAU : PAUSE) + delaiLumi)
  }

  // Mauvaise réponse : la carte `id` tremble, puis `ensuite` (ex. refaire écouter la consigne).
  const mauvaiseReponse = (id: string, ensuite?: () => void) => {
    setErreurId(id)
    setTimeout(() => {
      setErreurId(null)
      ensuite?.()
    }, PAUSE_ERREUR)
  }

  // On vient de passer un niveau ? (gagné, et compteur revenu à 0) → quel autocollant ?
  const passeNiveau = gagne && progression.bonnes === 0
  const autocollant = passeNiveau ? dernierAutocollant(autocollants, compterAutocollants(jeuId, progression)) : null

  return { progression, gagne, erreurId, etoiles, passeNiveau, autocollant, bonneReponse, mauvaiseReponse }
}
