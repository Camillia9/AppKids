import { useEffect, useState } from 'react'
import { familles, imageDe } from '../data/familles'
import { creerQuestionIntrus } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'

const CONSIGNE = '/sounds/lumi-intrus.m4a' // « Lequel n'est pas comme les autres ? »
// Quand on trouve l'intrus, on entend d'abord son nom (« lapin ») : Lumi attend qu'il soit fini
// pour dire « Bravo ! » (le nom le plus long, « balle de baseball », dure 1,1 s).
const DELAI_LUMI = 1300

// 🐶🐱🐭🚗 → je touche celui qui n'est pas de la même famille.
// Plus haut : 5 images, et un intrus de la même grande famille (une carotte parmi des fruits).
export default function JeuIntrus({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId, { delaiLumi: DELAI_LUMI })
  const [question, setQuestion] = useState(() => creerQuestionIntrus(familles, partie.progression.niveau))

  // La consigne est dite UNE fois, en arrivant dans le jeu (la répéter à chaque question devient lassant).
  // [] = pas de dépendances : l'effet ne se lance qu'au premier affichage. Le bouton 🔊 permet de la réécouter.
  useEffect(() => {
    jouerSon(CONSIGNE)
  }, [])

  const repondre = (image: string) => {
    if (partie.gagne) return
    if (image !== question.intrus) {
      partie.mauvaiseReponse(image) // la carte tremble (sans répéter la consigne)
      return
    }
    jouerSon(`/sounds/nom-${imageDe(image)?.id}.m4a`) // « lapin ! »
    partie.bonneReponse((niveau) => setQuestion(creerQuestionIntrus(familles, niveau, question.famille)))
  }

  const classe = (image: string) => {
    if (partie.gagne && image === question.intrus) return 'carte carte--juste'
    if (image === partie.erreurId) return 'carte carte--erreur'
    return 'carte'
  }

  return (
    <CadreJeu
      etoiles={partie.etoiles}
      progression={partie.progression}
      gagne={partie.gagne}
      autocollant={partie.autocollant}
      onEcouter={() => jouerSon(CONSIGNE)}
      ecouterLabel="Réécouter la consigne"
      delaiLumi={DELAI_LUMI}
    >
      <div className="choix choix--intrus">
        {question.images.map((image) => (
          <button key={image} className={classe(image)} onClick={() => repondre(image)}>
            <span className="carte__image">{image}</span>
          </button>
        ))}
      </div>
    </CadreJeu>
  )
}
