import Lumi from './Lumi'

interface Props {
  gagne: boolean       // l'enfant vient de trouver la bonne réponse
  nouveauSon: boolean  // … et ça lui a fait débloquer un nouveau son
  autocollant: boolean // … et gagner un autocollant (à chaque passage de niveau)
  delai?: number       // attendre avant de parler (ms) : L'intrus dit d'abord le nom de l'image
}

// Ce que dit Lumi pendant un jeu, selon ce qui vient de se passer.
function choisirParole({ gagne, nouveauSon, autocollant }: Omit<Props, 'delai'>) {
  if (!gagne) return {} // muette pendant le jeu
  if (autocollant && nouveauSon) return { message: 'Nouveau son !', son: 'lumi-autocollant-nouveau' } // « Bravo ! Un autocollant, et un nouveau son ! »
  if (autocollant) return { message: 'Un autocollant !', son: 'lumi-autocollant' } // « Bravo ! Tu gagnes un autocollant ! »
  if (nouveauSon) return { message: 'Nouveau son !', son: 'lumi-nouveau' } // (collection complète) « Bravo ! Voici un nouveau son ! »
  return { message: 'Bravo !', son: 'lumi-bravo' }
}

export default function LumiJeu(props: Props) {
  const parole = choisirParole(props)
  return (
    <div className="jeu__lumi">
      {/* {...parole} : « étale » l'objet en props → message="…" son="…" (ou rien) */}
      <Lumi taille={110} delai={props.delai} {...parole} />
    </div>
  )
}
