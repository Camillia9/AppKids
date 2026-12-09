import { estVoyelle } from '../games/logique'

// Affiche un texte (ex. « ma ») lettre par lettre : consonnes en bleu, voyelles en rouge.
// Les chiffres et les signes (« 2 », « ? ») ne sont pas des lettres : ils gardent la couleur du texte.
// [...texte] découpe le texte en lettres : "ma" → ['m', 'a'].
// \p{L} = « n'importe quelle lettre » (avec ou sans accent).
const couleur = (c: string) => (!/\p{L}/u.test(c) ? undefined : estVoyelle(c) ? 'voyelle' : 'consonne')

export default function Lettres({ texte }: { texte: string }) {
  return (
    <>
      {[...texte].map((lettre, i) => (
        <span key={i} className={couleur(lettre)}>
          {lettre}
        </span>
      ))}
    </>
  )
}
