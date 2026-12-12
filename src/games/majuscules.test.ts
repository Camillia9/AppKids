import { describe, it, expect } from 'vitest'
import { ALPHABET, LETTRES_SEMBLABLES, PIEGES, reglesMajuscules, creerQuestionMajuscule } from './logique'

const estMajuscule = (l: string) => l === l.toUpperCase()

describe('majuscule / minuscule', () => {
  it('commence avec les lettres de même forme, puis tout l’alphabet, puis les deux sens', () => {
    expect(reglesMajuscules(1).lettres).toEqual(LETTRES_SEMBLABLES)
    expect(reglesMajuscules(2).lettres).toEqual(ALPHABET)
    expect(reglesMajuscules(2).sensAuHasard).toBe(false)
    expect(reglesMajuscules(3).sensAuHasard).toBe(true)
    expect(reglesMajuscules(9).nbChoix).toBe(4)
  })

  for (const niveau of [1, 2, 3, 4, 8]) {
    it(`au niveau ${niveau}, la réponse est la même lettre dans l’autre écriture`, () => {
      const { lettres, nbChoix, sensAuHasard } = reglesMajuscules(niveau)
      for (let essai = 0; essai < 100; essai++) {
        const q = creerQuestionMajuscule(niveau)
        expect(lettres).toContain(q.lettre)
        expect(q.reponse.toLowerCase()).toBe(q.modele.toLowerCase())
        expect(estMajuscule(q.reponse)).not.toBe(estMajuscule(q.modele)) // l'autre écriture
        if (!sensAuHasard) expect(estMajuscule(q.modele)).toBe(true)     // A → a au début
        expect(q.choix).toHaveLength(nbChoix)
        expect(new Set(q.choix).size).toBe(nbChoix)
        expect(q.choix).toContain(q.reponse)
        for (const c of q.choix) expect(estMajuscule(c)).toBe(estMajuscule(q.reponse)) // même écriture
      }
    })
  }

  it('fait les deux sens au hasard à partir du niveau 3', () => {
    const sens = new Set<boolean>()
    for (let essai = 0; essai < 100; essai++) sens.add(estMajuscule(creerQuestionMajuscule(3).modele))
    expect(sens.size).toBe(2)
  })

  it('avec les pièges, propose une lettre facile à confondre (b → d, p ou q)', () => {
    for (let essai = 0; essai < 100; essai++) {
      const q = creerQuestionMajuscule(3)
      const groupe = PIEGES.find((g) => g.includes(q.lettre))
      if (!groupe) continue // lettre sans « sœur » (k, s, x, z)
      const intrus = q.choix.filter((c) => c !== q.reponse).map((c) => c.toLowerCase())
      expect(intrus.some((l) => PIEGES.some((g) => g.includes(q.lettre) && g.includes(l)))).toBe(true)
    }
  })

  it('ne repose pas deux fois de suite la même lettre', () => {
    let precedente = 'c'
    for (let i = 0; i < 50; i++) {
      const q = creerQuestionMajuscule(1, precedente)
      expect(q.lettre).not.toBe(precedente)
      precedente = q.lettre
    }
  })
})
