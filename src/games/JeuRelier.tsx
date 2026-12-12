import { useEffect, useState } from 'react'
import { lettresATracer } from '../data/lettres'
import { pointsDansLOrdre, reglesRelier, segmentsTraces } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'

const CONSIGNE = '/sounds/lumi-relier.m4a' // « Relie les points dans l'ordre ! »
const DELAI_LUMI = 900                     // on entend la lettre terminée (« l »), puis Lumi félicite

// Une lettre au hasard parmi celles du niveau (pas la même que la précédente)
function nouvelleLettre(niveau: number, precedente?: string) {
  const possibles = reglesRelier(niveau).lettres.filter((l) => l !== precedente)
  const lettre = possibles[Math.floor(Math.random() * possibles.length)]
  return lettresATracer.find((l) => l.lettre === lettre) ?? lettresATracer[0]
}

// La lettre en pointillés : je touche les points dans l'ordre, le trait se dessine.
export default function JeuRelier({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId, { delaiLumi: DELAI_LUMI })
  const [lettre, setLettre] = useState(() => nouvelleLettre(partie.progression.niveau))
  const [touches, setTouches] = useState(0) // combien de points déjà touchés (dans l'ordre)
  const [aide, setAide] = useState(false)   // après une erreur : on montre le point suivant

  const points = pointsDansLOrdre(lettre)
  const { numeros } = reglesRelier(partie.progression.niveau)
  // Le point suivant clignote : toujours au niveau 1 ; sinon au départ (pour savoir où commencer)
  // et après une erreur
  const montrerSuivant = partie.progression.niveau === 1 || touches === 0 || aide

  // Consigne dite une seule fois, en arrivant (voir JeuIntrus)
  useEffect(() => {
    jouerSon(CONSIGNE)
  }, [])

  const toucher = (position: number) => {
    if (partie.gagne || position < touches) return // déjà relié : on ne fait rien
    if (position !== touches) {
      partie.mauvaiseReponse(`point-${position}`) // pas le bon : le point tremble
      setAide(true)
      return
    }
    const nombre = touches + 1
    setTouches(nombre)
    if (nombre < points.length) return

    // Lettre terminée : on entend son nom, puis Lumi félicite
    jouerSon(`/sounds/lettre-${lettre.lettre}.m4a`)
    partie.bonneReponse((niveau) => {
      setLettre(nouvelleLettre(niveau, lettre.lettre))
      setTouches(0)
      setAide(false)
    })
  }

  const classe = (position: number) => {
    if (position < touches) return 'point point--fait'
    if (`point-${position}` === partie.erreurId) return 'point point--erreur'
    if (position === touches && montrerSuivant) return 'point point--suivant'
    return 'point'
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
      <div className="relier">
        {/* Les traits : en pointillés le modèle de la lettre, en jaune ce qui est déjà relié */}
        <svg viewBox="0 -10 100 120" aria-hidden="true">
          {segmentsTraces(lettre, points.length).map(([a, b], i) => (
            <line key={`m${i}`} className="relier__modele" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
          ))}
          {segmentsTraces(lettre, touches).map(([a, b], i) => (
            <line key={`t${i}`} className="relier__trait" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />
          ))}
        </svg>

        {/* Les points sont de vrais boutons, posés en % par-dessus le dessin */}
        {points.map(([x, y], position) => (
          <button
            key={position}
            className={classe(position)}
            style={{ left: `${x}%`, top: `${((y + 10) / 120) * 100}%` }}
            aria-label={`Point ${position + 1}`}
            onClick={() => toucher(position)}
          >
            {numeros && position >= touches ? position + 1 : ''}
          </button>
        ))}
      </div>
    </CadreJeu>
  )
}
