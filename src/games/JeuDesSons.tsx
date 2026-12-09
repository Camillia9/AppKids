import { useEffect, useMemo, useState } from 'react'
import { sons, audioUrl, type TypeSon, type Son } from '../data/sons'
import { ajouterBonneReponse, creerQuestion, nouveauxSons, sonsDuNiveau } from './logique'
import { jouerSon } from '../utils/audio'
import { useProgression } from '../utils/progression'
import EnteteJeu from '../components/EnteteJeu'
import Icone from '../components/Icone'
import Lettres from '../components/Lettres'
import LumiJeu from '../components/LumiJeu'

// Attente avant la question suivante (ms). Plus long quand Lumi annonce un nouveau son (≈ 2 s).
const PAUSE = 1200
const PAUSE_NOUVEAU_SON = 2600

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
      // Niveau suivant avec des nouveaux sons ? La prochaine question portera sur l'un d'eux.
      const nouveaux = suivante.niveau > progression.niveau ? nouveauxSons(sonsDuType, suivante.niveau) : []
      setTimeout(() => {
        const sonsPossibles = sonsDuNiveau(sonsDuType, suivante.niveau)
        const parmi = nouveaux.length > 0 ? nouveaux : sonsPossibles
        setQuestion(creerQuestion(sonsPossibles, question.cible, parmi))
        setGagne(false)
      }, nouveaux.length > 0 ? PAUSE_NOUVEAU_SON : PAUSE)
    } else {
      setErreurId(son.id)
      setTimeout(() => {
        setErreurId(null)
        jouerSon(audioUrl(question.cible)) // on lui refait écouter, comme dans le jeu « m + a »
      }, 500)
    }
  }

  // On vient de passer un niveau (compteur revenu à 0) qui apporte des nouveaux sons ?
  const nouveauSon = gagne && progression.bonnes === 0 && nouveauxSons(sonsDuType, progression.niveau).length > 0

  const classe = (son: Son) => {
    const base = son.emoji ? 'carte carte--mot' : 'carte' // une carte avec image est plus grande
    if (gagne && son.id === question.cible.id) return `${base} carte--juste`
    if (son.id === erreurId) return `${base} carte--erreur`
    return base
  }

  return (
    <main className="jeu">
      <EnteteJeu etoiles={etoiles} progression={progression} />

      <LumiJeu gagne={gagne} nouveauSon={nouveauSon} />

      <button className="btn-ecouter" aria-label="Réécouter le son" onClick={() => jouerSon(audioUrl(question.cible))}>
        <Icone nom="ecouter" taille={80} />
      </button>

      <div className="choix">
        {question.choix.map((son) => (
          <button key={son.id} className={classe(son)} onClick={() => repondre(son)}>
            {/* les mots ont une image (emoji) au-dessus du mot écrit */}
            {son.emoji && <span className="carte__image" aria-hidden="true">{son.emoji}</span>}
            {/* le <span> regroupe les lettres : sinon chacune serait un élément de la colonne */}
            <span>
              <Lettres texte={son.texte} />
            </span>
          </button>
        ))}
      </div>
    </main>
  )
}