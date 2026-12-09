import { useEffect, useState } from 'react'
import { creerQuestionCompter } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'

// Les objets à compter, et le nom de la question dite par Lumi : /sounds/combien-<id>.m4a
const OBJETS = [
  { image: '🐟', id: 'poisson' },    // « Combien de poissons ? »
  { image: '🍎', id: 'pomme' },
  { image: '⭐', id: 'etoile' },
  { image: '🐞', id: 'coccinelle' },
  { image: '🌸', id: 'fleur' },
  { image: '🎈', id: 'ballon' },
  { image: '🐥', id: 'poussin' },
  { image: '🍓', id: 'fraise' },
]
const IMAGES = OBJETS.map((o) => o.image)
const questionUrl = (image: string) => `/sounds/combien-${OBJETS.find((o) => o.image === image)?.id}.m4a`
const nombreUrl = (n: number) => `/sounds/nombre-${n}.m4a` // « un », « deux »… « vingt »

// « Combien de poissons ? » → je touche le bon nombre. Plus haut, les poissons sont mélangés
// avec d'autres objets à ne pas compter. Toucher un poisson le compte à voix haute.
export default function JeuCompter({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId)
  const [question, setQuestion] = useState(() => creerQuestionCompter(partie.progression.niveau, IMAGES))
  // Les objets déjà comptés, dans l'ordre où l'enfant les a touchés (leurs positions)
  const [comptes, setComptes] = useState<number[]>([])

  const consigne = () => jouerSon(questionUrl(question.cible))

  useEffect(() => {
    jouerSon(questionUrl(question.cible))
  }, [question])

  // Toucher un objet : il reçoit le numéro suivant (« un », « deux »…). Déjà compté : on redit son numéro.
  const compter = (position: number) => {
    const deja = comptes.indexOf(position)
    if (deja >= 0) {
      jouerSon(nombreUrl(deja + 1))
      return
    }
    setComptes([...comptes, position])
    jouerSon(nombreUrl(comptes.length + 1))
  }

  const repondre = (n: number) => {
    if (partie.gagne) return
    if (n !== question.nombre) {
      partie.mauvaiseReponse(String(n), consigne)
      return
    }
    partie.bonneReponse((niveau) => {
      setQuestion(creerQuestionCompter(niveau, IMAGES, question.nombre))
      setComptes([])
    })
  }

  const classe = (n: number) => {
    if (partie.gagne && n === question.nombre) return 'carte carte--juste'
    if (String(n) === partie.erreurId) return 'carte carte--erreur'
    return 'carte'
  }

  return (
    <CadreJeu
      etoiles={partie.etoiles}
      progression={partie.progression}
      gagne={partie.gagne}
      autocollant={partie.autocollant}
      onEcouter={consigne}
      ecouterLabel="Réécouter la question"
      // ce qu'il faut compter, en image (l'enfant ne lit pas « Combien de poissons ? »)
      consigne={<span className="consigne-image" aria-hidden="true">{question.cible} ?</span>}
    >
      {/* beaucoup d'objets → on les affiche plus petits pour que tout tienne */}
      <div className={question.objets.length > 12 ? 'objets objets--serres' : 'objets'}>
        {question.objets.map((image, position) => {
          // Seuls les objets à compter réagissent au toucher ; les autres sont juste là pour brouiller
          if (image !== question.cible) {
            return <span key={position} className="objet" aria-hidden="true">{image}</span>
          }
          const numero = comptes.indexOf(position) + 1 // 0 = pas encore compté
          return (
            <button
              key={position}
              className={numero ? 'objet objet--compte' : 'objet'}
              aria-label={numero ? `Objet numéro ${numero}` : 'Compter cet objet'}
              onClick={() => compter(position)}
            >
              {image}
              {numero > 0 && <span className="objet__numero">{numero}</span>}
            </button>
          )
        })}
      </div>

      <div className="choix">
        {question.choix.map((n) => (
          <button key={n} className={`${classe(n)} carte--nombre`} onClick={() => repondre(n)}>
            {n}
          </button>
        ))}
      </div>
    </CadreJeu>
  )
}
