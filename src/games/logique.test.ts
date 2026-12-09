import { describe, it, expect } from 'vitest'
import {
  melanger, creerQuestion, lettresDisponibles, estBonneSyllabe, estVoyelle, estEmoji,
  sonsDuNiveau, nouveauxSons, ajouterBonneReponse, DEBUT, BONNES_PAR_MANCHE,
  nombreAutocollants, dernierAutocollant, ressemblance, reglesLecture,
} from './logique'
import { sons } from '../data/sons'
import { autocollants } from '../data/autocollants'

const voyelles = sons.filter((s) => s.type === 'voyelle')

describe('melanger', () => {
  it('garde exactement les mêmes éléments, sans modifier l’original', () => {
    const original = [1, 2, 3, 4, 5]
    const resultat = melanger(original)

    expect(resultat).toHaveLength(5)
    expect([...resultat].sort()).toEqual([1, 2, 3, 4, 5])
    expect(original).toEqual([1, 2, 3, 4, 5])
  })
})

describe('creerQuestion', () => {
  it('propose 3 choix différents, dont la bonne réponse', () => {
    const question = creerQuestion(voyelles)
    const ids = question.choix.map((s) => s.id)

    expect(ids).toHaveLength(3)
    expect(new Set(ids).size).toBe(3)
    expect(ids).toContain(question.cible.id)
  })

  it('choisit la bonne réponse parmi les sons demandés', () => {
    const u = voyelles.find((s) => s.id === 'u')!
    for (let i = 0; i < 20; i++) {
      const question = creerQuestion(sonsDuNiveau(voyelles, 2), { parmi: [u] })
      expect(question.cible.id).toBe('u')
      expect(question.choix).toHaveLength(3)
    }
  })

  it('ne repose jamais deux fois de suite le même son', () => {
    let precedente = voyelles[0]
    for (let i = 0; i < 100; i++) {
      const question = creerQuestion(voyelles, { precedente })
      expect(question.cible.id).not.toBe(precedente.id)
      precedente = question.cible
    }
  })
})

const syllabes = sons.filter((s) => s.type === 'syllabe')
const mots = sons.filter((s) => s.type === 'mot')

describe('jeu des syllabes', () => {
  it('trouve les consonnes et les voyelles à partir des données', () => {
    const { consonnes, voyelles } = lettresDisponibles(syllabes)
    expect(consonnes.sort()).toEqual(['f', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v'])
    expect(voyelles.sort()).toEqual(['a', 'i', 'o', 'ou', 'u', 'é'])
  })

  it('valide la bonne syllabe et refuse une mauvaise', () => {
    const ma = syllabes.find((s) => s.id === 'ma')!
    expect(estBonneSyllabe(ma, 'm', 'a')).toBe(true)
    expect(estBonneSyllabe(ma, 'l', 'a')).toBe(false)
  })
})

describe('estVoyelle', () => {
  it('reconnaît les voyelles, avec ou sans accent', () => {
    for (const l of ['a', 'e', 'i', 'o', 'u', 'y', 'é']) expect(estVoyelle(l)).toBe(true)
  })

  it('refuse les consonnes et les signes', () => {
    for (const l of ['m', 'l', 'r', '+', '=']) expect(estVoyelle(l)).toBe(false)
  })
})

describe('estEmoji', () => {
  it('reconnaît les images et pas les lettres', () => {
    for (const e of ['🦙', '🏍️', '🛏️']) expect(estEmoji(e)).toBe(true)
    for (const t of ['ma', 'é', '+']) expect(estEmoji(t)).toBe(false)
  })
})

describe('manches', () => {
  it('au niveau 1, ne garde que les sons de la manche 1', () => {
    const ids = sonsDuNiveau(voyelles, 1).map((s) => s.id)
    expect(ids.sort()).toEqual(['a', 'i', 'o'])
  })

  it('au niveau suivant, ajoute les nouveaux sons AUX anciens', () => {
    const ids = sonsDuNiveau(voyelles, 2).map((s) => s.id)
    expect(ids.sort()).toEqual(['a', 'i', 'o', 'u'])
  })

  it('trouve les nouveaux sons d’un niveau, et rien quand il n’y en a plus', () => {
    expect(nouveauxSons(voyelles, 2).map((s) => s.id)).toEqual(['u'])
    expect(nouveauxSons(voyelles, 50)).toEqual([])
  })

  it('a au moins 4 sons au niveau 4 pour chaque type (le jeu affiche alors 4 cartes)', () => {
    for (const liste of [voyelles, syllabes, mots]) {
      expect(sonsDuNiveau(liste, 4).length).toBeGreaterThanOrEqual(reglesLecture(4).nbChoix)
    }
  })

  it('a au moins 3 sons en manche 1 pour chaque type (le jeu affiche 3 cartes)', () => {
    expect(sonsDuNiveau(voyelles, 1).length).toBeGreaterThanOrEqual(3)
    expect(sonsDuNiveau(syllabes, 1).length).toBeGreaterThanOrEqual(3)
    expect(sonsDuNiveau(mots, 1).length).toBeGreaterThanOrEqual(3)
  })

  it('a une image pour chaque mot', () => {
    for (const m of mots) expect(m.emoji).toBeTruthy()
  })

  it('le jeu des syllabes commence avec une seule consonne, puis en ajoute', () => {
    expect(lettresDisponibles(sonsDuNiveau(syllabes, 1)).consonnes).toEqual(['m'])
    expect(lettresDisponibles(sonsDuNiveau(syllabes, 2)).consonnes.sort()).toEqual(['l', 'm'])
  })
})

describe('progression', () => {
  it('compte les bonnes réponses dans la manche', () => {
    expect(ajouterBonneReponse(DEBUT)).toEqual({ niveau: 1, bonnes: 1 })
  })

  it(`passe au niveau suivant à la ${BONNES_PAR_MANCHE}e bonne réponse`, () => {
    let p = DEBUT
    for (let i = 0; i < BONNES_PAR_MANCHE; i++) p = ajouterBonneReponse(p)
    expect(p).toEqual({ niveau: 2, bonnes: 0 })
  })

  it('continue sans plafond, même quand il n’y a plus de nouveaux sons', () => {
    expect(ajouterBonneReponse({ niveau: 41, bonnes: 4 })).toEqual({ niveau: 42, bonnes: 0 })
  })

  it('ne modifie pas la progression reçue (fonction pure)', () => {
    const p = { niveau: 1, bonnes: 2 }
    ajouterBonneReponse(p)
    expect(p).toEqual({ niveau: 1, bonnes: 2 })
  })
})

describe('autocollants', () => {
  it('en donne un par passage de niveau, tous jeux confondus', () => {
    expect(nombreAutocollants([])).toBe(0)
    expect(nombreAutocollants([DEBUT])).toBe(0)
    expect(nombreAutocollants([{ niveau: 3, bonnes: 2 }, { niveau: 2, bonnes: 0 }, DEBUT])).toBe(3)
  })

  it('retrouve l’autocollant qu’on vient de gagner', () => {
    expect(dernierAutocollant(autocollants, 1)).toBe(autocollants[0])
    expect(dernierAutocollant(autocollants, 3)).toBe(autocollants[2])
  })

  it('ne donne rien sans passage de niveau, ni quand la collection est complète', () => {
    expect(dernierAutocollant(autocollants, 0)).toBeNull()
    expect(dernierAutocollant(autocollants, autocollants.length + 1)).toBeNull()
  })

  it('a des autocollants tous différents', () => {
    expect(new Set(autocollants.map((a) => a.id)).size).toBe(autocollants.length)
    expect(new Set(autocollants.map((a) => a.emoji)).size).toBe(autocollants.length)
  })
})

describe('questions plus difficiles', () => {
  const trouver = (id: string) => sons.find((s) => s.id === id)!

  it('mesure la ressemblance en lettres communes', () => {
    expect(ressemblance(trouver('ma'), trouver('mi'))).toBe(1)
    expect(ressemblance(trouver('banane'), trouver('ananas'))).toBe(2)
    expect(ressemblance(trouver('ma'), trouver('ro'))).toBe(0)
  })

  it('passe à 4 cartes au niveau 4, et aux réponses proches dès le niveau 3', () => {
    expect(reglesLecture(1)).toEqual({ nbChoix: 3, proches: false })
    expect(reglesLecture(3)).toEqual({ nbChoix: 3, proches: true })
    expect(reglesLecture(4)).toEqual({ nbChoix: 4, proches: true })
  })

  it('propose le nombre de cartes demandé, toutes différentes', () => {
    for (let i = 0; i < 30; i++) {
      const q = creerQuestion(syllabes, { nbChoix: 4 })
      expect(new Set(q.choix.map((s) => s.id)).size).toBe(4)
      expect(q.choix).toContain(q.cible)
    }
  })

  it('avec proches, choisit des mauvaises réponses qui ressemblent à la bonne', () => {
    for (let i = 0; i < 30; i++) {
      const q = creerQuestion(syllabes, { parmi: [trouver('ma')], proches: true })
      for (const s of q.choix) expect(ressemblance(s, q.cible)).toBeGreaterThanOrEqual(1) // ma → mi, la, ta…
    }
  })
})
