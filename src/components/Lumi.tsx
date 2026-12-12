import { useEffect } from 'react'
import { jouerSon } from '../utils/audio'
import Icone from './Icone'

interface Props {
  message?: string // écrit dans la bulle (pour les adultes) …
  son?: string     // … et dit à voix haute : /sounds/<son>.m4a (pour l'enfant)
  taille?: number
  delai?: number   // attendre un peu avant de parler (ms), pour laisser finir un autre son
}

// Lumi, la mascotte : une étoile qui parle.
// Elle dit son message dès qu'il change (en arrivant sur la page, ou quand on gagne),
// et le bouton de la bulle le fait répéter.
// Sans message ni son, elle est là mais se tait (pas de bulle).
export default function Lumi({ message, son, taille = 150, delai = 0 }: Props) {
  const url = son ? `/sounds/${son}.m4a` : null

  useEffect(() => {
    if (!url) return
    if (delai === 0) {
      jouerSon(url)
      return
    }
    const minuteur = setTimeout(() => jouerSon(url), delai)
    return () => clearTimeout(minuteur) // si on quitte avant la fin du délai : Lumi ne parle pas
  }, [url, delai])

  return (
    <div className="lumi">
      <svg width={taille} height={taille} viewBox="0 0 200 200" role="img" aria-label="Lumi, la petite étoile">
        <polygon
          points="100,12 124,72 190,76 138,118 156,184 100,148 44,184 62,118 10,76 76,72"
          fill="#FFD166" stroke="#F4B740" strokeWidth={10} strokeLinejoin="round"
        />
        {/* les yeux, avec un petit reflet blanc */}
        <ellipse cx="84" cy="102" rx="7" ry="10" fill="#1E2A4A" />
        <ellipse cx="116" cy="102" rx="7" ry="10" fill="#1E2A4A" />
        <circle cx="86" cy="98" r="2.5" fill="#FFFFFF" />
        <circle cx="118" cy="98" r="2.5" fill="#FFFFFF" />
        {/* le sourire et les joues */}
        <path d="M88 122 Q100 134 112 122" fill="none" stroke="#1E2A4A" strokeWidth={5} strokeLinecap="round" />
        <circle cx="70" cy="118" r="7" fill="#F49A6E" opacity="0.8" />
        <circle cx="130" cy="118" r="7" fill="#F49A6E" opacity="0.8" />
      </svg>

      {message && (
        <div className="bulle">
          {url && (
            <button className="bulle__ecouter" aria-label="Écouter Lumi" onClick={() => jouerSon(url)}>
              <Icone nom="ecouter" taille={26} />
            </button>
          )}
          <span>{message}</span>
        </div>
      )}
    </div>
  )
}
