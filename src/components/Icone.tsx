import type { ReactNode } from 'react'
import type { Icone as IconeCategorie } from '../data/jeux'

// Toutes les icônes de l'app, en SVG « au trait » (pas d'emoji).
// stroke="currentColor" : l'icône prend la couleur du texte autour d'elle (réglée en CSS).
export type NomIcone = IconeCategorie | 'ecouter' | 'retour' | 'etoile' | 'nouveaute' | 'album'

const traces: Record<NomIcone, ReactNode> = {
  livre: (
    <>
      <path d="M2 5c3-1.5 6-1.5 10 0v15c-4-1.5-7-1.5-10 0z" />
      <path d="M22 5c-3-1.5-6-1.5-10 0v15c4-1.5 7-1.5 10 0z" />
    </>
  ),
  ecouter: (
    <>
      <path d="M4 9v6h4l5 4V5L8 9z" />
      <path d="M16.5 8.5a5 5 0 0 1 0 7" />
    </>
  ),
  retour: <path d="M15 5l-7 7 7 7" />,
  // l'île Écriture : un crayon
  crayon: (
    <>
      <path d="M4 20l1-5L16 4l4 4L9 19z" />
      <path d="M14 6l4 4" />
    </>
  ),
  // l'île Logique : un carré, un rond, un triangle, un carré arrondi
  formes: (
    <>
      <rect x="3" y="3" width="8" height="8" rx="1.5" />
      <circle cx="17" cy="7" r="4" />
      <path d="M7 13.5l4 7H3z" />
      <rect x="13" y="13" width="8" height="8" rx="4" />
    </>
  ),
  nouveaute: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18" />,
  // un autocollant : un carré arrondi avec une étoile
  album: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M12 7.5l1.3 2.7 3 .4-2.2 2.1.5 3L12 14.3l-2.6 1.4.5-3-2.2-2.1 3-.4z" />
    </>
  ),
  // l'étoile est pleine (remplie avec la couleur du texte) au lieu d'être au trait
  etoile: <path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill="currentColor" stroke="none" />,
}

interface Props {
  nom: NomIcone
  taille?: number
}

export default function Icone({ nom, taille = 24 }: Props) {
  return (
    <svg
      width={taille}
      height={taille}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {traces[nom]}
    </svg>
  )
}
