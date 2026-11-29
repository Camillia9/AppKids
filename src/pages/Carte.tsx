import { Link } from 'react-router'
import { categories } from '../data/jeux'

// Page d'accueil : la carte avec une île par catégorie.
// (Version simple : le vrai design « Carte d'aventure » arrive à l'étape 3.)
export default function Carte() {
  return (
    <main className="accueil">
      <h1 className="titre">📚 Lis avec moi</h1>
      <div className="niveaux">
        {categories.map((c) => (
          <Link key={c.id} to={`/${c.id}`} className="btn-niveau">
            {c.nom}
          </Link>
        ))}
      </div>
    </main>
  )
}
