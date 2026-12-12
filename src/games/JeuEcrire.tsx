import { useEffect, useState } from 'react'
import { sons, audioUrl } from '../data/sons'
import { creerQuestionEcrire, estBonneEcriture } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'
import Lettres from '../components/Lettres'

const mots = sons.filter((s) => s.type === 'mot')

// Des cases vides, une par syllabe : null = vide, sinon le numéro de la tuile posée dedans
const casesVides = (nombre: number): (number | null)[] => Array<number | null>(nombre).fill(null)

// J'entends « tomate » (et je vois 🍅) → je pose les syllabes dans l'ordre : to + ma + te.
export default function JeuEcrire({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId)
  const [question, setQuestion] = useState(() => creerQuestionEcrire(mots, partie.progression.niveau))
  const [cases, setCases] = useState(() => casesVides(question.syllabes.length))

  const ecouter = () => jouerSon(audioUrl(question.mot))

  // Le mot est dit à chaque nouvelle question
  useEffect(() => {
    jouerSon(audioUrl(question.mot))
  }, [question])

  const bloque = partie.gagne || partie.erreurId !== null

  // Toucher une tuile : elle va dans la 1re case vide. Toutes les cases pleines → on vérifie.
  const poser = (tuile: number) => {
    if (bloque) return
    const libre = cases.indexOf(null)
    if (libre < 0) return
    const nouvelles = cases.map((c, i) => (i === libre ? tuile : c))
    setCases(nouvelles)
    if (nouvelles.includes(null)) return

    const ecrit = nouvelles.map((t) => question.tuiles[t ?? 0])
    if (estBonneEcriture(question.syllabes, ecrit)) {
      partie.bonneReponse((niveau) => {
        const suivante = creerQuestionEcrire(mots, niveau, question.mot)
        setQuestion(suivante)
        setCases(casesVides(suivante.syllabes.length))
      })
    } else {
      // les cases tremblent, puis on les vide et on redit le mot
      partie.mauvaiseReponse('mot', () => {
        setCases(casesVides(question.syllabes.length))
        ecouter()
      })
    }
  }

  // Toucher une case remplie : on la vide (pour corriger)
  const vider = (position: number) => {
    if (bloque) return
    setCases(cases.map((c, i) => (i === position ? null : c)))
  }

  const classeCase = partie.gagne
    ? 'case case--syllabe case--juste'
    : partie.erreurId === 'mot'
      ? 'case case--syllabe case--erreur'
      : 'case case--syllabe'

  return (
    <CadreJeu
      etoiles={partie.etoiles}
      progression={partie.progression}
      gagne={partie.gagne}
      autocollant={partie.autocollant}
      onEcouter={ecouter}
      ecouterLabel="Réécouter le mot"
      // l'image du mot à écrire, à côté du bouton écouter
      consigne={<span className="consigne-image" aria-hidden="true">{question.mot.emoji}</span>}
    >
      <div className="cases">
        {cases.map((tuile, position) => (
          <button key={position} className={classeCase} onClick={() => vider(position)}>
            {tuile !== null && <Lettres texte={question.tuiles[tuile]} />}
          </button>
        ))}
      </div>

      <div className="rangee">
        {question.tuiles.map((syllabe, i) => (
          // Une tuile déjà posée reste à sa place mais devient invisible (le clavier ne bouge pas)
          <button
            key={i}
            className={cases.includes(i) ? 'lettre lettre--syllabe lettre--utilisee' : 'lettre lettre--syllabe'}
            disabled={bloque || cases.includes(i)}
            onClick={() => poser(i)}
          >
            <Lettres texte={syllabe} />
          </button>
        ))}
      </div>
    </CadreJeu>
  )
}
