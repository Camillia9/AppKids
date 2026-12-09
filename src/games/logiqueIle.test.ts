import { describe, it, expect } from 'vitest'
import { MOTIFS_PAR_PALIER, reglesSuite, creerSuite, reglesCompter, creerQuestionCompter } from './logique'

const images = ['🍎', '🍌', '🍇', '🍓', '🐞', '🌸', '🚗', '⚽']
const tousLesMotifs = MOTIFS_PAR_PALIER.flat()

describe('la suite', () => {
  it('se complique palier par palier, puis met le « ? » au milieu', () => {
    expect(reglesSuite(1).motifs).toContain('AB')
    expect(reglesSuite(3).motifs).toContain('ABCD')
    expect(reglesSuite(1).trouAuMilieu).toBe(false)
    expect(reglesSuite(42).trouAuMilieu).toBe(true)
  })

  for (const motif of tousLesMotifs) {
    it(`respecte le motif ${motif}, et la réponse complète bien la suite`, () => {
      for (let essai = 0; essai < 30; essai++) {
        const { cases, reponse } = creerSuite(motif, images, essai % 2 === 0)
        expect(cases.filter((c) => c === null)).toHaveLength(1) // un seul « ? »
        const complete = cases.map((c) => c ?? reponse)
        // Chaque image est la même que celle un tour de motif plus loin
        for (let i = 0; i + motif.length < complete.length; i++) {
          expect(complete[i + motif.length]).toBe(complete[i])
        }
        expect(complete.length).toBeGreaterThan(motif.length * 2)
        expect(complete.length).toBeLessThanOrEqual(11)
      }
    })
  }

  it('met le « ? » à la fin, sauf si on demande un trou au milieu', () => {
    for (let essai = 0; essai < 30; essai++) {
      const { cases } = creerSuite('AB', images)
      expect(cases[cases.length - 1]).toBeNull()
    }
    const positions = new Set<number>()
    for (let essai = 0; essai < 200; essai++) {
      const { cases } = creerSuite('ABC', images, true)
      const trou = cases.indexOf(null)
      expect(trou).toBeGreaterThanOrEqual(3) // jamais dans le 1er tour : on doit voir le motif en entier
      positions.add(trou)
    }
    expect(positions.size).toBeGreaterThan(2) // le « ? » change bien de place
  })

  it('propose 3 choix différents, dont la réponse et une autre image du motif', () => {
    for (let essai = 0; essai < 30; essai++) {
      const { cases, reponse, choix } = creerSuite('AB', images)
      expect(new Set(choix).size).toBe(3)
      expect(choix).toContain(reponse)
      const autreImage = cases.find((c) => c !== null && c !== reponse)!
      expect(choix).toContain(autreImage) // la mauvaise réponse la plus « piège »
    }
  })
})

describe('compter', () => {
  it('monte jusqu’à 20 objets, mélangés avec d’autres sortes', () => {
    expect(reglesCompter(1)).toEqual({ min: 1, max: 5, sortes: 1 })
    expect(reglesCompter(3).sortes).toBe(2)
    expect(reglesCompter(50)).toEqual({ min: 8, max: 20, sortes: 3 })
  })

  for (const niveau of [1, 2, 3, 4, 5, 9]) {
    it(`au niveau ${niveau}, affiche exactement le bon nombre d’objets à compter`, () => {
      const { min, max, sortes } = reglesCompter(niveau)
      for (let essai = 0; essai < 50; essai++) {
        const q = creerQuestionCompter(niveau, images)
        expect(q.nombre).toBeGreaterThanOrEqual(min)
        expect(q.nombre).toBeLessThanOrEqual(max)
        expect(q.objets.filter((o) => o === q.cible)).toHaveLength(q.nombre)
        expect(new Set(q.objets).size).toBe(sortes) // le bon nombre de sortes mélangées
        expect(new Set(q.choix).size).toBe(3)
        expect(q.choix).toContain(q.nombre)
      }
    })
  }

  it('ne repose pas deux fois de suite le même nombre', () => {
    let precedent = 3
    for (let i = 0; i < 50; i++) {
      const q = creerQuestionCompter(1, images, precedent)
      expect(q.nombre).not.toBe(precedent)
      precedent = q.nombre
    }
  })
})
