import { Link, Navigate, useParams } from 'react-router'
import { trouverCategorie } from '../data/jeux'

// Page d'une île (ex. /lecture) : la liste de ses jeux.
export default function Ile() {
  const { categorieId } = useParams() // le « :categorieId » de l'URL
  const categorie = trouverCategorie(categorieId)

  // URL inconnue (ex. /cuisine) → retour à la carte
  if (!categorie) return <Navigate to="/" replace />

  return (
    <main className="accueil">
      <header className="entete">
        <Link to="/" className="btn-retour">🏠</Link>
      </header>

      <h1 className="titre">{categorie.nom}</h1>
      <div className="niveaux">
        {categorie.jeux.map((jeu) => (
          // Lien relatif : depuis /lecture, "sons" mène à /lecture/sons
          <Link key={jeu.id} to={jeu.id} className="btn-niveau">
            {jeu.apercu}
          </Link>
        ))}
      </div>
    </main>
  )
}
