// Les lettres du jeu « Relie les points » : des traits, dans l'ordre où on les écrit.
// Coordonnées de 0 à 100 : x de gauche à droite ; y = 0 en haut des grandes lettres (l, d, b),
// y = 40 en haut des petites lettres (o, u…), y = 100 sur la ligne d'écriture.
// ⚠️ Deux points d'une même lettre doivent être assez éloignés (un test le vérifie) :
// sinon les deux boutons se chevauchent sous le doigt.

export type Point = [number, number]

export interface Trait {
  points: Point[]
  ferme?: boolean // le trait revient à son point de départ (o)
}

export interface LettreATracer {
  lettre: string
  traits: Trait[]
}

export const lettresATracer: LettreATracer[] = [
  { lettre: 'l', traits: [{ points: [[50, 0], [50, 33], [50, 66], [50, 100]] }] },
  { lettre: 'i', traits: [{ points: [[50, 40], [50, 70], [50, 100]] }, { points: [[50, 16]] }] }, // le point du i
  { lettre: 'o', traits: [{ points: [[50, 40], [28, 49], [20, 70], [28, 91], [50, 100], [72, 91], [80, 70], [72, 49]], ferme: true }] },
  { lettre: 'c', traits: [{ points: [[76, 50], [54, 40], [31, 47], [20, 70], [31, 93], [54, 100], [76, 90]] }] },
  { lettre: 'u', traits: [{ points: [[25, 40], [25, 80], [40, 98], [60, 98], [75, 80], [75, 40], [75, 100]] }] },
  { lettre: 'v', traits: [{ points: [[20, 40], [35, 70], [50, 100], [65, 70], [80, 40]] }] },
  {
    lettre: 'n',
    traits: [
      { points: [[25, 40], [25, 70], [25, 100]] },
      { points: [[25, 55], [40, 41], [60, 41], [75, 58], [75, 100]] },
    ],
  },
  {
    lettre: 'r',
    traits: [
      { points: [[30, 40], [30, 70], [30, 100]] },
      { points: [[30, 55], [46, 42], [64, 40], [78, 47]] },
    ],
  },
  {
    lettre: 'a',
    traits: [
      { points: [[72, 48], [52, 40], [30, 48], [22, 70], [30, 92], [52, 100], [70, 90]] }, // le rond
      { points: [[82, 34], [82, 64], [82, 100]] },                                         // la barre
    ],
  },
  { lettre: 'e', traits: [{ points: [[24, 70], [50, 70], [76, 70], [70, 50], [50, 40], [30, 47], [22, 84], [38, 98], [60, 100], [78, 90]] }] },
  {
    lettre: 'd',
    traits: [
      { points: [[72, 50], [52, 40], [30, 48], [22, 70], [30, 92], [52, 100], [70, 88]] }, // le rond
      { points: [[80, 0], [80, 33], [80, 66], [80, 100]] },                                // la grande barre
    ],
  },
  {
    lettre: 'b',
    traits: [
      { points: [[22, 0], [22, 33], [22, 66], [22, 100]] },                       // la grande barre
      { points: [[22, 50], [42, 40], [64, 44], [78, 70], [64, 95], [40, 99]] },   // le rond
    ],
  },
]
