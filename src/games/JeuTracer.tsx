import { useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { lettresATracer, type Point } from '../data/lettres'
import { avancer, densifier, partiesTracees, reglesTracer } from './logique'
import { usePartie } from './usePartie'
import { jouerSon } from '../utils/audio'
import CadreJeu from '../components/CadreJeu'

const CONSIGNE = '/sounds/lumi-tracer.m4a' // « Trace la lettre avec ton doigt ! »
const DELAI_LUMI = 900                     // on entend la lettre terminée, puis Lumi félicite

// Une lettre au hasard parmi celles du niveau (pas la même que la précédente)
function nouvelleLettre(niveau: number, precedente?: string) {
  const possibles = reglesTracer(niveau).lettres.filter((l) => l !== precedente)
  const lettre = possibles[Math.floor(Math.random() * possibles.length)]
  return lettresATracer.find((l) => l.lettre === lettre) ?? lettresATracer[0]
}

// Dessine un morceau de lettre. Une <polyline> d'UN seul point ne s'affiche pas (le point du i) :
// dans ce cas, on dessine un rond.
function Morceau({ points, classe, rayon }: { points: Point[]; classe: string; rayon: number }) {
  if (points.length === 1) return <circle className={`${classe} ${classe}--point`} cx={points[0][0]} cy={points[0][1]} r={rayon} />
  return <polyline className={classe} points={points.map(([x, y]) => `${x},${y}`).join(' ')} />
}

// Je trace la lettre en glissant le doigt sur la « route ». Exception assumée à la règle
// « toucher plutôt que glisser » : la détection est tolérante et rien n'est puni.
export default function JeuTracer({ jeuId }: { jeuId: string }) {
  const partie = usePartie(jeuId, { delaiLumi: DELAI_LUMI })
  const [lettre, setLettre] = useState(() => nouvelleLettre(partie.progression.niveau))
  const [progres, setProgres] = useState(0)            // combien d'étapes atteintes (pour l'affichage)
  const [doigt, setDoigt] = useState<Point | null>(null) // où est le doigt (null = levé)

  // useRef : une valeur qui reste à jour ENTRE deux affichages, sans en déclencher un.
  // Pendant un glissé, les événements arrivent plus vite que React ne réaffiche :
  // le state `progres` pourrait être en retard, la ref non.
  const progresActuel = useRef(0)
  const zone = useRef<HTMLDivElement>(null)

  // La lettre découpée en étapes rapprochées, trait par trait (recalculé seulement si la lettre change)
  const traits = useMemo(() => lettre.traits.map((t) => densifier(t)), [lettre])
  const etapes = useMemo(() => traits.flat(), [traits])
  const { tolerance } = reglesTracer(partie.progression.niveau)

  // Consigne dite une seule fois, en arrivant (voir JeuIntrus)
  useEffect(() => {
    jouerSon(CONSIGNE)
  }, [])

  // Position du doigt à l'écran → coordonnées de la lettre (0-100 en largeur, -10 à 110 en hauteur)
  const versLettre = (e: PointerEvent): Point => {
    const cadre = zone.current?.getBoundingClientRect()
    if (!cadre) return [0, 0]
    return [((e.clientX - cadre.left) / cadre.width) * 100, ((e.clientY - cadre.top) / cadre.height) * 120 - 10]
  }

  const suivre = (e: PointerEvent) => {
    if (partie.gagne) return
    const position = versLettre(e)
    setDoigt(position)

    const nouveau = avancer(etapes, progresActuel.current, position, tolerance)
    if (nouveau === progresActuel.current) return
    progresActuel.current = nouveau
    setProgres(nouveau)

    // Lettre entièrement tracée : on entend son nom, puis Lumi félicite
    if (nouveau === etapes.length) {
      setDoigt(null)
      jouerSon(`/sounds/lettre-${lettre.lettre}.m4a`)
      partie.bonneReponse((niveau) => {
        setLettre(nouvelleLettre(niveau, lettre.lettre))
        progresActuel.current = 0
        setProgres(0)
      })
    }
  }

  const prochaine = progres < etapes.length ? etapes[progres] : null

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
      <div
        ref={zone}
        className="relier tracer"
        // setPointerCapture : on continue de suivre le doigt même s'il sort un peu du cadre
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          suivre(e)
        }}
        onPointerMove={(e) => e.buttons !== 0 && suivre(e)} // seulement si le doigt touche l'écran
        onPointerUp={() => setDoigt(null)}
        onPointerCancel={() => setDoigt(null)}
      >
        <svg viewBox="0 -10 100 120" aria-hidden="true">
          {/* la « route » : la lettre en large et clair */}
          {traits.map((trait, i) => (
            <Morceau key={`r${i}`} points={trait} classe="tracer__route" rayon={8} />
          ))}
          {/* ce qui est déjà tracé, en jaune */}
          {partiesTracees(traits, progres).map((morceau, i) => (
            <Morceau key={`t${i}`} points={morceau} classe="tracer__trait" rayon={5} />
          ))}
          {/* où continuer : la prochaine étape clignote (au départ de chaque trait, c'est là qu'il faut poser le doigt) */}
          {prochaine && <circle className="tracer__prochaine" cx={prochaine[0]} cy={prochaine[1]} r={6} />}
          {/* le doigt */}
          {doigt && <circle className="tracer__doigt" cx={doigt[0]} cy={doigt[1]} r={4} />}
        </svg>
      </div>
    </CadreJeu>
  )
}
