import { describe, it, expect } from 'vitest'
import { categories, trouverCategorie } from './jeux'

describe('catalogue des jeux', () => {
  it('trouve une catégorie par son id', () => {
    expect(trouverCategorie('lecture')?.nom).toBe('Lecture')
  })

  it('renvoie undefined pour une catégorie inconnue', () => {
    expect(trouverCategorie('cuisine')).toBeUndefined()
    expect(trouverCategorie(undefined)).toBeUndefined()
  })

  it('a des ids uniques (sinon deux pages auraient la même URL)', () => {
    const idsCategories = categories.map((c) => c.id)
    expect(new Set(idsCategories).size).toBe(idsCategories.length)

    for (const c of categories) {
      const idsJeux = c.jeux.map((j) => j.id)
      expect(new Set(idsJeux).size).toBe(idsJeux.length)
    }
  })

  it("ne montre pas d'île vide", () => {
    for (const c of categories) expect(c.jeux.length).toBeGreaterThan(0)
  })

  it('a un aperçu pour chaque jeu', () => {
    for (const c of categories) for (const j of c.jeux) expect(j.apercu.length).toBeGreaterThan(0)
  })
})
