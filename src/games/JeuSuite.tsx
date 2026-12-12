import { useEffect, useState } from 'react'
import { creerSuite, reglesSuite } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'

// Les images des suites (des emoji simples, sans variante, pour qu'ils s'affichent partout pareil)
const IMAGES = ['🍎', '🍌', '🍇', '🍓', '🐞', '🌸', '🚗', '⚽']
const CONSIGNE = '/sounds/lumi-suite.m4a' // « Qu'est-ce qui vient après ? »

// Une nouvelle suite adaptée au niveau : un motif au hasard parmi ceux du niveau
function nouvelleSuite(niveau: number) {
  const { motifs, trouAuMilieu } = reglesSuite(niveau)
  const motif = motifs[Math.floor(Math.random() * motifs.length)]
  return creerSuite(motif, IMAGES, trouAuMilieu)
}

// 🍎🍌🍎🍌🍎 ? → je touche l'image qui manque, parmi 3. Le motif se complique avec le niveau,
// et à partir du niveau 4 la case « ? » peut être au milieu.
export default function JeuSuite({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId)
  const [question, setQuestion] = useState(() => nouvelleSuite(partie.progression.niveau))

  // La consigne est dite UNE fois, en arrivant dans le jeu (la répéter à chaque question devient lassant).
  // [] = pas de dépendances : l'effet ne se lance qu'au premier affichage. Le bouton 🔊 permet de la réécouter.
  useEffect(() => {
    jouerSon(CONSIGNE)
  }, [])

  const repondre = (image: string) => {
    if (partie.gagne) return
    if (image !== question.reponse) {
      partie.mauvaiseReponse(image) // la carte tremble (sans répéter la consigne)
      return
    }
    partie.bonneReponse((niveau) => setQuestion(nouvelleSuite(niveau)))
  }

  const classe = (image: string) => {
    if (partie.gagne && image === question.reponse) return 'carte carte--juste'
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
    >
      <div className="suite" aria-label="La suite">
        {question.cases.map((image, i) =>
          image !== null ? (
            <span key={i} className="suite__case">{image}</span>
          ) : (
            // la case « ? » : une fois gagné, elle montre la bonne réponse
            <span key={i} className={partie.gagne ? 'suite__case suite__case--juste' : 'suite__case suite__case--question'}>
              {partie.gagne ? question.reponse : '?'}
            </span>
          ),
        )}
      </div>

      <div className="choix">
        {question.choix.map((image) => (
          <button key={image} className={classe(image)} onClick={() => repondre(image)}>
            <span className="carte__image">{image}</span>
          </button>
        ))}
      </div>
    </CadreJeu>
  )
}
