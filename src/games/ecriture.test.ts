import { describe, it, expect } from 'vitest'
import { sons } from '../data/sons'
import { lettresATracer } from '../data/lettres'
import {
  reglesDictee, creerQuestionDictee, estBonneDictee,
  reglesRelier, pointsDansLOrdre, segmentsTraces,
} from './logique'

describe('la dictée', () => {
  it('commence par des syllabes, puis des mots de plus en plus longs', () => {
    expect(reglesDictee(1).type).toBe('syllabe')
    expect(reglesDictee(2)).toEqual({ type: 'mot', maxLettres: 4, nbIntrus: 3 })
    expect(reglesDictee(30).nbIntrus).toBe(5)
  })

  for (const niveau of [1, 2, 3, 4, 9]) {
    it(`au niveau ${niveau}, le clavier contient toutes les lettres nécessaires (+ des intrus)`, () => {
      const { type, maxLettres, nbIntrus } = reglesDictee(niveau)
      for (let essai = 0; essai < 50; essai++) {
        const q = creerQuestionDictee(sons, niveau)
        expect(q.son.type).toBe(type)
        expect([...q.son.texte].length).toBeLessThanOrEqual(maxLettres)
        for (const lettre of q.son.texte) expect(q.touches).toContain(lettre) // on peut toujours l'écrire
        expect(new Set(q.touches).size).toBe(q.touches.length)              // pas deux fois la même touche
        expect(q.touches).toHaveLength(new Set(q.son.texte).size + nbIntrus)
      }
    })
  }

  it('vérifie l’orthographe, lettre par lettre', () => {
    expect(estBonneDictee('lama', ['l', 'a', 'm', 'a'])).toBe(true)
    expect(estBonneDictee('lama', ['l', 'a', 'm', 'o'])).toBe(false)
    expect(estBonneDictee('vélo', ['v', 'e', 'l', 'o'])).toBe(false) // l'accent compte
  })
})

describe('relie les points : les données', () => {
  for (const l of lettresATracer) {
    it(`la lettre ${l.lettre} a des points dans le cadre, assez éloignés pour ne pas se chevaucher`, () => {
      const points = pointsDansLOrdre(l)
      for (const [x, y] of points) {
        expect(x).toBeGreaterThanOrEqual(0)
        expect(x).toBeLessThanOrEqual(100)
        expect(y).toBeGreaterThanOrEqual(0)
        expect(y).toBeLessThanOrEqual(100)
      }
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const distance = Math.hypot(points[i][0] - points[j][0], points[i][1] - points[j][1])
          expect(distance).toBeGreaterThanOrEqual(14) // ≈ la taille d'un bouton : pas de chevauchement
        }
      }
    })
  }

  it('contient toutes les lettres utilisées par les niveaux', () => {
    const disponibles = lettresATracer.map((l) => l.lettre)
    for (const lettre of reglesRelier(4).lettres) expect(disponibles).toContain(lettre)
  })
})

describe('relie les points : le tracé', () => {
  const trouver = (lettre: string) => lettresATracer.find((l) => l.lettre === lettre)!

  it('se complique : plus de lettres, puis sans les numéros', () => {
    expect(reglesRelier(1).lettres).toEqual(['l', 'i', 'o', 'c'])
    expect(reglesRelier(3).numeros).toBe(true)
    expect(reglesRelier(4).numeros).toBe(false)
  })

  it('dessine un trait entre deux points touchés à la suite', () => {
    const l = trouver('l')
    expect(segmentsTraces(l, 0)).toHaveLength(0)
    expect(segmentsTraces(l, 1)).toHaveLength(0)
    expect(segmentsTraces(l, 2)).toEqual([[[50, 0], [50, 33]]])
    expect(segmentsTraces(l, 4)).toHaveLength(3)
  })

  it('lève le crayon entre deux traits (le point du i n’est pas relié à la barre)', () => {
    expect(segmentsTraces(trouver('i'), 4)).toHaveLength(2)
  })

  it('referme le o quand le dernier point est touché', () => {
    const o = trouver('o')
    expect(segmentsTraces(o, 7)).toHaveLength(6)
    expect(segmentsTraces(o, 8)).toHaveLength(8) // 7 traits + celui qui revient au départ
  })
})
