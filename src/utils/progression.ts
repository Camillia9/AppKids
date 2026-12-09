import { useEffect, useState } from 'react'
import { BONNES_PAR_MANCHE, DEBUT, nombreAutocollants, type Progression } from '../games/logique'

// Toute la progression est rangée sous UNE clé du localStorage, par jeu :
// { "sons": { "niveau": 3, "bonnes": 2 }, "construire": { … } }
const CLE = 'lis-avec-moi:progression'
type Sauvegarde = Record<string, Progression>

// Vérifie qu'une valeur lue est bien une progression valide.
// « x is Progression » : si la fonction renvoie true, TypeScript sait ensuite que x est une Progression.
function estProgression(x: unknown): x is Progression {
  if (typeof x !== 'object' || x === null) return false
  const { niveau, bonnes } = x as Record<string, unknown>
  return (
    typeof niveau === 'number' && Number.isInteger(niveau) && niveau >= 1 &&
    typeof bonnes === 'number' && Number.isInteger(bonnes) && bonnes >= 0 && bonnes < BONNES_PAR_MANCHE
  )
}

// Transforme le texte stocké en sauvegarde, SANS JAMAIS PLANTER :
// rien de stocké, JSON abîmé ou valeur bizarre → on l'ignore (le jeu repart au niveau 1).
export function lireSauvegarde(texte: string | null): Sauvegarde {
  try {
    const donnees: unknown = JSON.parse(texte ?? '{}')
    if (typeof donnees !== 'object' || donnees === null) return {}
    const propre: Sauvegarde = {}
    for (const [jeuId, p] of Object.entries(donnees)) {
      if (estProgression(p)) propre[jeuId] = p
    }
    return propre
  } catch {
    return {}
  }
}

// localStorage peut lui-même échouer (navigation privée, stockage bloqué…) → try/catch.
function lireStockage(): Sauvegarde {
  try {
    return lireSauvegarde(localStorage.getItem(CLE))
  } catch {
    return {}
  }
}

// Le nombre d'autocollants gagnés (déduit des niveaux de tous les jeux).
// Dans un jeu, on passe sa progression EN COURS : elle n'est sauvegardée qu'après l'affichage
// (dans le useEffect de useProgression), donc le stockage a encore l'ancienne valeur.
export function compterAutocollants(jeuId?: string, enCours?: Progression): number {
  const tout = lireStockage()
  if (jeuId && enCours) tout[jeuId] = enCours
  return nombreAutocollants(Object.values(tout))
}

export function chargerProgression(jeuId: string): Progression {
  return lireStockage()[jeuId] ?? DEBUT
}

function sauverProgression(jeuId: string, progression: Progression) {
  try {
    const tout = lireStockage()
    tout[jeuId] = progression
    localStorage.setItem(CLE, JSON.stringify(tout))
  } catch {
    // stockage impossible : le jeu marche quand même, la progression sera juste perdue
  }
}

// Hook « maison » : comme useState, mais la valeur est relue au démarrage
// et sauvegardée à chaque changement.
export function useProgression(jeuId: string) {
  const [progression, setProgression] = useState(() => chargerProgression(jeuId))

  useEffect(() => {
    sauverProgression(jeuId, progression)
  }, [jeuId, progression])

  return [progression, setProgression] as const
}
