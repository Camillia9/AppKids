import { useEffect, useMemo, useState } from 'react'
import { sons, audioUrl } from '../data/sons'
import {
  ajouterBonneReponse, choisirCible, dernierAutocollant, estBonneSyllabe, lettresDisponibles, nouveauxSons, sonsDuNiveau,
} from './logique'
import { jouerSon } from '../utils/audio'
import { compterAutocollants, useProgression } from '../utils/progression'
import EnteteJeu from '../components/EnteteJeu'
import Icone from '../components/Icone'
import LumiJeu from '../components/LumiJeu'
import { autocollants } from '../data/autocollants'
import NouvelAutocollant from '../components/NouvelAutocollant'

type Etat = 'jeu' | 'gagne' | 'erreur'

const toutesLesSyllabes = sons.filter((s) => s.type === 'syllabe')

// Attente avant la syllabe suivante (ms).
// Plus long au passage de niveau : on montre l'autocollant et Lumi parle (jusqu'à ≈ 2,7 s).
const PAUSE = 1500
const PAUSE_NIVEAU = 3200

interface Props {
  jeuId: string // pour ranger la progression (ex. 'construire')
}

export default function JeuSyllabes({ jeuId }: Props) {
  const [progression, setProgression] = useProgression(jeuId)

  // Les syllabes du niveau actuel, et les lettres qui vont avec (déduites des données)
  const syllabes = useMemo(() => sonsDuNiveau(toutesLesSyllabes, progression.niveau), [progression.niveau])
  const { consonnes, voyelles } = useMemo(() => lettresDisponibles(syllabes), [syllabes])

  const [cible, setCible] = useState(() => choisirCible(syllabes))
  const [consonne, setConsonne] = useState<string | null>(null)
  const [voyelle, setVoyelle] = useState<string | null>(null)
  const [etat, setEtat] = useState<Etat>('jeu')
  const [etoiles, setEtoiles] = useState(0)

  useEffect(() => {
    jouerSon(audioUrl(cible))
  }, [cible])

  // Appelée à chaque lettre touchée, avec le contenu des deux cases APRÈS ce toucher.
  // Dès que les deux cases sont remplies, on vérifie.
  const remplir = (c: string | null, v: string | null) => {
    setConsonne(c)
    setVoyelle(v)
    if (!c || !v) return

    if (estBonneSyllabe(cible, c, v)) {
      setEtat('gagne')
      setEtoiles((e) => e + 1) // (c'est Lumi qui dit « Bravo ! », voir plus bas)
      const suivante = ajouterBonneReponse(progression)
      setProgression(suivante)
      // Niveau suivant avec des nouvelles syllabes ? La prochaine sera l'une d'elles.
      const nouvelles = suivante.niveau > progression.niveau ? nouveauxSons(toutesLesSyllabes, suivante.niveau) : []
      setTimeout(() => {
        const parmi = nouvelles.length > 0 ? nouvelles : sonsDuNiveau(toutesLesSyllabes, suivante.niveau)
        setCible(choisirCible(parmi, cible))
        setConsonne(null)
        setVoyelle(null)
        setEtat('jeu')
      }, suivante.niveau > progression.niveau ? PAUSE_NIVEAU : PAUSE)
    } else {
      setEtat('erreur')
      setTimeout(() => {
        setConsonne(null)
        setVoyelle(null)
        setEtat('jeu')
        jouerSon(audioUrl(cible)) // on lui refait écouter
      }, 800)
    }
  }

  // On vient de passer un niveau ? (gagné, et compteur revenu à 0)
  const passeNiveau = etat === 'gagne' && progression.bonnes === 0
  // … qui apporte des nouvelles syllabes ?
  const nouveauSon = passeNiveau && nouveauxSons(toutesLesSyllabes, progression.niveau).length > 0
  // … et qui fait gagner un autocollant ? (null si la collection est complète)
  const autocollant = passeNiveau ? dernierAutocollant(autocollants, compterAutocollants(jeuId, progression)) : null

  const bloque = etat !== 'jeu'
  const classeCase = `case ${etat === 'gagne' ? 'case--juste' : ''} ${etat === 'erreur' ? 'case--erreur' : ''}`

  return (
    <main className="jeu">
      <EnteteJeu etoiles={etoiles} progression={progression} />

      <LumiJeu gagne={etat === 'gagne'} nouveauSon={nouveauSon} autocollant={autocollant !== null} />

      <button className="btn-ecouter" aria-label="Réécouter le son" onClick={() => jouerSon(audioUrl(cible))}>
        <Icone nom="ecouter" taille={80} />
      </button>

      <div className="cases">
        <button className={classeCase} onClick={() => !bloque && setConsonne(null)}>
          {consonne}
        </button>
        <button className={`${classeCase} lettre--voyelle`} onClick={() => !bloque && setVoyelle(null)}>
          {voyelle}
        </button>
      </div>

      <div className="clavier">
        <div className="rangee">
          {consonnes.map((l) => (
            <button key={l} className="lettre" disabled={bloque} onClick={() => remplir(l, voyelle)}>
              {l}
            </button>
          ))}
        </div>
        <div className="rangee">
          {voyelles.map((l) => (
            <button key={l} className="lettre lettre--voyelle" disabled={bloque} onClick={() => remplir(consonne, l)}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {autocollant && <NouvelAutocollant autocollant={autocollant} />}
    </main>
  )
}
