import { estVoyelle } from '../games/logique'

// Affiche un texte (ex. « ma ») lettre par lettre : consonnes en bleu, voyelles en rouge.
// [...texte] découpe le texte en lettres : "ma" → ['m', 'a'].
export default function Lettres({ texte }: { texte: string }) {
  return (
    <>
      {[...texte].map((lettre, i) => (
        <span key={i} className={estVoyelle(lettre) ? 'voyelle' : 'consonne'}>
          {lettre}
        </span>
      ))}
    </>
  )
}
