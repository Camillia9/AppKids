import { Link } from 'react-router'
import { autocollants } from '../data/autocollants'
import { compterAutocollants } from '../utils/progression'
import { jouerSon } from '../utils/audio'
import Ciel from '../components/Ciel'
import Icone from '../components/Icone'
import Lettres from '../components/Lettres'
import Lumi from '../components/Lumi'

// /album : la collection d'autocollants.
// Les gagnés : l'animal + son nom (touché → le nom est dit). Les autres : une case « ? ».
export default function Album() {
  const nombre = Math.min(compterAutocollants(), autocollants.length)

  return (
    <main className="page page-album">
      <Ciel />

      <header className="page-album__entete">
        <Link to="/" className="btn-retour" aria-label="Retour à la carte">
          <Icone nom="retour" taille={28} />
        </Link>
        <h1 className="page-album__titre">
          <Icone nom="album" taille={40} />
          Mes autocollants
        </h1>
        <span className="compteur page-album__compteur">
          {nombre} / {autocollants.length}
        </span>
      </header>

      <Lumi message="Voici tes autocollants !" son="lumi-album" taille={100} />

      <ul className="album">
        {autocollants.map((a, i) =>
          i < nombre ? (
            <li key={a.id}>
              <button className="autocollant" onClick={() => jouerSon(`/sounds/animal-${a.id}.m4a`)}>
                <span className="autocollant__image" aria-hidden="true">{a.emoji}</span>
                <span className="autocollant__nom">
                  <Lettres texte={a.nom} />
                </span>
              </button>
            </li>
          ) : (
            <li key={a.id} className="autocollant autocollant--vide" aria-label="Autocollant à gagner">
              ?
            </li>
          ),
        )}
      </ul>
    </main>
  )
}
