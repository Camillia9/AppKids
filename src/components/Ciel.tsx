// Les petites étoiles du fond (décoration). Positions en % de l'écran.
const etoiles = [
  { x: 29, y: 18, taille: 6, opacite: 0.7 },
  { x: 59, y: 15, taille: 4, opacite: 0.6 },
  { x: 69, y: 28, taille: 5, opacite: 0.5 },
  { x: 93, y: 63, taille: 6, opacite: 0.6 },
  { x: 5, y: 51, taille: 4, opacite: 0.6 },
  { x: 47, y: 90, taille: 5, opacite: 0.5 },
  { x: 86, y: 88, taille: 4, opacite: 0.7 },
  { x: 22, y: 37, taille: 4, opacite: 0.5 },
]

export default function Ciel() {
  return (
    <div className="ciel" aria-hidden="true">
      {etoiles.map((e, i) => (
        <span
          key={i}
          className="ciel__etoile"
          style={{ left: `${e.x}%`, top: `${e.y}%`, width: e.taille, height: e.taille, opacity: e.opacite }}
        />
      ))}
    </div>
  )
}
