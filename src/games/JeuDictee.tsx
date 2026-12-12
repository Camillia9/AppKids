import { useEffect, useState } from 'react'
import { sons, audioUrl } from '../data/sons'
import { creerQuestionDictee, estBonneDictee } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'
import Lettres from '../components/Lettres'

const CONSIGNE = '/sounds/lumi-dictee.m4a' // « Écris ce que tu entends ! » (1,2 s)
const APRES_CONSIGNE = 1600                 // au tout premier mot : la consigne, puis le mot

const casesVides = (nombre: number): (string | null)[] => Array<string | null>(nombre).fill(null)

// J'entends « lama » (et je vois 🦙) → je l'écris lettre par lettre sur le clavier.
export default function JeuDictee({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId)
  const [question, setQuestion] = useState(() => creerQuestionDictee(sons, partie.progression.niveau))
  const [cases, setCases] = useState(() => casesVides([...question.son.texte].length))
  const [numero, setNumero] = useState(0) // combien de mots déjà écrits (0 = le tout premier)

  const ecouter = () => jouerSon(audioUrl(question.son))

  // À chaque nouveau mot, on l'entend. Pour le tout premier, Lumi dit d'abord la consigne.
  useEffect(() => {
    if (numero > 0) {
      jouerSon(audioUrl(question.son))
      return
    }
    jouerSon(CONSIGNE)
    const minuteur = setTimeout(() => jouerSon(audioUrl(question.son)), APRES_CONSIGNE)
    return () => clearTimeout(minuteur)
  }, [question, numero])

  const bloque = partie.gagne || partie.erreurId !== null

  // Toucher une lettre : elle va dans la 1re case vide (une touche peut servir plusieurs fois : « pomme »)
  const taper = (lettre: string) => {
    if (bloque) return
    const libre = cases.indexOf(null)
    if (libre < 0) return
    const nouvelles = cases.map((c, i) => (i === libre ? lettre : c))
    setCases(nouvelles)
    if (nouvelles.includes(null)) return

    if (estBonneDictee(question.son.texte, nouvelles.map((c) => c ?? ''))) {
      partie.bonneReponse((niveau) => {
        const suivante = creerQuestionDictee(sons, niveau, question.son)
        setQuestion(suivante)
        setCases(casesVides([...suivante.son.texte].length))
        setNumero((n) => n + 1)
      })
    } else {
      // les cases tremblent, puis on les vide et on redit le mot
      partie.mauvaiseReponse('mot', () => {
        setCases(casesVides(cases.length))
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
    ? 'case case--lettre case--juste'
    : partie.erreurId === 'mot'
      ? 'case case--lettre case--erreur'
      : 'case case--lettre'

  return (
    <CadreJeu
      etoiles={partie.etoiles}
      progression={partie.progression}
      gagne={partie.gagne}
      autocollant={partie.autocollant}
      onEcouter={ecouter}
      ecouterLabel="Réécouter le mot"
      // les mots ont une image ; les syllabes (niveau 1) n'en ont pas
      consigne={question.son.emoji && <span className="consigne-image" aria-hidden="true">{question.son.emoji}</span>}
    >
      <div className="cases">
        {cases.map((lettre, position) => (
          <button key={position} className={classeCase} onClick={() => vider(position)}>
            {lettre && <Lettres texte={lettre} />}
          </button>
        ))}
      </div>

      <div className="rangee">
        {question.touches.map((lettre) => (
          <button key={lettre} className="lettre lettre--syllabe" disabled={bloque} onClick={() => taper(lettre)}>
            <Lettres texte={lettre} />
          </button>
        ))}
      </div>
    </CadreJeu>
  )
}
