import { useEffect, useMemo, useState } from 'react'
import { sons, audioUrl, type Niveau, type Son } from '../data/sons'
import { creerQuestion } from './logique'
import { jouerSon } from '../utils/audio'
import EnteteJeu from '../components/EnteteJeu'
import Icone from '../components/Icone'
import Lettres from '../components/Lettres'
import Lumi from '../components/Lumi'

interface Props {
  niveau: Niveau
}

export default function JeuDesSons({ niveau }: Props) {
  const sonsDuNiveau = useMemo(() => sons.filter((s) => s.niveau === niveau), [niveau])
  const [question, setQuestion] = useState(() => creerQuestion(sonsDuNiveau))
  const [gagne, setGagne] = useState(false)
  const [erreurId, setErreurId] = useState<string | null>(null)
  const [etoiles, setEtoiles] = useState(0)

  // Joue le son à chaque nouvelle question
  useEffect(() => {
    jouerSon(audioUrl(question.cible))
  }, [question])

  const repondre = (son: Son) => {
    if (gagne) return
    if (son.id === question.cible.id) {
      setGagne(true)
      setEtoiles((e) => e + 1)
      setTimeout(() => {
        setQuestion(creerQuestion(sonsDuNiveau, question.cible))
        setGagne(false)
      }, 1200)
    } else {
      setErreurId(son.id)
      setTimeout(() => {
        setErreurId(null)
        jouerSon(audioUrl(question.cible)) // on lui refait écouter, comme dans le jeu « m + a »
      }, 500)
    }
  }

  const classe = (son: Son) => {
    if (gagne && son.id === question.cible.id) return 'carte carte--juste'
    if (son.id === erreurId) return 'carte carte--erreur'
    return 'carte'
  }

  return (
    <main className="jeu">
      <EnteteJeu etoiles={etoiles} />

      {/* Lumi se tait pendant le jeu, et dit « Bravo ! » quand c'est gagné */}
      <div className="jeu__lumi">
        <Lumi
          taille={110}
          message={gagne ? 'Bravo !' : undefined}
          son={gagne ? 'lumi-bravo' : undefined}
        />
      </div>

      <button className="btn-ecouter" aria-label="Réécouter le son" onClick={() => jouerSon(audioUrl(question.cible))}>
        <Icone nom="ecouter" taille={80} />
      </button>

      <div className="choix">
        {question.choix.map((son) => (
          <button key={son.id} className={classe(son)} onClick={() => repondre(son)}>
            <Lettres texte={son.texte} />
          </button>
        ))}
      </div>
    </main>
  )
}