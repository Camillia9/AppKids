import { useEffect, useMemo, useState } from 'react'
import { sons, audioUrl, type TypeSon, type Son } from '../data/sons'
import { creerQuestion, nouveauxSons, reglesLecture, sonsDuNiveau } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'
import Lettres from '../components/Lettres'

interface Props {
  jeuId: string // pour ranger la progression (ex. 'sons')
  type: TypeSon // quels sons on joue : 'voyelle', 'syllabe' ou 'mot'
}

// J'entends un son → je touche la bonne carte parmi 3.
export default function JeuDesSons({ jeuId, type }: Props) {
  const partie = usePartie(jeuId)

  // Tous les sons de ce type ; ceux du niveau actuel sont filtrés par sonsDuNiveau
  const sonsDuType = useMemo(() => sons.filter((s) => s.type === type), [type])

  const [question, setQuestion] = useState(() => {
    const { niveau } = partie.progression
    return creerQuestion(sonsDuNiveau(sonsDuType, niveau), reglesLecture(niveau))
  })

  const ecouter = () => jouerSon(audioUrl(question.cible))

  // Joue le son à chaque nouvelle question
  useEffect(() => {
    jouerSon(audioUrl(question.cible))
  }, [question])

  const repondre = (son: Son) => {
    if (partie.gagne) return
    if (son.id !== question.cible.id) {
      partie.mauvaiseReponse(son.id, ecouter) // la carte tremble, puis on refait écouter
      return
    }
    partie.bonneReponse((niveau, passeNiveau) => {
      // Passage de niveau avec des nouveaux sons ? La question suivante porte sur l'un d'eux.
      const nouveaux = passeNiveau ? nouveauxSons(sonsDuType, niveau) : []
      const sonsPossibles = sonsDuNiveau(sonsDuType, niveau)
      setQuestion(
        creerQuestion(sonsPossibles, {
          precedente: question.cible,
          parmi: nouveaux.length > 0 ? nouveaux : sonsPossibles,
          ...reglesLecture(niveau), // 4 cartes et réponses proches aux niveaux élevés
        }),
      )
    })
  }

  // Le niveau qu'on vient de passer apporte-t-il des nouveaux sons ? (pour ce que dit Lumi)
  const nouveauSon = partie.passeNiveau && nouveauxSons(sonsDuType, partie.progression.niveau).length > 0

  const classe = (son: Son) => {
    const base = son.emoji ? 'carte carte--mot' : 'carte' // une carte avec image est plus grande
    if (partie.gagne && son.id === question.cible.id) return `${base} carte--juste`
    if (son.id === partie.erreurId) return `${base} carte--erreur`
    return base
  }

  return (
    <CadreJeu
      etoiles={partie.etoiles}
      progression={partie.progression}
      gagne={partie.gagne}
      nouveauSon={nouveauSon}
      autocollant={partie.autocollant}
      onEcouter={ecouter}
      ecouterLabel="Réécouter le son"
    >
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
    </CadreJeu>
  )
}
