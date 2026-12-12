import { describe, it, expect } from 'vitest'
import { sons } from './sons'
import { autocollants } from './autocollants'
import { familles } from './familles'
import { ALPHABET } from '../games/logique'

// import.meta.glob (une fonction de Vite) liste les fichiers qui correspondent au motif.
// On ne charge rien : on veut juste leurs noms.
const fichiers = Object.keys(import.meta.glob('/public/sounds/*.m4a'))
const existe = (nom: string) => fichiers.includes(`/public/sounds/${nom}.m4a`)

describe('les fichiers audio', () => {
  it('existent pour chaque son (sinon le bouton reste muet)', () => {
    const manquants = sons.filter((s) => !existe(s.id)).map((s) => s.id)
    expect(manquants).toEqual([])
  })

  it('existent pour chaque nom d’autocollant', () => {
    const manquants = autocollants.filter((a) => !existe(`animal-${a.id}`)).map((a) => a.id)
    expect(manquants).toEqual([])
  })

  it('existent pour chaque image du jeu L’intrus (son nom)', () => {
    const images = familles.flatMap((f) => f.images)
    const manquants = images.filter((i) => !existe(`nom-${i.id}`)).map((i) => i.id)
    expect(manquants).toEqual([])
  })

  it('existent pour le nom de chaque lettre de l’alphabet', () => {
    expect(ALPHABET.filter((l) => !existe(`lettre-${l}`))).toEqual([])
  })

  it('ont des noms sans accent ni espace', () => {
    for (const s of sons) expect(s.id).toMatch(/^[a-z0-9-]+$/)
  })

  it('n’ont pas deux sons avec le même id', () => {
    const ids = sons.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
