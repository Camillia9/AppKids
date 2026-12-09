import { Link } from 'react-router'
import { categories } from '../data/jeux'
import Ciel from '../components/Ciel'
import Icone from '../components/Icone'
import Lumi from '../components/Lumi'
import { autocollants } from '../data/autocollants'
import { compterAutocollants } from '../utils/progression'

// Où poser chaque île, dans l'ordre du catalogue.
// Coordonnées du centre de l'île sur la maquette (1180 × 820), converties en % plus bas
// pour que la carte s'adapte à la taille de l'écran.
const LARGEUR = 1180
const HAUTEUR = 820
const emplacements = [
  { x: 230, y: 600 },
  { x: 540, y: 410 },
  { x: 850, y: 590 },
  { x: 1010, y: 290 },
]

// Le chemin en pointillés qui relie les îles : une courbe entre chaque île et la suivante.
// (Avec une seule île, il n'y a rien à relier : le chemin est vide.)
function chemin(points: { x: number; y: number }[]) {
  return points
    .map((p, i) => {
      if (i === 0) return `M ${p.x} ${p.y}`
      const avant = points[i - 1]
      const milieuX = (avant.x + p.x) / 2
      const hautY = Math.min(avant.y, p.y) - 80
      return `Q ${milieuX} ${hautY} ${p.x} ${p.y}`
    })
    .join(' ')
}

export default function Carte() {
  // On associe chaque catégorie à son emplacement (s'il y a plus d'îles que d'emplacements,
  // il faudra en ajouter un dans la liste ci-dessus).
  const iles = categories.slice(0, emplacements.length).map((categorie, i) => ({
    categorie,
    ...emplacements[i],
  }))

  return (
    <main className="page page-carte">
      <Ciel />

      <svg
        className="page-carte__chemin"
        viewBox={`0 0 ${LARGEUR} ${HAUTEUR}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d={chemin(iles)} />
      </svg>

      <header className="page-carte__entete">
        <h1 className="page-carte__titre">Lis avec moi</h1>
        {/* l'album d'autocollants, avec le nombre déjà gagnés */}
        <Link to="/album" className="compteur bouton-album" aria-label="Mes autocollants">
          <Icone nom="album" taille={30} />
          {Math.min(compterAutocollants(), autocollants.length)}
        </Link>
      </header>

      <Lumi message="Où partons-nous ?" son="lumi-carte" />

      {iles.map(({ categorie, x, y }) => (
        <Link
          key={categorie.id}
          to={`/${categorie.id}`}
          className={`ile theme--${categorie.couleur}`}
          style={{ left: `${(x / LARGEUR) * 100}%`, top: `${(y / HAUTEUR) * 100}%` }}
        >
          <Icone nom={categorie.icone} taille={56} />
          <span className="ile__nom">{categorie.nom}</span>
        </Link>
      ))}
    </main>
  )
}
