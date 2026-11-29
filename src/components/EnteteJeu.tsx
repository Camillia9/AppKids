import { Link } from 'react-router'
import Icone from './Icone'

// L'en-tête commun aux jeux : retour à l'île + compteur d'étoiles.
export default function EnteteJeu({ etoiles }: { etoiles: number }) {
  return (
    <header className="entete">
      {/* ".." + relative="path" : on enlève le dernier morceau de l'URL → /lecture */}
      <Link to=".." relative="path" className="btn-retour" aria-label="Retour à l'île">
        <Icone nom="retour" taille={28} />
      </Link>

      <span className="compteur" aria-label={`${etoiles} étoiles`}>
        <Icone nom="etoile" taille={30} />
        {/* key={etoiles} : à chaque nouvelle étoile, React recrée ce <span>
            → l'animation CSS « rebondir » se rejoue */}
        <span key={etoiles} className="compteur__nombre">{etoiles}</span>
      </span>
    </header>
  )
}
