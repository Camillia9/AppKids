import { BONNES_PAR_MANCHE, type Progression } from '../games/logique'
import Icone from './Icone'

interface Props {
  progression: Progression
  sombre?: boolean // true sur fond bleu nuit (en-tête des jeux), false sur fond crème (cartes de l'île)
}

// Badge de niveau + jauge qui se remplit vers le niveau suivant.
export default function Jauge({ progression, sombre = false }: Props) {
  const { niveau, bonnes } = progression
  const restantes = BONNES_PAR_MANCHE - bonnes

  return (
    <span
      className={sombre ? 'jauge jauge--sombre' : 'jauge'}
      aria-label={`Niveau ${niveau}, encore ${restantes} bonnes réponses avant le niveau suivant`}
    >
      <span className="jauge__niveau">{niveau}</span>
      <span className="jauge__barre">
        <span className="jauge__rempli" style={{ width: `${(bonnes / BONNES_PAR_MANCHE) * 100}%` }} />
      </span>
      <Icone nom="nouveaute" taille={30} />
    </span>
  )
}
