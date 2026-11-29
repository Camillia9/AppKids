import Lumi from './Lumi'

interface Props {
  gagne: boolean      // l'enfant vient de trouver la bonne réponse
  nouveauSon: boolean // … et ça lui a fait débloquer un nouveau son
}

// Lumi pendant un jeu : muette, puis « Bravo ! » quand c'est gagné,
// ou « Nouveau son ! » quand un niveau débloque un son.
export default function LumiJeu({ gagne, nouveauSon }: Props) {
  const parole = !gagne
    ? {}
    : nouveauSon
      ? { message: 'Nouveau son !', son: 'lumi-nouveau' } // « Bravo ! Voici un nouveau son ! »
      : { message: 'Bravo !', son: 'lumi-bravo' }

  return (
    <div className="jeu__lumi">
      {/* {...parole} : « étale » l'objet en props → message="…" son="…" (ou rien) */}
      <Lumi taille={110} {...parole} />
    </div>
  )
}
