export type TypeSon = 'voyelle' | 'syllabe' | 'mot'

export interface Son {
  id: string          // nom du fichier audio (sans accent)
  texte: string       // ce qu'on affiche à l'écran
  type: TypeSon
  manche: number      // à partir de quel niveau ce son apparaît dans les jeux
  lettres?: string[]  // syllabes : les lettres à assembler
  emoji?: string      // mots : l'image associée
  syllabes?: string[] // mots : le découpage en syllabes écrites (jeu « Écris le mot »)
}

// Ordre d'apparition : au niveau 1, seulement les sons de la manche 1 ;
// au niveau 2, on AJOUTE ceux de la manche 2 (les anciens restent → révision), etc.
// ⚠️ Il faut au moins 3 sons en manche 1 pour chaque type (le jeu affiche 3 cartes).
export const sons: Son[] = [
  // Voyelles
  { id: 'a', texte: 'a', type: 'voyelle', manche: 1 },
  { id: 'i', texte: 'i', type: 'voyelle', manche: 1 },
  { id: 'o', texte: 'o', type: 'voyelle', manche: 1 },
  { id: 'u', texte: 'u', type: 'voyelle', manche: 2 },
  { id: 'e', texte: 'é', type: 'voyelle', manche: 3 },
  // Sons à deux lettres (plus difficiles : deux lettres pour un seul son)
  { id: 'ou', texte: 'ou', type: 'voyelle', manche: 4 },
  { id: 'on', texte: 'on', type: 'voyelle', manche: 5 },
  { id: 'an', texte: 'an', type: 'voyelle', manche: 6 },
  { id: 'oi', texte: 'oi', type: 'voyelle', manche: 7 },
  { id: 'in', texte: 'in', type: 'voyelle', manche: 8 },
  { id: 'eu', texte: 'eu', type: 'voyelle', manche: 9 },

  // Syllabes : on commence avec « m », puis « l », puis « r », puis une consonne de plus par manche
  { id: 'ma', texte: 'ma', type: 'syllabe', manche: 1, lettres: ['m', 'a'] },
  { id: 'mi', texte: 'mi', type: 'syllabe', manche: 1, lettres: ['m', 'i'] },
  { id: 'mo', texte: 'mo', type: 'syllabe', manche: 1, lettres: ['m', 'o'] },
  { id: 'la', texte: 'la', type: 'syllabe', manche: 2, lettres: ['l', 'a'] },
  { id: 'li', texte: 'li', type: 'syllabe', manche: 2, lettres: ['l', 'i'] },
  { id: 'lo', texte: 'lo', type: 'syllabe', manche: 2, lettres: ['l', 'o'] },
  { id: 'mu', texte: 'mu', type: 'syllabe', manche: 3, lettres: ['m', 'u'] },
  { id: 'lu', texte: 'lu', type: 'syllabe', manche: 3, lettres: ['l', 'u'] },
  { id: 'ra', texte: 'ra', type: 'syllabe', manche: 4, lettres: ['r', 'a'] },
  { id: 'ri', texte: 'ri', type: 'syllabe', manche: 4, lettres: ['r', 'i'] },
  { id: 'ro', texte: 'ro', type: 'syllabe', manche: 4, lettres: ['r', 'o'] },
  { id: 'ru', texte: 'ru', type: 'syllabe', manche: 4, lettres: ['r', 'u'] },
  // Nouvelles consonnes, une par manche : p, t, n, s, f, v
  { id: 'pa', texte: 'pa', type: 'syllabe', manche: 5, lettres: ['p', 'a'] },
  { id: 'pi', texte: 'pi', type: 'syllabe', manche: 5, lettres: ['p', 'i'] },
  { id: 'po', texte: 'po', type: 'syllabe', manche: 5, lettres: ['p', 'o'] },
  { id: 'pu', texte: 'pu', type: 'syllabe', manche: 5, lettres: ['p', 'u'] },
  { id: 'ta', texte: 'ta', type: 'syllabe', manche: 6, lettres: ['t', 'a'] },
  { id: 'ti', texte: 'ti', type: 'syllabe', manche: 6, lettres: ['t', 'i'] },
  { id: 'to', texte: 'to', type: 'syllabe', manche: 6, lettres: ['t', 'o'] },
  { id: 'tu', texte: 'tu', type: 'syllabe', manche: 6, lettres: ['t', 'u'] },
  { id: 'na', texte: 'na', type: 'syllabe', manche: 7, lettres: ['n', 'a'] },
  { id: 'ni', texte: 'ni', type: 'syllabe', manche: 7, lettres: ['n', 'i'] },
  { id: 'no', texte: 'no', type: 'syllabe', manche: 7, lettres: ['n', 'o'] },
  { id: 'nu', texte: 'nu', type: 'syllabe', manche: 7, lettres: ['n', 'u'] },
  { id: 'sa', texte: 'sa', type: 'syllabe', manche: 8, lettres: ['s', 'a'] },
  { id: 'si', texte: 'si', type: 'syllabe', manche: 8, lettres: ['s', 'i'] },
  { id: 'so', texte: 'so', type: 'syllabe', manche: 8, lettres: ['s', 'o'] },
  { id: 'su', texte: 'su', type: 'syllabe', manche: 8, lettres: ['s', 'u'] },
  { id: 'fa', texte: 'fa', type: 'syllabe', manche: 9, lettres: ['f', 'a'] },
  { id: 'fi', texte: 'fi', type: 'syllabe', manche: 9, lettres: ['f', 'i'] },
  { id: 'fo', texte: 'fo', type: 'syllabe', manche: 9, lettres: ['f', 'o'] },
  { id: 'fu', texte: 'fu', type: 'syllabe', manche: 9, lettres: ['f', 'u'] },
  { id: 'va', texte: 'va', type: 'syllabe', manche: 10, lettres: ['v', 'a'] },
  { id: 'vi', texte: 'vi', type: 'syllabe', manche: 10, lettres: ['v', 'i'] },
  { id: 'vo', texte: 'vo', type: 'syllabe', manche: 10, lettres: ['v', 'o'] },
  { id: 'vu', texte: 'vu', type: 'syllabe', manche: 10, lettres: ['v', 'u'] },
  // Avec le son « é » (id sans accent), puis avec le son « ou »
  { id: 'me', texte: 'mé', type: 'syllabe', manche: 11, lettres: ['m', 'é'] },
  { id: 'le', texte: 'lé', type: 'syllabe', manche: 11, lettres: ['l', 'é'] },
  { id: 're', texte: 'ré', type: 'syllabe', manche: 11, lettres: ['r', 'é'] },
  { id: 'pe', texte: 'pé', type: 'syllabe', manche: 11, lettres: ['p', 'é'] },
  { id: 'te', texte: 'té', type: 'syllabe', manche: 11, lettres: ['t', 'é'] },
  { id: 'mou', texte: 'mou', type: 'syllabe', manche: 12, lettres: ['m', 'ou'] },
  { id: 'lou', texte: 'lou', type: 'syllabe', manche: 12, lettres: ['l', 'ou'] },
  { id: 'rou', texte: 'rou', type: 'syllabe', manche: 12, lettres: ['r', 'ou'] },
  { id: 'pou', texte: 'pou', type: 'syllabe', manche: 12, lettres: ['p', 'ou'] },
  { id: 'tou', texte: 'tou', type: 'syllabe', manche: 12, lettres: ['t', 'ou'] },

  // Mots : un emoji sert d'image (des mots qu'on sait dessiner, faits de syllabes connues)
  { id: 'lama', texte: 'lama', type: 'mot', manche: 1, emoji: '🦙', syllabes: ['la', 'ma'] },
  { id: 'moto', texte: 'moto', type: 'mot', manche: 1, emoji: '🏍️', syllabes: ['mo', 'to'] },
  { id: 'rat',  texte: 'rat',  type: 'mot', manche: 1, emoji: '🐀' },
  { id: 'lit',  texte: 'lit',  type: 'mot', manche: 2, emoji: '🛏️' },
  { id: 'riz',  texte: 'riz',  type: 'mot', manche: 2, emoji: '🍚' },
  { id: 'ami',  texte: 'ami',  type: 'mot', manche: 3, emoji: '👫', syllabes: ['a', 'mi'] }, // plus dur à reconnaître en image
  { id: 'velo',   texte: 'vélo',   type: 'mot', manche: 4, emoji: '🚲', syllabes: ['vé', 'lo'] },
  { id: 'robot',  texte: 'robot',  type: 'mot', manche: 4, emoji: '🤖', syllabes: ['ro', 'bot'] },
  { id: 'tomate', texte: 'tomate', type: 'mot', manche: 4, emoji: '🍅', syllabes: ['to', 'ma', 'te'] },
  { id: 'fusee',  texte: 'fusée',  type: 'mot', manche: 5, emoji: '🚀', syllabes: ['fu', 'sée'] },
  { id: 'tulipe', texte: 'tulipe', type: 'mot', manche: 5, emoji: '🌷', syllabes: ['tu', 'li', 'pe'] },
  { id: 'sapin',  texte: 'sapin',  type: 'mot', manche: 5, emoji: '🎄', syllabes: ['sa', 'pin'] },
  { id: 'piano',  texte: 'piano',  type: 'mot', manche: 6, emoji: '🎹', syllabes: ['pi', 'a', 'no'] },
  { id: 'salade', texte: 'salade', type: 'mot', manche: 6, emoji: '🥗', syllabes: ['sa', 'la', 'de'] },
  { id: 'lune',   texte: 'lune',   type: 'mot', manche: 6, emoji: '🌙', syllabes: ['lu', 'ne'] },
  // banane / ananas / pomme : des mots qui se ressemblent, pour bien écouter
  { id: 'banane', texte: 'banane', type: 'mot', manche: 7, emoji: '🍌', syllabes: ['ba', 'na', 'ne'] },
  { id: 'ananas', texte: 'ananas', type: 'mot', manche: 7, emoji: '🍍', syllabes: ['a', 'na', 'nas'] },
  { id: 'pomme',  texte: 'pomme',  type: 'mot', manche: 7, emoji: '🍎', syllabes: ['pom', 'me'] },
]

export const audioUrl = (son: Son) => `/sounds/${son.id}.m4a`
