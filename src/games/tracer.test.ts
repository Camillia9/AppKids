import { describe, it, expect } from 'vitest'
import { lettresATracer } from '../data/lettres'
import { reglesTracer, densifier, avancer, partiesTracees } from './logique'

const distance = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1])
const trouver = (lettre: string) => lettresATracer.find((l) => l.lettre === lettre)!

describe('trace au doigt', () => {
  it('demande de tracer de plus en plus proprement', () => {
    expect(reglesTracer(1).tolerance).toBe(16)
    expect(reglesTracer(3).tolerance).toBe(12)
    expect(reglesTracer(20).tolerance).toBe(10)
    expect(reglesTracer(1).lettres).toEqual(['l', 'i', 'o', 'c'])
  })

  it('ajoute des étapes rapprochées, du début à la fin du trait', () => {
    for (const l of lettresATracer) {
      for (const trait of l.traits) {
        const etapes = densifier(trait)
        expect(etapes[0]).toEqual(trait.points[0])
        for (let i = 1; i < etapes.length; i++) expect(distance(etapes[i - 1], etapes[i])).toBeLessThanOrEqual(8.01)
        const derniere = etapes[etapes.length - 1]
        expect(derniere).toEqual(trait.ferme ? trait.points[0] : trait.points[trait.points.length - 1])
      }
    }
  })

  it('n’avance que si le doigt est près de la prochaine étape', () => {
    const etapes = densifier(trouver('l').traits[0]) // de (50, 0) à (50, 100)
    expect(avancer(etapes, 0, [50, 2], 10)).toBeGreaterThan(0) // près du départ
    expect(avancer(etapes, 0, [90, 50], 10)).toBe(0)           // loin : rien
    expect(avancer(etapes, 0, [50, 100], 10)).toBe(0)          // sauter à la fin : interdit
  })

  it('permet de tracer toute la lettre en suivant le modèle', () => {
    for (const l of lettresATracer) {
      const traits = l.traits.map((t) => densifier(t))
      const etapes = traits.flat()
      let progres = 0
      for (const point of etapes) progres = avancer(etapes, progres, point, 10) // un doigt parfait
      expect(progres).toBe(etapes.length)
    }
  })

  it('montre ce qui est déjà tracé, trait par trait', () => {
    const traits = trouver('i').traits.map((t) => densifier(t)) // la barre, puis le point
    expect(partiesTracees(traits, 0)).toEqual([])
    expect(partiesTracees(traits, 3)).toHaveLength(1)
    expect(partiesTracees(traits, traits[0].length + 1)).toHaveLength(2)
  })
})
