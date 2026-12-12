import { useEffect, useState } from 'react'
import { familles, imageDe } from '../data/familles'
import { creerGrille, pairesDuNiveau } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'

const IMAGES = familles.flatMap((f) => f.images.map((i) => i.emoji))
const CONSIGNE = '/sounds/lumi-memoire.m4a' // « Retrouve les paires ! »
const nomUrl = (emoji: string) => `/sounds/nom-${imageDe(emoji)?.id}.m4a` // « lapin »
const DELAI_RETOURNER = 1000 // temps pour voir deux cartes différentes avant qu'elles se recachent
const DELAI_LUMI = 1300      // on entend le nom de la dernière carte, puis Lumi félicite

const nouvelleGrille = (niveau: number) => creerGrille(IMAGES, pairesDuNiveau(niveau))

// Des cartes face cachée : j'en retourne deux. Pareilles → elles restent ; sinon elles se recachent.
// Chaque carte retournée dit son nom. Une grille terminée = une bonne réponse.
export default function JeuMemoire({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId, { delaiLumi: DELAI_LUMI })
  const [cartes, setCartes] = useState(() => nouvelleGrille(partie.progression.niveau))
  const [retournees, setRetournees] = useState<number[]>([]) // positions retournées (0, 1 ou 2), pas encore trouvées
  const [trouvees, setTrouvees] = useState<number[]>([])     // positions des paires déjà trouvées

  // Consigne dite une seule fois, en arrivant (voir JeuIntrus)
  useEffect(() => {
    jouerSon(CONSIGNE)
  }, [])

  const retourner = (position: number) => {
    // Bloqué : grille gagnée, deux cartes déjà retournées, ou carte déjà visible
    if (partie.gagne || retournees.length === 2) return
    if (retournees.includes(position) || trouvees.includes(position)) return

    jouerSon(nomUrl(cartes[position]))

    // 1re carte : on attend la 2e
    if (retournees.length === 0) {
      setRetournees([position])
      return
    }

    // 2e carte : est-ce la même image que la 1re ?
    const premiere = retournees[0]
    if (cartes[premiere] !== cartes[position]) {
      setRetournees([premiere, position])
      setTimeout(() => setRetournees([]), DELAI_RETOURNER) // on les recache
      return
    }

    const nouvellesTrouvees = [...trouvees, premiere, position]
    setTrouvees(nouvellesTrouvees)
    setRetournees([])

    // Toutes les paires trouvées → grille gagnée
    if (nouvellesTrouvees.length === cartes.length) {
      partie.bonneReponse((niveau) => {
        setCartes(nouvelleGrille(niveau))
        setTrouvees([])
      })
    }
  }

  const classe = (position: number) => {
    if (trouvees.includes(position)) return 'carte-memoire carte-memoire--trouvee'
    if (retournees.includes(position)) return 'carte-memoire carte-memoire--visible'
    return 'carte-memoire'
  }

  return (
    <CadreJeu
      etoiles={partie.etoiles}
      progression={partie.progression}
      gagne={partie.gagne}
      autocollant={partie.autocollant}
      onEcouter={() => jouerSon(CONSIGNE)}
      ecouterLabel="Réécouter la consigne"
      delaiLumi={DELAI_LUMI}
    >
      {/* memoire--6, --8, --12, --16 : le nombre de colonnes dépend du nombre de cartes (voir le CSS) */}
      <div className={`memoire memoire--${cartes.length}`}>
        {cartes.map((image, position) => {
          const visible = trouvees.includes(position) || retournees.includes(position)
          return (
            <button
              key={position}
              className={classe(position)}
              aria-label={visible ? imageDe(image)?.nom : 'Carte cachée'}
              onClick={() => retourner(position)}
            >
              {visible ? image : ''}
            </button>
          )
        })}
      </div>
    </CadreJeu>
  )
}
