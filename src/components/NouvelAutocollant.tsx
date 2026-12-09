import type { Autocollant } from '../data/autocollants'

// L'autocollant qu'on vient de gagner, qui apparaît en grand par-dessus le jeu.
// pointer-events: none (en CSS) : il ne bloque pas les touchers.
export default function NouvelAutocollant({ autocollant }: { autocollant: Autocollant }) {
  return (
    <div className="nouvel-autocollant" role="img" aria-label={`Nouvel autocollant : ${autocollant.nom}`}>
      <span className="nouvel-autocollant__image">{autocollant.emoji}</span>
    </div>
  )
}
