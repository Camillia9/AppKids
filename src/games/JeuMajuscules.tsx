import { useEffect, useState } from 'react'
import { creerQuestionMajuscule } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'

const CONSIGNE = '/sounds/lumi-majuscules.m4a' // « Trouve la même lettre ! »
const DELAI_LUMI = 900                         // on entend le nom de la lettre, puis Lumi félicite

// Je vois « A » → je touche « a » (et plus haut, l'inverse).
// Les lettres ne sont PAS colorées ici : la couleur (voyelle / consonne) donnerait la réponse.
export default function JeuMajuscules({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId, { delaiLumi: DELAI_LUMI })
  const [question, setQuestion] = useState(() => creerQuestionMajuscule(partie.progression.niveau))

  // Consigne dite une seule fois, en arrivant (voir JeuIntrus)
  useEffect(() => {
    jouerSon(CONSIGNE)
  }, [])

  const repondre = (choix: string) => {
    if (partie.gagne) return
    if (choix !== question.reponse) {
      partie.mauvaiseReponse(choix) // la carte tremble
      return
    }
    jouerSon(`/sounds/lettre-${question.lettre}.m4a`) // « a ! »
    partie.bonneReponse((niveau) => setQuestion(creerQuestionMajuscule(niveau, question.lettre)))
  }

  const classe = (choix: string) => {
    if (partie.gagne && choix === question.reponse) return 'carte carte--juste'
    if (choix === partie.erreurId) return 'carte carte--erreur'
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
      // la lettre modèle, en grand à côté du bouton écouter
      consigne={<span className="consigne-image consigne-image--lettre">{question.modele}</span>}
    >
      <div className="choix">
        {question.choix.map((choix) => (
          <button key={choix} className={classe(choix)} onClick={() => repondre(choix)}>
            {choix}
          </button>
        ))}
      </div>
    </CadreJeu>
  )
}
