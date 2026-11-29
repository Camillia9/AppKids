import { describe, it, expect } from 'vitest'
import { lireSauvegarde } from './progression'

describe('lireSauvegarde', () => {
  it('relit une sauvegarde valide', () => {
    const texte = JSON.stringify({ sons: { niveau: 3, bonnes: 2 } })
    expect(lireSauvegarde(texte)).toEqual({ sons: { niveau: 3, bonnes: 2 } })
  })

  it('renvoie une sauvegarde vide quand il n’y a rien', () => {
    expect(lireSauvegarde(null)).toEqual({})
  })

  it('ne plante pas sur un texte abîmé', () => {
    expect(lireSauvegarde('{pas du json')).toEqual({})
    expect(lireSauvegarde('42')).toEqual({})
    expect(lireSauvegarde('null')).toEqual({})
  })

  it('ignore les progressions invalides et garde les bonnes', () => {
    const texte = JSON.stringify({
      sons: { niveau: 2, bonnes: 1 },
      syllabes: { niveau: 0, bonnes: 1 },      // niveau 0 n'existe pas
      construire: { niveau: 2, bonnes: 'beaucoup' },
    })
    expect(lireSauvegarde(texte)).toEqual({ sons: { niveau: 2, bonnes: 1 } })
  })
})
