import { useEffect, useMemo, useState } from 'react'
import { sons, audioUrl } from '../data/sons'
import { ajouterBonneReponse, choisirCible, estBonneSyllabe, lettresDisponibles, sonsDuNiveau } from './logique'
import { jouerSon } from '../utils/audio'
import { useProgression } from '../utils/progression'
import EnteteJeu from '../components/EnteteJeu'
import Icone from '../components/Icone'
import Lumi from '../components/Lumi'

type Etat = 'jeu' | 'gagne' | 'erreur'

const toutesLesSyllabes = sons.filter((s) => s.type === 'syllabe')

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
      setTimeout(() => {
        // les syllabes du NOUVEAU niveau (au cas où il vient de changer)
        setCible(choisirCible(sonsDuNiveau(toutesLesSyllabes, suivante.niveau), cible))
        setConsonne(null)
        setVoyelle(null)
        setEtat('jeu')
      }, 1500)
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

  const bloque = etat !== 'jeu'
  const classeCase = `case ${etat === 'gagne' ? 'case--juste' : ''} ${etat === 'erreur' ? 'case--erreur' : ''}`

  return (
    <main className="jeu">
      <EnteteJeu etoiles={etoiles} progression={progression} />

      {/* Lumi se tait pendant le jeu, et dit « Bravo ! » quand c'est gagné */}
      <div className="jeu__lumi">
        <Lumi
          taille={110}
          message={etat === 'gagne' ? 'Bravo !' : undefined}
          son={etat === 'gagne' ? 'lumi-bravo' : undefined}
        />
      </div>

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
    </main>
  )
}
