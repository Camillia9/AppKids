import { useEffect, useMemo, useState } from 'react'
import { sons, audioUrl, type TypeSon, type Son } from '../data/sons'
import { ajouterBonneReponse, creerQuestion, sonsDuNiveau } from './logique'
import { jouerSon } from '../utils/audio'
import { useProgression } from '../utils/progression'
import EnteteJeu from '../components/EnteteJeu'
import Icone from '../components/Icone'
import Lettres from '../components/Lettres'
import Lumi from '../components/Lumi'

interface Props {
  jeuId: string // pour ranger la progression (ex. 'sons')
  type: TypeSon // quels sons on joue : 'voyelle' ou 'syllabe'
}

export default function JeuDesSons({ jeuId, type }: Props) {
  const [progression, setProgression] = useProgression(jeuId)

  // Tous les sons de ce type ; ceux du niveau actuel sont filtrés par sonsDuNiveau
  const sonsDuType = useMemo(() => sons.filter((s) => s.type === type), [type])

  const [question, setQuestion] = useState(() =>
    creerQuestion(sonsDuNiveau(sonsDuType, progression.niveau)),
  )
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
      // On calcule la nouvelle progression ICI, pour pouvoir s'en servir dans le setTimeout :
      // si l'enfant vient de passer un niveau, la prochaine question inclut déjà les nouveaux sons.
      const suivante = ajouterBonneReponse(progression)
      setProgression(suivante)
      setTimeout(() => {
        setQuestion(creerQuestion(sonsDuNiveau(sonsDuType, suivante.niveau), question.cible))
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
      <EnteteJeu etoiles={etoiles} progression={progression} />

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