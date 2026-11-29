import { Link, Navigate, useParams } from 'react-router'
import { trouverCategorie, type Jeu } from '../data/jeux'
import { estVoyelle } from '../games/logique'
import Ciel from '../components/Ciel'
import Icone from '../components/Icone'
import Lumi from '../components/Lumi'

// Une tuile d'aperçu (ex. « ma ») : chaque lettre a sa couleur, consonne bleue / voyelle rouge.
function Tuile({ texte }: { texte: string }) {
  return (
    <span className="tuile">
      {[...texte].map((lettre, i) => (
        <span key={i} className={estVoyelle(lettre) ? 'voyelle' : 'consonne'}>
          {lettre}
        </span>
      ))}
    </span>
  )
}

// La carte d'un jeu : un aperçu (haut-parleur + tuiles d'exemple) et son nom.
function CarteJeu({ jeu }: { jeu: Jeu }) {
  return (
    // Lien relatif : depuis /lecture, "sons" mène à /lecture/sons
    <Link to={jeu.id} className="carte-jeu">
      <span className={`carte-jeu__apercu fond--${jeu.fond}`}>
        <span className="carte-jeu__son">
          <Icone nom="ecouter" taille={28} />
        </span>
        <span className="carte-jeu__tuiles">
          {jeu.apercu.map((t, i) =>
            t === '+' || t === '=' ? (
              <span key={i} className="carte-jeu__signe">{t}</span>
            ) : (
              <Tuile key={i} texte={t} />
            ),
          )}
        </span>
      </span>
      <span className="carte-jeu__nom">{jeu.nom}</span>
    </Link>
  )
}

// Page d'une île (ex. /lecture) : la liste de ses jeux.
export default function Ile() {
  const { categorieId } = useParams() // le « :categorieId » de l'URL
  const categorie = trouverCategorie(categorieId)

  // URL inconnue (ex. /cuisine) → retour à la carte
  if (!categorie) return <Navigate to="/" replace />

  return (
    // theme--sable : donne les couleurs de l'île à toute la page (colline, ombres, icône)
    <main className={`page page-ile theme--${categorie.couleur}`}>
      <Ciel />
      <div className="page-ile__colline" aria-hidden="true" />

      <header className="page-ile__entete">
        <Link to="/" className="btn-retour" aria-label="Retour à la carte">
          <Icone nom="retour" taille={28} />
        </Link>
        <h1 className="page-ile__titre">
          <Icone nom={categorie.icone} taille={40} />
          Île {categorie.nom}
        </h1>
      </header>

      <Lumi message="Choisis un jeu !" son={`lumi-${categorie.id}`} taille={120} />

      <div className="page-ile__jeux">
        {categorie.jeux.map((jeu) => (
          <CarteJeu key={jeu.id} jeu={jeu} />
        ))}
      </div>
    </main>
  )
}
