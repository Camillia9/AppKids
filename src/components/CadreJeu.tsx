import type { ReactNode } from 'react'
import type { Autocollant } from '../data/autocollants'
import type { Progression } from '../games/logique'
import EnteteJeu from './EnteteJeu'
import Icone from './Icone'
import LumiJeu from './LumiJeu'
import NouvelAutocollant from './NouvelAutocollant'

interface Props {
  etoiles: number
  progression: Progression
  gagne: boolean
  nouveauSon?: boolean
  autocollant: Autocollant | null
  onEcouter: () => void   // le gros bouton jaune : réécouter le son ou la consigne
  ecouterLabel: string
  consigne?: ReactNode    // facultatif : une consigne en image à côté du bouton (ex. « 🐟 ? »)
  delaiLumi?: number      // facultatif : Lumi attend avant de féliciter (ms)
  children: ReactNode     // ce qui est propre au jeu (les cartes, la suite, les objets…)
}

// L'écran commun à tous les jeux : en-tête, Lumi, gros bouton écouter, autocollant gagné.
// Le jeu met son contenu au milieu, comme on met du texte entre deux balises : <CadreJeu>…</CadreJeu>
export default function CadreJeu(props: Props) {
  const { etoiles, progression, gagne, nouveauSon = false, autocollant, onEcouter, ecouterLabel, consigne, delaiLumi, children } = props
  return (
    <main className="jeu">
      <EnteteJeu etoiles={etoiles} progression={progression} />

      <LumiJeu gagne={gagne} nouveauSon={nouveauSon} autocollant={autocollant !== null} delai={delaiLumi} />

      <div className="jeu__consigne">
        <button className="btn-ecouter" aria-label={ecouterLabel} onClick={onEcouter}>
          <Icone nom="ecouter" taille={80} />
        </button>
        {consigne}
      </div>

      {children}

      {autocollant && <NouvelAutocollant autocollant={autocollant} />}
    </main>
  )
}
