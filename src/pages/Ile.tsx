import { Link, Navigate, useParams } from 'react-router'
import { trouverCategorie, type Jeu } from '../data/jeux'
import Ciel from '../components/Ciel'
import Icone from '../components/Icone'
import Jauge from '../components/Jauge'
import Lettres from '../components/Lettres'
import Lumi from '../components/Lumi'
import { estEmoji } from '../games/logique'
import { chargerProgression } from '../utils/progression'

// Une tuile d'aperçu (ex. « ma »), avec ses lettres colorées.
function Tuile({ texte }: { texte: string }) {
  return (
    <span className="tuile">
      <Lettres texte={texte} />
    </span>
  )
}

// Un élément de l'aperçu : un signe (+ =), une image (emoji) ou une tuile de lettres.
function ElementApercu({ texte }: { texte: string }) {
  if (texte === '+' || texte === '=' || texte === '?') return <span className="carte-jeu__signe">{texte}</span>
  if (estEmoji(texte)) return <span className="tuile tuile--image" aria-hidden="true">{texte}</span>
  return <Tuile texte={texte} />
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
          {jeu.apercu.map((t, i) => (
            <ElementApercu key={i} texte={t} />
          ))}
        </span>
      </span>
      <span className="carte-jeu__nom">{jeu.nom}</span>
      {/* la progression sauvegardée de ce jeu (relue à chaque fois qu'on revient sur l'île) */}
      <span className="carte-jeu__jauge">
        <Jauge progression={chargerProgression(jeu.id)} />
      </span>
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
