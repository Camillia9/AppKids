import { describe, it, expect } from 'vitest'
import { sons } from '../data/sons'
import { reglesEcrire, creerQuestionEcrire, estBonneEcriture } from './logique'

const mots = sons.filter((s) => s.type === 'mot')
const trouver = (id: string) => mots.find((m) => m.id === id)!

describe('Écris le mot', () => {
  it('a un découpage qui redonne bien le mot (la + ma = lama)', () => {
    for (const m of mots) {
      if (m.syllabes) expect(m.syllabes.join('')).toBe(m.texte)
    }
  })

  it('a assez de mots de 2 syllabes pour commencer', () => {
    expect(mots.filter((m) => m.syllabes?.length === 2).length).toBeGreaterThanOrEqual(3)
  })

  it('se complique : mots plus longs, plus de tuiles en trop', () => {
    expect(reglesEcrire(1)).toEqual({ maxSyllabes: 2, nbIntrus: 2, proches: false })
    expect(reglesEcrire(3).maxSyllabes).toBe(3)
    expect(reglesEcrire(20).nbIntrus).toBe(4)
  })

  for (const niveau of [1, 2, 3, 4, 8]) {
    it(`au niveau ${niveau}, propose les syllabes du mot + les intrus, sans doublon`, () => {
      const { maxSyllabes, nbIntrus } = reglesEcrire(niveau)
      for (let essai = 0; essai < 50; essai++) {
        const q = creerQuestionEcrire(mots, niveau)
        expect(q.syllabes.length).toBeGreaterThanOrEqual(2)
        expect(q.syllabes.length).toBeLessThanOrEqual(maxSyllabes)
        expect(q.tuiles).toHaveLength(q.syllabes.length + nbIntrus)
        for (const s of q.syllabes) expect(q.tuiles).toContain(s)
        expect(new Set(q.tuiles).size).toBe(q.tuiles.length) // pas deux fois la même tuile
      }
    })
  }

  it('ne propose jamais un mot d’une seule syllabe (rat, lit, riz)', () => {
    for (let essai = 0; essai < 100; essai++) {
      expect(['rat', 'lit', 'riz']).not.toContain(creerQuestionEcrire(mots, 4).mot.id)
    }
  })

  it('ne repose pas deux fois de suite le même mot', () => {
    let precedent = trouver('lama')
    for (let i = 0; i < 50; i++) {
      const q = creerQuestionEcrire(mots, 1, precedent)
      expect(q.mot.id).not.toBe(precedent.id)
      precedent = q.mot
    }
  })

  it('vérifie l’ordre des syllabes', () => {
    expect(estBonneEcriture(['to', 'ma', 'te'], ['to', 'ma', 'te'])).toBe(true)
    expect(estBonneEcriture(['to', 'ma', 'te'], ['ma', 'to', 'te'])).toBe(false)
    expect(estBonneEcriture(['la', 'ma'], ['la', 'mi'])).toBe(false)
  })
})
