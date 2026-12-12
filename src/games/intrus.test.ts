import { describe, it, expect } from 'vitest'
import { familles } from '../data/familles'
import { reglesIntrus, creerQuestionIntrus } from './logique'

const familleDe = (emoji: string) => familles.find((f) => f.images.some((i) => i.emoji === emoji))!

describe('les familles d’images', () => {
  it('ont chacune au moins 4 images', () => {
    for (const f of familles) expect(f.images.length).toBeGreaterThanOrEqual(4)
  })

  it('ne mettent jamais la même image dans deux familles (sinon l’intrus serait ambigu)', () => {
    const toutes = familles.flatMap((f) => f.images.map((i) => i.emoji))
    expect(new Set(toutes).size).toBe(toutes.length)
  })

  it('ont des noms de fichier tous différents, sans accent ni espace', () => {
    const ids = familles.flatMap((f) => f.images.map((i) => i.id))
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
  })
})

describe('L’intrus', () => {
  it('se complique : plus d’images, puis un intrus proche', () => {
    expect(reglesIntrus(1)).toEqual({ nbPareils: 3, proche: false })
    expect(reglesIntrus(3)).toEqual({ nbPareils: 3, proche: true })
    expect(reglesIntrus(30)).toEqual({ nbPareils: 4, proche: true })
  })

  for (const niveau of [1, 2, 3, 4, 7]) {
    it(`au niveau ${niveau}, montre des images pareilles et UN seul intrus`, () => {
      const { nbPareils, proche } = reglesIntrus(niveau)
      for (let essai = 0; essai < 100; essai++) {
        const q = creerQuestionIntrus(familles, niveau)
        expect(q.images).toHaveLength(nbPareils + 1)
        expect(new Set(q.images).size).toBe(q.images.length)
        expect(q.images).toContain(q.intrus)

        const pareilles = q.images.filter((i) => i !== q.intrus)
        for (const i of pareilles) expect(familleDe(i).id).toBe(q.famille)

        const familleIntrus = familleDe(q.intrus)
        const familleQuestion = familles.find((f) => f.id === q.famille)!
        expect(familleIntrus.id).not.toBe(q.famille)
        // proche = même groupe (fruit / légume) ; sinon groupe différent (animal / véhicule)
        expect(familleIntrus.groupe === familleQuestion.groupe).toBe(proche)
      }
    })
  }

  it('ne repose pas deux fois de suite la même famille', () => {
    let precedente = 'fruits'
    for (let i = 0; i < 50; i++) {
      const q = creerQuestionIntrus(familles, 3, precedente)
      expect(q.famille).not.toBe(precedente)
      precedente = q.famille
    }
  })
})
