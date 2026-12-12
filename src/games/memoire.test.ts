import { describe, it, expect } from 'vitest'
import { familles } from '../data/familles'
import { pairesDuNiveau, creerGrille } from './logique'

const images = familles.flatMap((f) => f.images.map((i) => i.emoji))

describe('le jeu de mémoire', () => {
  it('a de plus en plus de paires, sans dépasser 8', () => {
    expect(pairesDuNiveau(1)).toBe(3)
    expect(pairesDuNiveau(2)).toBe(4)
    expect(pairesDuNiveau(3)).toBe(6)
    expect(pairesDuNiveau(4)).toBe(8)
    expect(pairesDuNiveau(40)).toBe(8)
  })

  for (const paires of [3, 4, 6, 8]) {
    it(`avec ${paires} paires, met chaque image exactement deux fois`, () => {
      for (let essai = 0; essai < 30; essai++) {
        const grille = creerGrille(images, paires)
        expect(grille).toHaveLength(paires * 2)
        const differentes = new Set(grille)
        expect(differentes.size).toBe(paires)
        for (const image of differentes) expect(grille.filter((g) => g === image)).toHaveLength(2)
      }
    })
  }

  it('mélange les cartes (les deux cartes d’une paire ne sont pas toujours côte à côte)', () => {
    let coteACote = 0
    for (let essai = 0; essai < 50; essai++) {
      const grille = creerGrille(images, 4)
      if (grille[0] === grille[1]) coteACote++
    }
    expect(coteACote).toBeLessThan(25)
  })
})
